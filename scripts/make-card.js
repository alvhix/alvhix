/* global process */
// Pads an image onto a white 16:9 canvas for the /blog cards.
// Usage: npm run card -- public/images/my-post/my-post.drawio.png
import path from 'node:path';
import sharp from 'sharp';

const WIDTH = 1280;
const HEIGHT = 720;
const MARGIN = 48;
const BACKGROUND = '#ffffff';

const input = process.argv[2];

if (!input) {
  console.error('Usage: npm run card -- public/images/<post>/<image>');
  process.exit(1);
}

const { dir, name } = path.parse(input);
const output = path.join(dir, `${name.replace(/\.drawio$/, '')}.card.png`);

await sharp(input)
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
  .toFile(output);

const url = path.relative('public', output).split(path.sep).join('/');
console.log(`Created ${output}\nAdd to the post:\ncardImage: '/${url}'`);
