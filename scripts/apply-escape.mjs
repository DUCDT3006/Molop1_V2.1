#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const srcAppDir = path.join(__dirname, '..', 'src', 'app');

// Regex to find TTS button patterns with data-text="${...}"
const ttsButtonRegex = /<button\s+class="tts-btn"\s+onclick="playTTS\(this\.dataset\.text,\s*this\)"\s+data-text="\$\{([^}]+)\}">🔊<\/button>/g;

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let modified = false;
  let hasEscapeImport = content.includes('escapeSpeechAttr');

  // Find all TTS button matches
  const matches = [...content.matchAll(ttsButtonRegex)];
  
  for (const match of matches) {
    const variable = match[1].trim();
    
    // Skip if already wrapped with escapeSpeechAttr
    if (variable.startsWith('escapeSpeechAttr(')) {
      continue;
    }

    // Replace with escapeSpeechAttr wrapped version
    const oldPattern = match[0];
    const newPattern = `<button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="\${escapeSpeechAttr(${variable})}">🔊</button>`;
    
    content = content.replace(oldPattern, newPattern);
    modified = true;
  }

  // Add import if modified and doesn't have it
  if (modified && !hasEscapeImport) {
    // Find existing imports from speechText.js
    const importRegex = /import\s+\{([^}]+)\}\s+from\s+['"]\.\.\/utils\/speechText\.js['"]/;
    const importMatch = content.match(importRegex);
    
    if (importMatch) {
      // Add to existing import
      const existingImports = importMatch[1];
      const newImports = existingImports.trim() + ', escapeSpeechAttr';
      content = content.replace(importMatch[0], `import { ${newImports} } from '../utils/speechText.js'`);
    } else {
      // Add new import at the top (after other imports)
      const lines = content.split('\n');
      let insertIndex = 0;
      
      // Find last import line
      for (let i = 0; i < lines.length; i++) {
        if (lines[i].trim().startsWith('import ')) {
          insertIndex = i + 1;
        }
      }
      
      lines.splice(insertIndex, 0, "import { escapeSpeechAttr } from '../utils/speechText.js';");
      content = lines.join('\n');
    }
  }

  if (modified) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✅ Updated: ${path.basename(filePath)}`);
  }

  return modified;
}

function scanDirectory(dir) {
  const files = fs.readdirSync(dir);
  let totalModified = 0;

  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      totalModified += scanDirectory(filePath);
    } else if (file.endsWith('.js')) {
      if (processFile(filePath)) {
        totalModified++;
      }
    }
  }

  return totalModified;
}

console.log('🔍 Scanning src/app/ for TTS buttons without escapeSpeechAttr...\n');

if (!fs.existsSync(srcAppDir)) {
  console.error(`❌ Directory not found: ${srcAppDir}`);
  process.exit(1);
}

const modified = scanDirectory(srcAppDir);

console.log(`\n✨ Complete! Modified ${modified} file(s).`);
process.exit(0);
