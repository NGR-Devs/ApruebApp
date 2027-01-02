import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const [, , manifestPathArg, apkPathArg, tagNameArg, signedReleaseArg] = process.argv;

if (!manifestPathArg || !apkPathArg || !tagNameArg) {
  console.error(
    'Uso: node scripts/attach-apk-manifest.mjs <manifestPath> <apkPath> <tagName> [signedRelease]'
  );
  process.exit(1);
}

const manifestPath = path.resolve(manifestPathArg);
const apkPath = path.resolve(apkPathArg);
const tagName = String(tagNameArg).trim();
const version = tagName.replace(/^v/i, '');
const signedRelease = String(signedReleaseArg || '').toLowerCase() === 'true';

if (!fs.existsSync(manifestPath)) {
  console.error(`ERROR: no existe manifest.json en ${manifestPath}`);
  process.exit(1);
}
if (!fs.existsSync(apkPath)) {
  console.error(`ERROR: no existe la APK en ${apkPath}`);
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const apkBuffer = fs.readFileSync(apkPath);
const sha256 = crypto.createHash('sha256').update(apkBuffer).digest('hex');

manifest.apk = {
  file: 'ApruebApp.apk',
  version,
  tag: tagName,
  sha256,
  bytes: apkBuffer.length,
  signed_release: signedRelease,
};

fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
console.log(
  `Attached APK metadata to ${manifestPath}: v${version}, ${apkBuffer.length} bytes, sha256=${sha256.slice(0, 12)}..., signed_release=${signedRelease}`
);
