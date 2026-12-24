import { readdirSync } from 'node:fs';
import sharp from 'sharp';

for (const name of readdirSync('shots')) {
  const text = (await sharp('shots/' + name).webp({ quality: 70 }).toBuffer()).toString('base64');
  console.log('@@BEGIN ' + name);
  for (let i = 0; i < text.length; i += 4000) console.log('@@' + text.slice(i, i + 4000));
  console.log('@@END');
}
