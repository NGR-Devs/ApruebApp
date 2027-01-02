package dev.ngr.apruebapp;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.window.OnBackInvokedCallback;
import android.window.OnBackInvokedDispatcher;
import androidx.webkit.WebViewAssetLoader;
import org.json.JSONObject;

public class MainActivity extends Activity {

    private static final String ASSET_HOST = "appassets.androidplatform.net";
    private static final String START_URL = "https://" + ASSET_HOST + "/assets/www/index.html";

    private WebView webView;
    private AppUpdater appUpdater;
    private OnBackInvokedCallback backCallback;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        appUpdater = new AppUpdater(this, this::dispatchUpdateEvent);

        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.parseColor("#F7F6F2"));

        webView = new WebView(this);
        root.addView(webView, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT,
                FrameLayout.LayoutParams.MATCH_PARENT));

        // Edge-to-edge safe insets (especially important on Android 15 / targetSdk 35)
        root.setOnApplyWindowInsetsListener((v, insets) -> {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                android.graphics.Insets bars = insets.getInsets(
                        WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                v.setPadding(bars.left, bars.top, bars.right, bars.bottom);
            } else {
                v.setPadding(
                        insets.getSystemWindowInsetLeft(),
                        insets.getSystemWindowInsetTop(),
                        insets.getSystemWindowInsetRight(),
                        insets.getSystemWindowInsetBottom());
            }
            return insets;
        });

        setContentView(root);

        WebViewAssetLoader assetLoader = new WebViewAssetLoader.Builder()
                .setDomain(ASSET_HOST)
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);

        webView.addJavascriptInterface(new AndroidBridge(root), "ApruebAppAndroid");
        webView.setWebChromeClient(new WebChromeClient());

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return assetLoader.shouldInterceptRequest(request.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (ASSET_HOST.equals(uri.getHost())) {
                    return false;
                }
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, uri));
                } catch (Exception ignored) {
                    // No browser installed
                }
                return true;
            }
        });

        // Android 13+ (API 33+) predictive back gesture support
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            backCallback = this::dispatchBackToWeb;
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    OnBackInvokedDispatcher.PRIORITY_DEFAULT,
                    backCallback
            );
        }

        if (savedInstanceState != null) {
            webView.restoreState(savedInstanceState);
        } else {
            webView.loadUrl(START_URL);
            appUpdater.handleStartupCacheAndPendingInstall();
        }
    }

    private void dispatchUpdateEvent(JSONObject event) {
        final String quotedPayload = JSONObject.quote(event.toString());
        runOnUiThread(() -> {
            if (webView == null || isFinishing() || isDestroyed()) return;
            webView.evaluateJavascript(
                    "window.__apruebappUpdateEvent && window.__apruebappUpdateEvent(JSON.parse("
                            + quotedPayload + "));",
                    null);
        });
    }

    private void dispatchBackToWeb() {
        if (webView == null) {
            finish();
            return;
        }
        webView.evaluateJavascript(
                "(function(){return window.__apruebappHandleBack ? window.__apruebappHandleBack() : false;})()",
                value -> {
                    if (!"true".equals(value)) {
                        runOnUiThread(this::finish);
                    }
                });
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == AppUpdater.REQUEST_UNKNOWN_APP_SOURCES && appUpdater != null) {
            appUpdater.onInstallPermissionReturn();
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (appUpdater != null) {
            appUpdater.onInstallPermissionReturn();
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        if (webView != null) {
            webView.saveState(outState);
        }
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            dispatchBackToWeb();
            return;
        }
        if (webView == null) {
            super.onBackPressed();
            return;
        }
        webView.evaluateJavascript(
                "(function(){return window.__apruebappHandleBack ? window.__apruebappHandleBack() : false;})()",
                value -> {
                    if (!"true".equals(value)) {
                        runOnUiThread(MainActivity.super::onBackPressed);
                    }
                });
    }

    @Override
    protected void onDestroy() {
        if (appUpdater != null) {
            appUpdater.destroy();
            appUpdater = null;
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU && backCallback != null) {
            getOnBackInvokedDispatcher().unregisterOnBackInvokedCallback(backCallback);
            backCallback = null;
        }
        if (webView != null) {
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }

    private class AndroidBridge {
        private final View rootView;

        AndroidBridge(View rootView) {
            this.rootView = rootView;
        }

        @JavascriptInterface
        public void setTheme(String themeName, String hexColor) {
            runOnUiThread(() -> {
                try {
                    int color = Color.parseColor(hexColor);
                    boolean isLight = "light".equals(themeName);
                    rootView.setBackgroundColor(color);
                    Window window = getWindow();
                    window.setStatusBarColor(color);
                    window.setNavigationBarColor(color);
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                        WindowInsetsController c = window.getInsetsController();
                        if (c != null) {
                            int flags = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS
                                    | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
                            c.setSystemBarsAppearance(isLight ? flags : 0, flags);
                        }
                    } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                        View decor = window.getDecorView();
                        int sysFlags = decor.getSystemUiVisibility();
                        if (isLight) {
                            sysFlags |= View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
                        } else {
                            sysFlags &= ~View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
                        }
                        decor.setSystemUiVisibility(sysFlags);
                    }
                } catch (Exception ignored) {
                    // Ignore invalid color string
                }
            });
        }

        @JavascriptInterface
        public boolean canSelfUpdate() {
            return true;
        }

        @JavascriptInterface
        public String getAppVersionName() {
            return appUpdater != null ? appUpdater.getInstalledVersionName() : "";
        }

        @JavascriptInterface
        public long getAppVersionCode() {
            return appUpdater != null ? appUpdater.getInstalledVersionCode() : 0L;
        }

        @JavascriptInterface
        public boolean hasInstallPermission() {
            return appUpdater != null && appUpdater.hasInstallPermission();
        }

        @JavascriptInterface
        public void startApkUpdate(String apkUrl, String expectedSha256, String versionName) {
            if (appUpdater != null) {
                appUpdater.startUpdate(apkUrl, expectedSha256, versionName);
            }
        }

        @JavascriptInterface
        public void cancelApkUpdate() {
            if (appUpdater != null) {
                appUpdater.cancel();
            }
        }
    }
}
