import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const appDir = path.join(__dirname, 'src', 'app');
const files = fs.readdirSync(appDir).filter(f => f.endsWith('.js'));

for (const file of files) {
  const filePath = path.join(appDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Strip the replace(/<[^>]*>?/gm, '') part from data-text
  const original = content;
  content = content.replace(/\.replace\(\/<\[\^>\]\*\>\?\/gm,\s*''\)/g, '');
  
  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Patched ${file}`);
  }
}
console.log('Patched UI components to keep HTML tags in data-text');
