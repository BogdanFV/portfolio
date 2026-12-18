import { deflateSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k += 1) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  return c >>> 0;
});

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, crc]);
}

function paint(x, y, size) {
  const nx = (x + 0.5) / size - 0.5;
  const ny = (y + 0.5) / size - 0.5;
  const distance = Math.hypot(nx, ny);
  const background = [17, 14, 11, 255];
  if (distance > 0.46) return background;
  if (distance > 0.40) return [214, 168, 74, 255];
  const diamond = Math.abs(nx) * 1.35 + Math.abs(ny);
  if (diamond < 0.16) return [255, 122, 24, 255];
  if (diamond < 0.2) return [240, 208, 120, 255];
  return [28, 22, 16, 255];
}

function png(size) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let y = 0; y < size; y += 1) {
    const row = y * (size * 4 + 1);
    raw[row] = 0;
    for (let x = 0; x < size; x += 1) {
      const pixel = paint(x, y, size);
      const index = row + 1 + x * 4;
      raw[index] = pixel[0];
      raw[index + 1] = pixel[1];
      raw[index + 2] = pixel[2];
      raw[index + 3] = pixel[3];
    }
  }
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

writeFileSync(new URL('../public/trainer-icon-192.png', import.meta.url), png(192));
writeFileSync(new URL('../public/trainer-icon-512.png', import.meta.url), png(512));
console.log('icons written');
