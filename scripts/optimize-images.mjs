import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';
const dir = path.resolve('public/img');
await mkdir(dir, { recursive: true });
for (const file of await readdir(dir)) {
  if (!/\.(jpe?g|png)$/i.test(file)) continue;
  const input = path.join(dir, file);
  const stem = path.parse(file).name;
  const meta = await sharp(input).metadata();
  const widths = [480, 800, 1200].filter((width) => width < meta.width);
  if (!widths.length) widths.push(meta.width);
  for (const width of widths) {
    await sharp(input).resize({ width, withoutEnlargement: true }).webp({ quality: 80 }).toFile(path.join(dir, `${stem}-${width}.webp`));
  }
  await sharp(input).webp({ quality: 82 }).toFile(path.join(dir, `${stem}.webp`));
}
console.log('WebP gerados em 480, 800 e 1200 px quando aplicável.');

