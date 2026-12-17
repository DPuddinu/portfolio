import { readFileSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';

const src = readFileSync('src/components/AboutAvatar.astro', 'utf8');
const W = Number(src.match(/const W = (\d+)/)[1]);
const H = Number(src.match(/const H = (\d+)/)[1]);
const colors = Object.fromEntries(
  [...src.matchAll(/(\w+):\s*'([^']+)'/g)].filter((m) => m[2].startsWith('#')).map((m) => [m[1], m[2]])
);
const rects = [...src.matchAll(/px\((\d+),\s*(\d+),\s*(\d+),\s*(\d+),\s*C\.(\w+)\)/g)].map((m) => [
  Number(m[1]),
  Number(m[2]),
  Number(m[3]),
  Number(m[4]),
  colors[m[5]]
]);

const scale = 10;
const width = W * scale;
const height = H * scale;
const grid = Array.from({ length: H }, () => Array.from({ length: W }, () => [52, 60, 55]));

function hex(h) {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

for (const [x, y, w, h, fill] of rects) {
  const rgb = hex(fill);
  for (let yy = y; yy < y + h; yy++) {
    for (let xx = x; xx < x + w; xx++) {
      if (yy >= 0 && yy < H && xx >= 0 && xx < W) grid[yy][xx] = rgb;
    }
  }
}

function crc32(buf) {
  let c = ~0;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = c & 1 ? (c >>> 1) ^ 0xedb88320 : c >>> 1;
  }
  return ~c >>> 0;
}

function chunk(type, data) {
  const typeBuf = Buffer.from(type);
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])));
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

const rawRows = [];
for (let y = 0; y < H; y++) {
  for (let sy = 0; sy < scale; sy++) {
    const row = Buffer.alloc(1 + width * 3);
    for (let x = 0; x < W; x++) {
      const [r, g, b] = grid[y][x];
      for (let sx = 0; sx < scale; sx++) {
        const i = 1 + (x * scale + sx) * 3;
        row[i] = r;
        row[i + 1] = g;
        row[i + 2] = b;
      }
    }
    rawRows.push(row);
  }
}

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(width, 0);
ihdr.writeUInt32BE(height, 4);
ihdr[8] = 8;
ihdr[9] = 2;

const png = Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  chunk('IHDR', ihdr),
  chunk('IDAT', deflateSync(Buffer.concat(rawRows))),
  chunk('IEND', Buffer.alloc(0))
]);

writeFileSync('avatar-preview.png', png);
console.log(`wrote avatar-preview.png ${width}x${height} rects=${rects.length}`);
