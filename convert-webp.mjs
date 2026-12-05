import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const rootDir = './public/img';
const validExtensions = ['.png', '.jpg', '.jpeg'];

async function processDirectory(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      await processDirectory(fullPath);
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (validExtensions.includes(ext)) {
        const outPath = fullPath.replace(/\.[^.]+$/, '.webp');
        
        await sharp(fullPath)
          .webp({ quality: 85 })
          .toFile(outPath);

        fs.unlinkSync(fullPath); // Apaga o arquivo original (.png/.jpg)
        console.log(`Convertido: ${fullPath} -> ${outPath}`);
      }
    }
  }
}

await processDirectory(rootDir);
console.log('Conversão concluída!');