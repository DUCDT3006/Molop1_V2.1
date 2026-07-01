import { spawn } from 'child_process';
import puppeteer from 'puppeteer';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { createHash } from 'crypto';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = join(__dirname, '..');

const PORT = 3000;
const BASE_URL = `http://localhost:${PORT}/Molop1_V2.1/`;

let viteProcess = null;
let browser = null;

function cleanTtsText(text) {
  return text
    .replace(/\bemoji\b/gi, ' biểu tượng ')
    .replace(/\bAstro\b/g, ' át trô ')
    .replace(/\bBoss Fight\b/gi, ' thử thách cuối tuần ')
    .replace(/\bCoding\b/gi, ' lập trình ')
    .replace(/\bMemory Match\b/gi, ' ghép thẻ nhớ ')
    .replace(/\bSudoku\b/gi, ' su đô ku ')
    .replace(/\bHSG\b/g, ' học sinh giỏi ')
    .replace(/\bSGK\b/g, ' sách giáo khoa ')
    .replace(/[\u{1F000}-\u{1FAFF}]/gu, ' ')
    .replace(/[\u{2600}-\u{27BF}]/gu, ' ')
    .replace(/[★☆✓✔✕✖→←↑↓↔↵]/g, ' ')
    .replace(/[=]/g, ' bằng ')
    .replace(/[+]/g, ' cộng ')
    .replace(/[-]/g, ' trừ ')
    .replace(/[<>]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 200);
}

function hashSpeechText(text) {
  const cleaned = cleanTtsText(text);
  return createHash('sha1').update(cleaned).digest('hex');
}

async function startViteServer() {
  console.log('Starting Vite dev server...');
  return new Promise((resolve, reject) => {
    viteProcess = spawn('npx', ['vite', '--port', PORT.toString()], {
      cwd: rootDir,
      stdio: 'pipe',
      shell: true
    });

    let output = '';
    
    viteProcess.stdout.on('data', (data) => {
      output += data.toString();
      if (output.includes('Local:') || output.includes(`localhost:${PORT}`)) {
        console.log('Vite server is ready');
        resolve();
      }
    });

    viteProcess.stderr.on('data', (data) => {
      console.error('Vite stderr:', data.toString());
    });

    viteProcess.on('error', reject);

    // Timeout after 10 seconds
    setTimeout(() => resolve(), 10000);
  });
}

function stopViteServer() {
  if (viteProcess) {
    console.log('Stopping Vite server...');
    viteProcess.kill();
  }
}

async function testRoute(page, route, routeName) {
  console.log(`\nTesting route: ${routeName} (${route})`);
  const errors = [];
  
  page.on('console', msg => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    }
  });

  await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1000));

  // Find all TTS buttons
  const ttsButtons = await page.$$('.tts-btn');
  console.log(`  Found ${ttsButtons.length} TTS buttons`);

  if (ttsButtons.length === 0) {
    console.warn(`  ⚠ Warning: No TTS buttons found on ${routeName}`);
  }

  // Check data-text attributes and validate TTS hashes
  for (let i = 0; i < ttsButtons.length; i++) {
    const dataText = await ttsButtons[i].evaluate(el => el.getAttribute('data-text'));
    if (!dataText || dataText.trim() === '') {
      throw new Error(`TTS button ${i} on ${routeName} has empty or missing data-text attribute`);
    }

    // Validate TTS hash exists
    const hash = hashSpeechText(dataText);
    const ttsUrl = `${BASE_URL}tts/${hash}.mp3`;
    
    const exists = await page.evaluate(async (url) => {
      try {
        const response = await fetch(url, { method: 'HEAD' });
        return response.ok;
      } catch {
        return false;
      }
    }, ttsUrl);

    if (!exists) {
      console.warn(`  ⚠ Warning: TTS file not found for hash ${hash} (text: "${dataText.slice(0, 50)}...")`);
    }
  }

  console.log(`  ✓ ${routeName} passed`);
}

async function testSudoku(page) {
  console.log('\n=== Testing Sudoku Configurations ===');
  
  const configs = [
    { size: '3x3', mode: 'Số' },
    { size: '3x3