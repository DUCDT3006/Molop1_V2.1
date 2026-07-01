#!/usr/bin/env node

import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

const DARK_MODE_CSS = `
/* --- Dark Mode --- */
body.dark-mode {
  --primary: #ffffff;
  --primary-light: #dddddd;
  --primary-dark: #cccccc;
  --bg-dark: #121212;
  --bg-medium: #1e1e1e;
  --bg-light: #2c2c2c;
  --card-bg: #1f1f1f;
  --card-bg-hover: #2d2d2d;
  --card-border: #333333;
  --text: #ffffff;
  --text-muted: #aaaaaa;
  --text-dim: #777777;
}

.dark-mode-toggle {
  position: fixed;
  bottom: 24px;
  left: 24px;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: var(--card-bg);
  border: 2px solid var(--card-border);
  color: var(--text);
  font-size: 1.8rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: var(--shadow-card);
  z-index: 1000;
  transition: var(--transition);
}

.dark-mode-toggle:hover {
  transform: scale(1.1);
  border-color: var(--primary);
}
`;

const DARK_MODE_JS = `// Dark mode logic
function initDarkMode() {
  const isDarkMode = localStorage.getItem('molop_dark_mode') === 'true';
  if (isDarkMode) {
    document.body.classList.add('dark-mode');
  }

  const toggleBtn = document.createElement('button');
  toggleBtn.className = 'dark-mode-toggle';
  toggleBtn.innerHTML = isDarkMode ? '☀️' : '🌙';
  toggleBtn.title = 'Chuyển đổi Giao diện';
  toggleBtn.onclick = () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('molop_dark_mode', isDark);
    toggleBtn.innerHTML = isDark ? '☀️' : '🌙';
  };
  document.body.appendChild(toggleBtn);
}
initDarkMode();

// Global navigation helper`;

console.log('🌙 Applying Dark Mode to Molop1...\n');

// Process CSS file
try {
  const cssPath = join(process.cwd(), 'src', 'style.css');
  let cssContent = readFileSync(cssPath, 'utf-8');

  if (cssContent.includes('.dark-mode')) {
    console.log('✅ Dark mode CSS already exists in src/style.css');
  } else {
    cssContent += DARK_MODE_CSS;
    writeFileSync(cssPath, cssContent, 'utf-8');
    console.log('✅ Added dark mode CSS to src/style.css');
  }
} catch (error) {
  console.error('❌ Error processing CSS file:', error.message);
  process.exit(1);
}

// Process JavaScript file
try {
  const jsPath = join(process.cwd(), 'src', 'main.js');
  let jsContent = readFileSync(jsPath, 'utf-8');

  if (jsContent.includes('initDarkMode')) {
    console.log('✅ Dark mode JS already exists in src/main.js');
  } else {
    jsContent = jsContent.replace('// Global navigation helper', DARK_MODE_JS);
    writeFileSync(jsPath, jsContent, 'utf-8');
    console.log('✅ Added dark mode JS to src/main.js');
  }
} catch (error) {
  console.error('❌ Error processing JS file:', error.message);
  process.exit(1);
}

console.log('\n🎉 Dark mode successfully applied!');
console.log('💡 Users can now toggle dark mode using the button in the bottom-left corner.');
