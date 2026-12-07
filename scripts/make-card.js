/* global process, Buffer */
// Pads an image onto a white 16:9 canvas, replacing the original file.
// Usage: npm run card -- public/images/my-post/my-post.drawio.png
import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const WIDTH = 1280;
const HEIGHT = 720;
const MARGIN = 48;
const BACKGROUND = '#ffffff';

// draw.io keeps the editable diagram in PNG text chunks, which sharp drops
function textChunks(png) {
  const chunks = [];
  for (let at = 8; at < png.length;) {
    const end = at + 12 + png.readUInt32BE(at);
    const type = png.toString('latin1', at + 4, at + 8);
    if (['tEXt', 'zTXt', 'iTXt'].includes(type)) {
      chunks.push(png.subarray(at, end));
    }
    at = end;
  }
  return chunks;
}

const file = process.argv[2];

if (!file?.endsWith('.png')) {
  console.error('Usage: npm run card -- public/images/<post>/<image>.png');
  process.exit(1);
}

const original = await readFile(file);
const { width, height } = await sharp(original).metadata();

if (width === WIDTH && height === HEIGHT) {
  console.log(`${file} is already ${WIDTH}x${HEIGHT}`);
  process.exit(0);
}

const padded = await sharp(original)
  .flatten({ background: BACKGROUND })
  .resize({
    width: WIDTH - 2 * MARGIN,
    height: HEIGHT - 2 * MARGIN,
    fit: 'contain',
    background: BACKGROUND,
  })
  .extend({
    top: MARGIN,
    bottom: MARGIN,
    left: MARGIN,
    right: MARGIN,
    background: BACKGROUND,
  })
  .png()
  .toBuffer();

// The last 12 bytes are the closing IEND chunk
await writeFile(
  file,
  Buffer.concat([
    padded.subarray(0, -12),
    ...textChunks(original),
    padded.subarray(-12),
  ])
);
console.log(`Resized ${file} to ${WIDTH}x${HEIGHT}`);
