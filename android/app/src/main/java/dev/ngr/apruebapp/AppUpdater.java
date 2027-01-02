package dev.ngr.apruebapp;

import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.Signature;
import android.content.pm.SigningInfo;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import androidx.core.content.FileProvider;
import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Collections;
import java.util.HashSet;
import java.util.Locale;
import java.util.Set;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicReference;
import org.json.JSONObject;

/**
 * Native in-app APK downloader, SHA-256 + signature verifier, and Android
 * PackageInstaller launcher backed by FileProvider.
 */
public class AppUpdater {

    public interface Callback {
        void onUpdateEvent(JSONObject event);
    }

    public static final int REQUEST_UNKNOWN_APP_SOURCES = 4201;

    private static final int CONNECT_TIMEOUT_MS = 15000;
    private static final int READ_TIMEOUT_MS = 30000;
    private static final int MAX_REDIRECTS = 5;
    private static final long MAX_APK_BYTES = 80L * 1024L * 1024L;
    private static final long PROGRESS_THROTTLE_MS = 150L;
    private static final long PENDING_MARKER_TTL_MS = 10L * 60L * 1000L;
    private static final long CACHE_STALE_TTL_MS = 24L * 60L * 60L * 1000L;
    private static final String UPDATES_DIR_NAME = "updates";
    private static final String APK_FILE_NAME = "apruebapp-update.apk";
    private static final String PART_FILE_NAME = "apruebapp-update.apk.part";
    private static final String PENDING_MARKER_NAME = "pending_install.json";
    private static final Locale ES_LOCALE = Locale.forLanguageTag("es-ES");

    private final Activity activity;
    private final Callback callback;
    private final ExecutorService executor = Executors.newSingleThreadExecutor();
    private final AtomicBoolean inProgress = new AtomicBoolean(false);
    private final AtomicBoolean cancelled = new AtomicBoolean(false);
    private final AtomicBoolean awaitingInstallPermission = new AtomicBoolean(false);
    private final AtomicReference<HttpURLConnection> activeConnection = new AtomicReference<>(null);

    private volatile File readyApkFile;
    private volatile String readyApkUrl = "";
    private volatile String readyApkSha256 = "";
    private volatile String readyApkVersion = "";

    public AppUpdater(Activity activity, Callback callback) {
        this.activity = activity;
        this.callback = callback;
    }

    public boolean hasInstallPermission() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            return activity.getPackageManager().canRequestPackageInstalls();
        }
        return true;
    }

    public String getInstalledVersionName() {
        try {
            PackageInfo info = getInstalledPackageInfo(0);
            return info != null && info.versionName != null ? info.versionName : "";
        } catch (Exception ignored) {
            return "";
        }
    }

    @SuppressWarnings("deprecation")
    public long getInstalledVersionCode() {
        try {
            PackageInfo info = getInstalledPackageInfo(0);
            if (info == null) return 0L;
            return Build.VERSION.SDK_INT >= Build.VERSION_CODES.P
                    ? info.getLongVersionCode()
                    : info.versionCode;
        } catch (Exception ignored) {
            return 0L;
        }
    }

    public void startUpdate(String apkUrl, String expectedSha256, String versionName) {
        final String cleanUrl = apkUrl != null ? apkUrl.trim() : "";
        final String cleanSha = normalizeSha256(expectedSha256);
        final String cleanVersion = versionName != null ? versionName.trim() : "";

        if (!isAllowedDownloadUrl(cleanUrl)) {
            emit("error", cleanVersion, -1, 0L, 0L,
                    "URL de descarga no permitida. Solo se admiten enlaces HTTPS de GitHub.");
            return;
        }

        if (!inProgress.compareAndSet(false, true)) {
            return;
        }

        cancelled.set(false);
        executor.execute(() -> {
            try {
                File updatesDir = ensureUpdatesDir();
                File apkFile = new File(updatesDir, APK_FILE_NAME);
                File partFile = new File(updatesDir, PART_FILE_NAME);

                boolean canReuse = apkFile.exists()
                        && apkFile.length() > 0L
                        && cleanUrl.equals(readyApkUrl)
                        && cleanSha.equals(readyApkSha256)
                        && cleanVersion.equals(readyApkVersion);

                if (canReuse) {
                    emit("verifying", cleanVersion, 100, apkFile.length(), apkFile.length(),
                            "Verificando APK descargada…");
                    if (!verifyShaIfExpected(apkFile, cleanSha, cleanVersion)) {
                        clearReadyState();
                        safeDelete(apkFile);
                        return;
                    }
                    verifyPackageAndProceed(apkFile, cleanUrl, cleanSha, cleanVersion);
                    return;
                }

                clearReadyState();
                safeDelete(partFile);
                emit("starting", cleanVersion, 0, 0L, 0L,
                        "Conectando con GitHub Releases…");

                DownloadResult result = downloadApkWithRedirects(cleanUrl, partFile, cleanVersion);
                if (cancelled.get()) {
                    safeDelete(partFile);
                    emit("cancelled", cleanVersion, -1, 0L, 0L, "Descarga cancelada.");
                    return;
                }

                if (result.totalBytes > 0L && result.downloadedBytes != result.totalBytes) {
                    safeDelete(partFile);
                    emit("error", cleanVersion, -1, result.downloadedBytes, result.totalBytes,
                            "Descarga incompleta. Comprueba tu conexión y reintenta.");
                    return;
                }

                emit("verifying", cleanVersion, 100, result.downloadedBytes, result.totalBytes,
                        "Verificando integridad y firma de la APK…");

                if (!cleanSha.isEmpty() && !cleanSha.equals(result.sha256)) {
                    safeDelete(partFile);
                    emit("error", cleanVersion, -1, result.downloadedBytes, result.totalBytes,
                            "El checksum SHA-256 de la APK no coincide. Descarga cancelada por seguridad.");
                    return;
                }

                if (!replaceFile(partFile, apkFile)) {
                    safeDelete(partFile);
                    emit("error", cleanVersion, -1, result.downloadedBytes, result.totalBytes,
                            "No se pudo guardar la APK en la caché interna.");
                    return;
                }

                verifyPackageAndProceed(apkFile, cleanUrl, cleanSha, cleanVersion);
            } catch (Exception err) {
                if (cancelled.get()) {
                    emit("cancelled", cleanVersion, -1, 0L, 0L, "Descarga cancelada.");
                } else {
                    String msg = err.getMessage();
                    if (msg == null || msg.trim().isEmpty()) {
                        msg = "No se pudo completar la descarga de la APK.";
                    }
                    emit("error", cleanVersion, -1, 0L, 0L, msg);
                }
            } finally {
                activeConnection.set(null);
                inProgress.set(false);
            }
        });
    }

    public void cancel() {
        cancelled.set(true);
        final HttpURLConnection conn = activeConnection.getAndSet(null);
        if (conn != null) {
            Thread disconnectThread = new Thread(() -> {
                try {
                    conn.disconnect();
                } catch (Exception ignored) {
                    // Ignore disconnect errors during cancellation
                }
            }, "apruebapp-cancel-http");
            disconnectThread.setDaemon(true);
            disconnectThread.start();
        }
    }

    public void onInstallPermissionReturn() {
        if (!awaitingInstallPermission.compareAndSet(true, false)) {
            return;
        }
        deletePendingMarker();
        if (hasInstallPermission()) {
            File apk = readyApkFile;
            if (apk != null && apk.exists() && apk.length() > 0L) {
                launchInstaller(apk, readyApkVersion);
            } else {
                emit("error", readyApkVersion, -1, 0L, 0L,
                        "No se encontró la APK descargada. Vuelve a descargarla.");
            }
        } else {
            emit("permission_denied", readyApkVersion, -1, 0L, 0L,
                    "Permiso «Instalar aplicaciones desconocidas» no concedido. Actívalo para continuar.");
        }
    }

    public void handleStartupCacheAndPendingInstall() {
        executor.execute(() -> {
            File updatesDir = new File(activity.getCacheDir(), UPDATES_DIR_NAME);
            if (!updatesDir.exists()) return;

            File partFile = new File(updatesDir, PART_FILE_NAME);
            File apkFile = new File(updatesDir, APK_FILE_NAME);
            File markerFile = new File(updatesDir, PENDING_MARKER_NAME);

            safeDelete(partFile);

            if (markerFile.exists()) {
                JSONObject marker = readJsonFile(markerFile);
                safeDelete(markerFile);
                if (marker != null) {
                    long ts = marker.optLong("ts", 0L);
                    String version = marker.optString("version", "");
                    String sha = normalizeSha256(marker.optString("sha256", ""));
                    long ageMs = System.currentTimeMillis() - ts;
                    if (ageMs >= 0L && ageMs < PENDING_MARKER_TTL_MS
                            && hasInstallPermission()
                            && apkFile.exists()
                            && apkFile.length() > 0L) {
                        if (verifyShaIfExpected(apkFile, sha, version)) {
                            verifyPackageAndProceed(apkFile, "", sha, version);
                        } else {
                            safeDelete(apkFile);
                        }
                        return;
                    }
                }
            }

            if (apkFile.exists()) {
                long ageMs = System.currentTimeMillis() - apkFile.lastModified();
                boolean tooOld = ageMs > CACHE_STALE_TTL_MS;
                boolean alreadyInstalledOrOlder = false;
                try {
                    PackageInfo archiveInfo = getArchivePackageInfo(apkFile.getAbsolutePath(), 0);
                    if (archiveInfo == null
                            || !activity.getPackageName().equals(archiveInfo.packageName)) {
                        alreadyInstalledOrOlder = true;
                    } else {
                        long archiveCode = getPackageVersionCode(archiveInfo);
                        long installedCode = getInstalledVersionCode();
                        if (installedCode > 0L && archiveCode <= installedCode) {
                            alreadyInstalledOrOlder = true;
                        }
                    }
                } catch (Exception ignored) {
                    alreadyInstalledOrOlder = true;
                }
                if (tooOld || alreadyInstalledOrOlder) {
                    safeDelete(apkFile);
                }
            }
        });
    }

    public void destroy() {
        cancel();
        executor.shutdownNow();
    }

    private void verifyPackageAndProceed(File apkFile, String url, String sha, String version) {
        PackageInfo archiveInfo = getArchivePackageInfo(apkFile.getAbsolutePath(), getSigningFlag());
        if (archiveInfo == null || !activity.getPackageName().equals(archiveInfo.packageName)) {
            clearReadyState();
            safeDelete(apkFile);
            emit("error", version, -1, 0L, 0L,
                    "El archivo descargado no corresponde al paquete oficial de ApruebApp.");
            return;
        }

        PackageInfo installedInfo = getInstalledPackageInfo(getSigningFlag());
        Set<String> installedCerts = getCertDigests(installedInfo);
        Set<String> archiveCerts = getCertDigests(archiveInfo);
        if (!installedCerts.isEmpty() && !archiveCerts.isEmpty()
                && Collections.disjoint(installedCerts, archiveCerts)) {
            clearReadyState();
            safeDelete(apkFile);
            emit("signature_mismatch", version, -1, 0L, 0L,
                    "La nueva APK tiene una firma distinta a la instalada y Android no permite actualizar encima. Exporta tu respaldo JSON, desinstala esta versión e instala la nueva una sola vez.");
            return;
        }

        readyApkFile = apkFile;
        readyApkUrl = url;
        readyApkSha256 = sha;
        readyApkVersion = version;

        activity.runOnUiThread(() -> requestPermissionOrInstall(apkFile, sha, version));
    }

    private void requestPermissionOrInstall(File apkFile, String sha, String version) {
        if (activity.isFinishing() || activity.isDestroyed()) return;

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && !hasInstallPermission()) {
            writePendingMarker(version, sha);
            awaitingInstallPermission.set(true);
            emit("permission_required", version, 100, apkFile.length(), apkFile.length(),
                    "Activa «Permitir desde esta fuente» para que Android instale ApruebApp v" + version + ".");
            try {
                Intent settingsIntent = new Intent(
                        Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                        Uri.parse("package:" + activity.getPackageName()));
                activity.startActivityForResult(settingsIntent, REQUEST_UNKNOWN_APP_SOURCES);
            } catch (Exception err) {
                awaitingInstallPermission.set(false);
                deletePendingMarker();
                emit("error", version, -1, 0L, 0L,
                        "No se pudo abrir los ajustes de permiso de instalación de Android.");
            }
            return;
        }

        deletePendingMarker();
        launchInstaller(apkFile, version);
    }

    private void launchInstaller(File apkFile, String version) {
        if (activity.isFinishing() || activity.isDestroyed()) return;
        try {
            Uri apkUri = FileProvider.getUriForFile(
                    activity,
                    activity.getPackageName() + ".fileprovider",
                    apkFile);
            Intent installIntent = new Intent(Intent.ACTION_VIEW);
            installIntent.setDataAndType(apkUri, "application/vnd.android.package-archive");
            installIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
            activity.startActivity(installIntent);
            emit("installing", version, 100, apkFile.length(), apkFile.length(),
                    "Abriendo el instalador de Android para ApruebApp v" + version + "…");
        } catch (Exception err) {
            emit("error", version, -1, 0L, 0L,
                    "No se pudo abrir el instalador nativo de Android.");
        }
    }

    private DownloadResult downloadApkWithRedirects(String startUrl, File outFile, String version)
            throws Exception {
        String currentUrl = startUrl;
        HttpURLConnection conn = null;

        for (int redirectCount = 0; redirectCount <= MAX_REDIRECTS; redirectCount++) {
            if (cancelled.get()) {
                return new DownloadResult(0L, 0L, "");
            }
            if (!isAllowedDownloadUrl(currentUrl)) {
                throw new IOException("Redirección bloqueada por seguridad: dominio no permitido.");
            }

            URL url = new URL(currentUrl);
            conn = (HttpURLConnection) url.openConnection();
            conn.setInstanceFollowRedirects(false);
            conn.setConnectTimeout(CONNECT_TIMEOUT_MS);
            conn.setReadTimeout(READ_TIMEOUT_MS);
            conn.setRequestMethod("GET");
            conn.setRequestProperty("Accept", "application/vnd.android.package-archive, application/octet-stream, */*");
            conn.setRequestProperty("User-Agent", "ApruebApp-Android/" + (version.isEmpty() ? "update" : version));
            activeConnection.set(conn);

            int code = conn.getResponseCode();
            if (code == HttpURLConnection.HTTP_MOVED_PERM
                    || code == HttpURLConnection.HTTP_MOVED_TEMP
                    || code == HttpURLConnection.HTTP_SEE_OTHER
                    || code == 307
                    || code == 308) {
                String location = conn.getHeaderField("Location");
                conn.disconnect();
                activeConnection.set(null);
                if (redirectCount == MAX_REDIRECTS) {
                    throw new IOException("Demasiadas redirecciones al descargar la APK.");
                }
                if (location == null || location.trim().isEmpty()) {
                    throw new IOException("Redirección inválida desde GitHub.");
                }
                String resolved = new URL(url, location.trim()).toString();
                if (!isAllowedDownloadUrl(resolved)) {
                    throw new IOException("Redirección bloqueada por seguridad: destino no autorizado.");
                }
                currentUrl = resolved;
                continue;
            }

            if (code != HttpURLConnection.HTTP_OK) {
                conn.disconnect();
                activeConnection.set(null);
                throw new IOException("GitHub respondió con HTTP " + code + " al descargar la APK.");
            }

            break;
        }

        if (conn == null) {
            throw new IOException("No se pudo abrir la conexión de descarga.");
        }

        try {
            long totalBytes = Build.VERSION.SDK_INT >= Build.VERSION_CODES.N
                    ? conn.getContentLengthLong()
                    : conn.getContentLength();
            if (totalBytes > MAX_APK_BYTES) {
                throw new IOException("La APK remota supera el tamaño máximo permitido.");
            }

            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            long downloaded = 0L;
            long lastEmitMs = 0L;
            int lastPct = -2;
            byte[] buffer = new byte[8192];

            try (InputStream in = new BufferedInputStream(conn.getInputStream());
                 OutputStream out = new FileOutputStream(outFile)) {
                int read;
                while ((read = in.read(buffer)) != -1) {
                    if (cancelled.get()) {
                        return new DownloadResult(downloaded, totalBytes, "");
                    }
                    downloaded += read;
                    if (downloaded > MAX_APK_BYTES) {
                        throw new IOException("La descarga superó el límite de tamaño seguro.");
                    }
                    digest.update(buffer, 0, read);
                    out.write(buffer, 0, read);

                    int pct = totalBytes > 0L
                            ? (int) Math.min(99L, (downloaded * 100L) / totalBytes)
                            : -1;
                    long now = System.currentTimeMillis();
                    boolean shouldEmit = (now - lastEmitMs >= PROGRESS_THROTTLE_MS)
                            || (pct >= 0 && pct - lastPct >= 2);
                    if (shouldEmit) {
                        lastEmitMs = now;
                        lastPct = pct;
                        emit("downloading", version, pct, downloaded, totalBytes,
                                formatProgressMessage(downloaded, totalBytes, pct));
                    }
                }
                out.flush();
            }

            return new DownloadResult(downloaded, totalBytes, bytesToHex(digest.digest()));
        } finally {
            conn.disconnect();
            activeConnection.set(null);
        }
    }

    private boolean verifyShaIfExpected(File file, String expectedSha256, String version) {
        if (expectedSha256 == null || expectedSha256.isEmpty()) return true;
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] buffer = new byte[8192];
            try (InputStream in = new FileInputStream(file)) {
                int read;
                while ((read = in.read(buffer)) != -1) {
                    digest.update(buffer, 0, read);
                }
            }
            String actual = bytesToHex(digest.digest());
            if (!expectedSha256.equals(actual)) {
                emit("error", version, -1, 0L, 0L,
                        "El checksum SHA-256 de la APK descargada no coincide.");
                return false;
            }
            return true;
        } catch (Exception err) {
            emit("error", version, -1, 0L, 0L,
                    "No se pudo verificar la integridad SHA-256 de la APK.");
            return false;
        }
    }

    private File ensureUpdatesDir() throws IOException {
        File dir = new File(activity.getCacheDir(), UPDATES_DIR_NAME);
        if (!dir.exists() && !dir.mkdirs()) {
            throw new IOException("No se pudo crear la carpeta temporal de actualizaciones.");
        }
        return dir;
    }

    private void writePendingMarker(String version, String sha256) {
        try {
            File dir = ensureUpdatesDir();
            File marker = new File(dir, PENDING_MARKER_NAME);
            JSONObject obj = new JSONObject();
            obj.put("version", version != null ? version : "");
            obj.put("sha256", sha256 != null ? sha256 : "");
            obj.put("ts", System.currentTimeMillis());
            try (OutputStream out = new FileOutputStream(marker)) {
                out.write(obj.toString().getBytes(StandardCharsets.UTF_8));
                out.flush();
            }
        } catch (Exception ignored) {
            // Marker is best-effort for Android 11+ process restarts
        }
    }

    private void deletePendingMarker() {
        File marker = new File(new File(activity.getCacheDir(), UPDATES_DIR_NAME), PENDING_MARKER_NAME);
        safeDelete(marker);
    }

    private JSONObject readJsonFile(File file) {
        try (InputStream in = new FileInputStream(file);
             ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            byte[] buf = new byte[1024];
            int n;
            while ((n = in.read(buf)) != -1) {
                out.write(buf, 0, n);
            }
            return new JSONObject(new String(out.toByteArray(), StandardCharsets.UTF_8));
        } catch (Exception ignored) {
            return null;
        }
    }

    @SuppressWarnings("deprecation")
    private int getSigningFlag() {
        return Build.VERSION.SDK_INT >= Build.VERSION_CODES.P
                ? PackageManager.GET_SIGNING_CERTIFICATES
                : PackageManager.GET_SIGNATURES;
    }

    @SuppressWarnings("deprecation")
    private PackageInfo getInstalledPackageInfo(int flags) {
        try {
            PackageManager pm = activity.getPackageManager();
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                return pm.getPackageInfo(activity.getPackageName(), PackageManager.PackageInfoFlags.of(flags));
            }
            return pm.getPackageInfo(activity.getPackageName(), flags);
        } catch (Exception ignored) {
            return null;
        }
    }

    @SuppressWarnings("deprecation")
    private PackageInfo getArchivePackageInfo(String apkPath, int flags) {
        try {
            PackageManager pm = activity.getPackageManager();
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                return pm.getPackageArchiveInfo(apkPath, PackageManager.PackageInfoFlags.of(flags));
            }
            return pm.getPackageArchiveInfo(apkPath, flags);
        } catch (Exception ignored) {
            return null;
        }
    }

    @SuppressWarnings("deprecation")
    private long getPackageVersionCode(PackageInfo info) {
        return Build.VERSION.SDK_INT >= Build.VERSION_CODES.P
                ? info.getLongVersionCode()
                : info.versionCode;
    }

    @SuppressWarnings("deprecation")
    private Set<String> getCertDigests(PackageInfo info) {
        Set<String> digests = new HashSet<>();
        if (info == null) return digests;
        Signature[] signatures = null;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            SigningInfo signingInfo = info.signingInfo;
            if (signingInfo != null) {
                signatures = signingInfo.hasMultipleSigners()
                        ? signingInfo.getApkContentsSigners()
                        : signingInfo.getSigningCertificateHistory();
            }
        } else {
            signatures = info.signatures;
        }
        if (signatures == null) return digests;
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            for (Signature sig : signatures) {
                if (sig != null) {
                    md.reset();
                    digests.add(bytesToHex(md.digest(sig.toByteArray())));
                }
            }
        } catch (Exception ignored) {
            // Return whatever digests were collected
        }
        return digests;
    }

    private void emit(String stage, String version, int progress, long downloadedBytes,
                      long totalBytes, String message) {
        try {
            JSONObject ev = new JSONObject();
            ev.put("stage", stage);
            ev.put("version", version != null ? version : "");
            ev.put("progress", progress);
            ev.put("downloadedBytes", Math.max(0L, downloadedBytes));
            ev.put("totalBytes", Math.max(0L, totalBytes));
            ev.put("message", message != null ? message : "");
            callback.onUpdateEvent(ev);
        } catch (Exception ignored) {
            // Ignore JSON serialization failures
        }
    }

    private void clearReadyState() {
        readyApkFile = null;
        readyApkUrl = "";
        readyApkSha256 = "";
        readyApkVersion = "";
    }

    static boolean isAllowedDownloadUrl(String rawUrl) {
        if (rawUrl == null || rawUrl.isEmpty()) return false;
        try {
            URL url = new URL(rawUrl);
            if (!"https".equalsIgnoreCase(url.getProtocol())) return false;
            if (url.getUserInfo() != null) return false;
            String host = url.getHost();
            if (host == null || host.isEmpty()) return false;
            String lower = host.toLowerCase(Locale.ROOT);
            return "github.com".equals(lower) || lower.endsWith(".githubusercontent.com");
        } catch (Exception ignored) {
            return false;
        }
    }

    private static String normalizeSha256(String raw) {
        if (raw == null) return "";
        String clean = raw.trim().toLowerCase(Locale.ROOT);
        if (clean.length() != 64) return "";
        for (int i = 0; i < clean.length(); i++) {
            char c = clean.charAt(i);
            boolean hex = (c >= '0' && c <= '9') || (c >= 'a' && c <= 'f');
            if (!hex) return "";
        }
        return clean;
    }

    private static String formatProgressMessage(long downloaded, long total, int pct) {
        String dlMb = String.format(ES_LOCALE, "%.1f MB", downloaded / (1024.0 * 1024.0));
        if (total > 0L && pct >= 0) {
            String totalMb = String.format(ES_LOCALE, "%.1f MB", total / (1024.0 * 1024.0));
            return "Descargando actualización: " + pct + "% (" + dlMb + " / " + totalMb + ")";
        }
        return "Descargando actualización… (" + dlMb + ")";
    }

    private static String bytesToHex(byte[] bytes) {
        char[] hexChars = "0123456789abcdef".toCharArray();
        char[] out = new char[bytes.length * 2];
        for (int i = 0; i < bytes.length; i++) {
            int v = bytes[i] & 0xFF;
            out[i * 2] = hexChars[v >>> 4];
            out[i * 2 + 1] = hexChars[v & 0x0F];
        }
        return new String(out);
    }

    private static boolean replaceFile(File src, File dst) {
        if (dst.exists() && !dst.delete()) {
            return false;
        }
        return src.renameTo(dst);
    }

    private static void safeDelete(File file) {
        if (file != null && file.exists()) {
            //noinspection ResultOfMethodCallIgnored
            file.delete();
        }
    }

    private static final class DownloadResult {
        final long downloadedBytes;
        final long totalBytes;
        final String sha256;

        DownloadResult(long downloadedBytes, long totalBytes, String sha256) {
            this.downloadedBytes = downloadedBytes;
            this.totalBytes = totalBytes;
            this.sha256 = sha256;
        }
    }
}
