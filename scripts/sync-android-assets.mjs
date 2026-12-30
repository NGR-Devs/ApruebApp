import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const srcDir = path.join(root, 'dist');
const dstDir = path.join(root, 'android', 'app', 'src', 'main', 'assets', 'www');

if (!fs.existsSync(srcDir)) {
  console.error('ERROR: dist/ does not exist. Run npm run build first.');
  process.exit(1);
}

fs.rmSync(dstDir, { recursive: true, force: true });
fs.mkdirSync(path.dirname(dstDir), { recursive: true });
fs.cpSync(srcDir, dstDir, { recursive: true });

// Remove web-only files unnecessary inside APK
for (const skip of ['.nojekyll', 'sw.js']) {
  const f = path.join(dstDir, skip);
  if (fs.existsSync(f)) fs.rmSync(f);
}

console.log(`Synced web assets from ${srcDir} to ${dstDir}`);
