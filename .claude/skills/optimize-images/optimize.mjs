import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const dir = 'public/photos';
const files = fs.readdirSync(dir).filter(f => /\.(jpg|jpeg|png)$/i.test(f));

let totalBefore = 0;
let totalAfter = 0;

for (const file of files) {
  const input = path.join(dir, file);
  const output = path.join(dir, path.basename(file, path.extname(file)) + '.webp');
  const before = fs.statSync(input).size;
  await sharp(input).webp({ quality: 82 }).toFile(output);
  const after = fs.statSync(output).size;
  const saved = (((before - after) / before) * 100).toFixed(1);
  totalBefore += before;
  totalAfter += after;
  console.log(`${file} → ${path.basename(output)}  (${(before / 1024).toFixed(0)}KB → ${(after / 1024).toFixed(0)}KB, -${saved}%)`);
}

console.log('');
console.log(`Total: ${(totalBefore / 1024).toFixed(0)}KB → ${(totalAfter / 1024).toFixed(0)}KB  (-${(((totalBefore - totalAfter) / totalBefore) * 100).toFixed(1)}%)`);
