import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const rootDir = dirname(dirname(fileURLToPath(import.meta.url)));
const sourceCssPath = 'C:/Users/Admin/.gemini/antigravity/brain/6ee23953-9751-42eb-b4be-fc86250ef7be/scratch/source_css_ansi.css';
const targetCssPath = join(rootDir, 'src/style.css');

console.log('Reading source CSS from:', sourceCssPath);
const sourceCSS = readFileSync(sourceCssPath, 'utf-8');

console.log('Reading target CSS from:', targetCssPath);
let targetCSS = readFileSync(targetCssPath, 'utf-8');

console.log('Truncating broken CSS at .level-card.unlocked:hover...');
const truncateMarker = '.level-card.unlocked:hover {';
const truncateIndex = targetCSS.indexOf(truncateMarker);

if (truncateIndex === -1) {
  console.error('Could not find .level-card.unlocked:hover marker in target CSS');
  process.exit(1);
}

targetCSS = targetCSS.substring(0, truncateIndex);

console.log('Adding corrected .level-card.unlocked:hover block...');
targetCSS += `.level-card.unlocked:hover {
  transform: translateY(-4px) scale(1.03);
  border-color: var(--primary);
  box-shadow: var(--shadow-hover);
  background: var(--card-bg-hover);
}

`;

console.log('Extracting remaining CSS from source...');
const memoryMatchMarker = '/* --- Memory Grid --- */';
const extractStartIndex = sourceCSS.indexOf(memoryMatchMarker);

if (extractStartIndex === -1) {
  console.error('Could not find Memory Grid marker in source CSS');
  process.exit(1);
}

let extractedCSS = sourceCSS.substring(extractStartIndex);

console.log('Replacing space theme colors with minimalist variables...');
const colorReplacements = [
  [/#6C63FF/gi, 'var(--primary)'],
  [/#8B83FF/gi, 'var(--primary-light)'],
  [/#0B0E2A/gi, 'var(--bg-dark)'],
  [/#1A1A4E/gi, 'var(--card-bg)'],
  [/rgba\(255,\s*255,\s*255,\s*0\.07\)/gi, 'var(--card-bg)'],
  [/rgba\(255,\s*255,\s*255,\s*0\.12\)/gi, 'var(--card-border)'],
  [/#FFFFFF/gi, 'var(--text)'],
  [/#B8C1EC/gi, 'var(--text-muted)'],
  [/#2ECC71/gi, 'var(--success)'],
  [/#FF6B6B/gi, 'var(--danger)'],
  [/#F1C40F/gi, 'var(--warning)'],
  [/#4ECDC4/gi, 'var(--accent)'],
  [/rgba\(108,\s*99,\s*255,\s*0\.4\)/gi, 'var(--shadow-hover)'],
];

for (const [pattern, replacement] of colorReplacements) {
  extractedCSS = extractedCSS.replace(pattern, replacement);
}

console.log('Appending extracted CSS to target...');
targetCSS += extractedCSS;

console.log('Writing updated CSS to:', targetCssPath);
writeFileSync(targetCssPath, targetCSS, 'utf-8');

console.log('✓ CSS restoration complete!');
