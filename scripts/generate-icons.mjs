import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const CRC_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  }
  CRC_TABLE[i] = c >>> 0;
}

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePng(width, height, rgba) {
  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) {
    const rowStart = y * (width * 4 + 1);
    raw[rowStart] = 0;
    rgba.copy(raw, rowStart + 1, y * width * 4, (y + 1) * width * 4);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  return Buffer.concat([
    sig,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    makeChunk('IEND', Buffer.alloc(0)),
  ]);
}

function sdRoundRect(px, py, cx, cy, hw, hh, r) {
  const qx = Math.abs(px - cx) - hw + r;
  const qy = Math.abs(py - cy) - hh + r;
  const out = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
  const inside = Math.min(Math.max(qx, qy), 0);
  return out + inside - r;
}

function sdSegment(px, py, ax, ay, bx, by) {
  const vx = bx - ax;
  const vy = by - ay;
  const wx = px - ax;
  const wy = py - ay;
  const t = Math.max(0, Math.min(1, (wx * vx + wy * vy) / (vx * vx + vy * vy)));
  return Math.hypot(wx - vx * t, wy - vy * t);
}

function blend(dst, src, alpha) {
  const a = Math.max(0, Math.min(1, alpha));
  return [
    dst[0] * (1 - a) + src[0] * a,
    dst[1] * (1 - a) + src[1] * a,
    dst[2] * (1 - a) + src[2] * a,
    Math.min(255, dst[3] + 255 * a * (1 - dst[3] / 255)),
  ];
}

function renderIcon(size, { rounded = true } = {}) {
  const buf = Buffer.alloc(size * size * 4);
  const bg = [15, 110, 110];     // #0F6E6E teal
  const bgDark = [11, 86, 86];   // #0B5656
  const cream = [247, 246, 242]; // #F7F6F2

  const s = size / 512;
  const aa = Math.max(0.75, 1.3 * s);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const px = (x + 0.5) / s;
      const py = (y + 0.5) / s;

      let col = [0, 0, 0, 0];
      const bgDist = rounded
        ? sdRoundRect(px, py, 256, 256, 256, 256, 112)
        : Math.max(Math.abs(px - 256) - 256, Math.abs(py - 256) - 256);

      if (bgDist < aa / s) {
        const alpha = 1 - Math.max(0, Math.min(1, (bgDist * s) / aa + 0.5));
        col = [bg[0], bg[1], bg[2], Math.round(alpha * 255)];
      }

      // Inner subtle frame
      const innerDist = sdRoundRect(px, py, 256, 256, 212, 212, 84);
      if (innerDist < aa / s && col[3] > 0) {
        const a = (1 - Math.max(0, Math.min(1, (innerDist * s) / aa + 0.5))) * 0.55;
        col = blend(col, bgDark, a);
      }

      // Stylized A-lanes
      const leftLeg = sdSegment(px, py, 128, 404, 232, 134);
      const rightLeg = sdSegment(px, py, 384, 404, 280, 134);
      const topArc = sdSegment(px, py, 232, 134, 280, 134);
      const roadDist = Math.min(leftLeg, rightLeg, topArc) - 18;
      if (roadDist < aa / s) {
        const a = 1 - Math.max(0, Math.min(1, (roadDist * s) / aa + 0.5));
        col = blend(col, cream, a);
      }

      // Center dashes
      const dash1 = sdSegment(px, py, 256, 186, 256, 218) - 9;
      const dash2 = sdSegment(px, py, 256, 258, 256, 290) - 9;
      const dashDist = Math.min(dash1, dash2);
      if (dashDist < aa / s) {
        const a = (1 - Math.max(0, Math.min(1, (dashDist * s) / aa + 0.5))) * 0.92;
        col = blend(col, cream, a);
      }

      // Check badge circle
      const circleDist = Math.hypot(px - 256, py - 364) - 58;
      if (circleDist < aa / s) {
        const a = 1 - Math.max(0, Math.min(1, (circleDist * s) / aa + 0.5));
        col = blend(col, cream, a);
      }

      // Checkmark
      const c1 = sdSegment(px, py, 229, 364, 248, 383);
      const c2 = sdSegment(px, py, 248, 383, 286, 344);
      const checkDist = Math.min(c1, c2) - 8.5;
      if (checkDist < aa / s) {
        const a = 1 - Math.max(0, Math.min(1, (checkDist * s) / aa + 0.5));
        col = blend(col, bg, a);
      }

      const idx = (y * size + x) * 4;
      buf[idx] = Math.round(col[0]);
      buf[idx + 1] = Math.round(col[1]);
      buf[idx + 2] = Math.round(col[2]);
      buf[idx + 3] = Math.round(col[3]);
    }
  }
  return encodePng(size, size, buf);
}

const root = process.cwd();
const targets = [
  { file: 'public/icons/icon-192.png', size: 192, rounded: true },
  { file: 'public/icons/icon-512.png', size: 512, rounded: true },
  { file: 'public/icons/icon-maskable-512.png', size: 512, rounded: false },
  { file: 'android/app/src/main/res/mipmap-mdpi/ic_launcher.png', size: 48, rounded: true },
  { file: 'android/app/src/main/res/mipmap-hdpi/ic_launcher.png', size: 72, rounded: true },
  { file: 'android/app/src/main/res/mipmap-xhdpi/ic_launcher.png', size: 96, rounded: true },
  { file: 'android/app/src/main/res/mipmap-xxhdpi/ic_launcher.png', size: 144, rounded: true },
  { file: 'android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png', size: 192, rounded: true },
];

for (const t of targets) {
  const full = path.join(root, t.file);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  const png = renderIcon(t.size, { rounded: t.rounded });
  fs.writeFileSync(full, png);
  console.log(`Generated ${t.file} (${t.size}x${t.size}, ${png.length} bytes)`);
}
