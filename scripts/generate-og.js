import sharp from 'sharp';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dir = dirname(fileURLToPath(import.meta.url));
const root  = join(__dir, '..');

const svg = readFileSync(join(root, 'public/og-image.svg'));
await sharp(Buffer.from(svg))
  .resize(1200, 630)
  .png({ compressionLevel: 8 })
  .toFile(join(root, 'public/og-image.png'));

console.log('✓ og-image.png generated (1200×630)');
