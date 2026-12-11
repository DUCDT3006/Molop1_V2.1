import { spawn } from 'child_process';
import puppeteer from 'puppeteer';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';
import { hashSpeechText, normalizeForSpeech } from '../src/utils/speechText.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = join(__dirname, '..');

const PORT = 3000;
const BASE_URL = `http://localhost:${PORT}/Molop1_V2.1/`;

let viteProcess = null;
let browser = null;

async function startViteServer() {
  console.log('Starting Vite dev server...');
  return new Promise((resolve, reject) => {
    viteProcess = spawn('node', ['./node_modules/vite/bin/vite.js', '--port', PORT.toString()], {
      cwd: rootDir,
      stdio: 'pipe',
      shell: false
    });

    let output = '';
    let settled = false;

    viteProcess.stdout.on('data', (data) => {
      output += data.toString();
      if (!settled && (output.includes('Local:') || output.includes(`localhost:${PORT}`))) {
        settled = true;
        console.log('Vite server is ready');
        resolve();
      }
    });

    viteProcess.stderr.on('data', (data) => {
      console.error('Vite stderr:', data.toString());
    });

    viteProcess.on('error', (err) => {
      if (!settled) {
        settled = true;
        reject(err);
      }
    });

    setTimeout(() => {
      if (!settled) {
        settled = true;
        resolve();
      }
    }, 10000);
  });
}

function stopViteServer() {
  if (viteProcess) {
    console.log('Stopping Vite server...');
    try {
      viteProcess.kill();
    } catch {}
    viteProcess = null;
  }
}

function createConsoleErrorCollector(page) {
  const errors = [];
  const handler = (msg) => {
    if (msg.type() === 'error') {
      const text = msg.text();
      if (!text.includes('net::ERR_NETWORK_ACCESS_DENIED') && !text.includes('net::ERR_FILE_NOT_FOUND')) {
        errors.push(text);
      }
    }
  };
  page.on('console', handler);
  return { errors, dispose: () => page.off('console', handler) };
}

async function testRoute(page, { route, name, expectTts = true, preClickSelector = null }) {
  console.log(`\nTesting route: ${name} (${route})`);
  const collector = createConsoleErrorCollector(page);

  try {
    await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle0' });
    await new Promise(r => setTimeout(r, 500));

    if (preClickSelector) {
      await page.waitForSelector(preClickSelector, { timeout: 5000 });
      await page.click(preClickSelector);
      await new Promise(r => setTimeout(r, 500));
    }

    const ttsButtons = await page.$$('.tts-btn');
    console.log(`  Found ${ttsButtons.length} TTS button(s)`);

    if (expectTts && ttsButtons.length === 0) {
      throw new Error(`Expected at least 1 TTS button on ${name}`);
    }

    for (let i = 0; i < ttsButtons.length; i++) {
      const dataText = await ttsButtons[i].evaluate(el => el.getAttribute('data-text'));
      if (!dataText || dataText.trim() === '') {
        throw new Error(`TTS button ${i} on ${name} has empty or missing data-text attribute`);
      }

      const clean = normalizeForSpeech(dataText);
      const hash = hashSpeechText(clean);
      const ok = fs.existsSync(join(rootDir, 'public', 'tts', `${hash}.mp3`));

      if (!ok) {
        throw new Error(`TTS MP3 missing for hash ${hash} on ${name} (text: "${dataText}")`);
      }
    }

    if (ttsButtons.length > 0) {
      console.log('  Clicking first TTS button...');
      await ttsButtons[0].click();
      await new Promise(r => setTimeout(r, 400));
    }

    if (collector.errors.length > 0) {
      throw new Error(`Console errors on ${name}: ${collector.errors.join(', ')}`);
    }

    console.log(`  ✓ ${name} passed`);
  } finally {
    collector.dispose();
  }
}

async function testSudoku(page) {
  console.log('\n=== Testing Sudoku Configurations ===');

  const configs = [
    { size: '3x3', mode: 'Số', expectedCells: 9, expectedSymbols: 4 },
    { size: '3x3', mode: 'Hình', expectedCells: 9, expectedSymbols: 4 },
    { size: '4x4', mode: 'Số', expectedCells: 16, expectedSymbols: 5 },
    { size: '4x4', mode: 'Hình', expectedCells: 16, expectedSymbols: 5 },
    { size: '6x6', mode: 'Số', expectedCells: 36, expectedSymbols: 7 },
    { size: '6x6', mode: 'Hình', expectedCells: 36, expectedSymbols: 7 }
  ];

  for (const config of configs) {
    console.log(`\nTesting Sudoku ${config.size} ${config.mode}...`);
    const collector = createConsoleErrorCollector(page);

    try {
      await page.goto(`${BASE_URL}#dashboard`, { waitUntil: 'networkidle0' });
      await page.goto(`${BASE_URL}#sudoku/1/1`, { waitUntil: 'networkidle0' });

      const sizeSelector = `.level-card[data-size="${config.size}"]`;
      await page.waitForSelector(sizeSelector, { timeout: 5000 });
      await page.click(sizeSelector);

      const modeValue = config.mode === 'Số' ? 'number' : 'shape';
      const modeSelector = `.level-card[data-mode="${modeValue}"]`;
      await page.waitForSelector(modeSelector, { timeout: 5000 });
      await page.click(modeSelector);

      await page.waitForSelector('.sudoku-cell', { timeout: 5000 });

      const titleText = await page.$eval('.header-bar .title', el => el.textContent.trim());
      if (!titleText.includes(config.mode) || !titleText.includes(config.size.split('x')[0])) {
        throw new Error(`Unexpected Sudoku title "${titleText}" for ${config.size} ${config.mode}`);
      }

      const cells = await page.$$('.sudoku-cell');
      if (cells.length !== config.expectedCells) {
        throw new Error(`Expected ${config.expectedCells} cells for ${config.size}, found ${cells.length}`);
      }

      const symbolBtns = await page.$$('.symbol-btn');
      if (symbolBtns.length !== config.expectedSymbols) {
        throw new Error(`Expected ${config.expectedSymbols} symbol buttons for ${config.size}, found ${symbolBtns.length}`);
      }

      const ttsButtons = await page.$$('.tts-btn');
      if (ttsButtons.length === 0) {
        throw new Error(`No TTS button found for Sudoku ${config.size} ${config.mode}`);
      }
      const dataText = await ttsButtons[0].evaluate(el => el.getAttribute('data-text'));
      const hash = hashSpeechText(normalizeForSpeech(dataText));
      if (!fs.existsSync(join(rootDir, 'public', 'tts', `${hash}.mp3`))) {
        throw new Error(`Missing Sudoku TTS MP3 ${hash}.mp3 for "${dataText}"`);
      }

      const emptyCells = await page.$$('.sudoku-cell.empty');
      if (emptyCells.length === 0) {
        throw new Error(`No empty cells found for Sudoku ${config.size} ${config.mode}`);
      }
      console.log(`  Found ${emptyCells.length} empty cell(s), clicking one...`);
      await emptyCells[0].click();
      await new Promise(r => setTimeout(r, 250));

      if (collector.errors.length > 0) {
        throw new Error(`Console errors in Sudoku ${config.size} ${config.mode}: ${collector.errors.join(', ')}`);
      }

      console.log(`  ✓ Sudoku ${config.size} ${config.mode} (${titleText}) passed`);
    } catch (err) {
      throw new Error(`Failed Sudoku ${config.size} ${config.mode}: ${err.message}`);
    } finally {
      collector.dispose();
    }
  }
}

async function testComputedStylesAndContrast(page) {
  console.log('\n=== Testing Computed Styles & Contrast ===');

  // 1. Daily page layout
  await page.goto(`${BASE_URL}#daily/1/1`, { waitUntil: 'networkidle0' });
  await page.waitForSelector('.daily-container', { timeout: 5000 });

  const dailyMetrics = await page.evaluate(() => {
    const dc = document.querySelector('.daily-container');
    const ai = document.querySelector('.activity-item');
    const ib = document.querySelector('.instruction-box');
    const tts = document.querySelector('.tts-btn');
    const pbf = document.querySelector('.progress-bar-fill');
    const sb = document.querySelector('.section-badge');
    const dcStyle = getComputedStyle(dc);
    const aiStyle = getComputedStyle(ai);
    const ibStyle = getComputedStyle(ib);
    const sbStyle = getComputedStyle(sb);
    const ttsRect = tts.getBoundingClientRect();
    const pbfRect = pbf.getBoundingClientRect();
    return {
      maxWidth: dcStyle.maxWidth,
      aiDisplay: aiStyle.display,
      ibBg: ibStyle.backgroundColor,
      ibPad: ibStyle.paddingTop,
      ttsW: ttsRect.width,
      ttsH: ttsRect.height,
      pbfH: pbfRect.height,
      sbBg: sbStyle.backgroundImage || sbStyle.backgroundColor,
    };
  });

  if (dailyMetrics.maxWidth === 'none') throw new Error('.daily-container maxWidth should not be none');
  if (dailyMetrics.aiDisplay !== 'flex') throw new Error(`.activity-item display expected flex, got ${dailyMetrics.aiDisplay}`);
  if (dailyMetrics.ibBg === 'rgba(0, 0, 0, 0)') throw new Error('.instruction-box background is transparent');
  if (dailyMetrics.ttsW < 32 || dailyMetrics.ttsH < 32) throw new Error(`.tts-btn too small: ${dailyMetrics.ttsW}x${dailyMetrics.ttsH}`);
  if (dailyMetrics.pbfH < 6) throw new Error(`.progress-bar-fill height too small: ${dailyMetrics.pbfH}`);
  console.log('  ✓ Daily layout computed styles passed');

  // 2. Basic Math selected option contrast in Light Mode
  await page.goto(`${BASE_URL}#basic-math/1/1`, { waitUntil: 'networkidle0' });
  await page.waitForSelector('.quiz-option', { timeout: 5000 });
  await page.click('.quiz-option');
  const selectedStyles = await page.$eval('.quiz-option.selected', el => {
    const s = getComputedStyle(el);
    return { color: s.color, bg: s.backgroundColor };
  });
  if (selectedStyles.color === selectedStyles.bg) {
    throw new Error(`Selected quiz option has matching color and background: ${selectedStyles.color}`);
  }
  if (selectedStyles.color === 'rgb(255, 255, 255)') {
    throw new Error('Selected quiz option has white text in Light Mode!');
  }
  console.log('  ✓ Light mode quiz-option.selected contrast passed:', selectedStyles);

  // 3. Supermarket qty-btn contrast in Light Mode
  await page.goto(`${BASE_URL}#supermarket/1/1`, { waitUntil: 'networkidle0' });
  await page.waitForSelector('.qty-btn', { timeout: 5000 });
  const qtyStyles = await page.$eval('.qty-btn', el => {
    const s = getComputedStyle(el);
    return { color: s.color, bg: s.backgroundColor };
  });
  if (qtyStyles.color === qtyStyles.bg || qtyStyles.color === 'rgb(255, 255, 255)') {
    throw new Error(`Supermarket .qty-btn unreadable in Light Mode: ${JSON.stringify(qtyStyles)}`);
  }
  console.log('  ✓ Supermarket .qty-btn contrast passed:', qtyStyles);
}

async function testDarkMode(page) {
  console.log('\n=== Testing Dark Mode ===');
  await page.goto(`${BASE_URL}#basic-viet/1/1`, { waitUntil: 'networkidle0' });
  await page.waitForSelector('.dark-mode-toggle', { timeout: 5000 });

  const toggleCount = (await page.$$('.dark-mode-toggle')).length;
  if (toggleCount !== 1) throw new Error(`Expected 1 .dark-mode-toggle button, found ${toggleCount}`);

  // Enable dark mode
  await page.click('.dark-mode-toggle');
  await new Promise(r => setTimeout(r, 250));

  const darkState = await page.evaluate(() => {
    const bodyStyle = getComputedStyle(document.body);
    const btn = document.querySelector('.btn-primary');
    const btnStyle = btn ? getComputedStyle(btn) : null;
    return {
      hasClass: document.documentElement.classList.contains('dark-mode'),
      bodyBg: bodyStyle.backgroundColor,
      bodyColor: bodyStyle.color,
      btnColor: btnStyle ? btnStyle.color : null,
      btnBg: btnStyle ? btnStyle.backgroundColor : null,
    };
  });

  if (!darkState.hasClass) throw new Error('html.dark-mode was not applied on toggle click');
  if (darkState.bodyBg !== 'rgb(9, 9, 11)') throw new Error(`Unexpected dark body bg: ${darkState.bodyBg}`);
  if (darkState.bodyColor !== 'rgb(245, 245, 247)') throw new Error(`Unexpected dark body color: ${darkState.bodyColor}`);
  if (!darkState.btnColor || darkState.btnColor === darkState.btnBg || darkState.btnColor !== 'rgb(17, 17, 19)') {
    throw new Error(`Unexpected dark .btn-primary contrast: ${JSON.stringify(darkState)}`);
  }
  console.log('  ✓ Dark mode enabled & contrast verified:', darkState);

  // Reload and verify persistence
  await page.reload({ waitUntil: 'networkidle0' });
  const persisted = await page.evaluate(() => document.documentElement.classList.contains('dark-mode'));
  if (!persisted) throw new Error('Dark mode did not persist after reload');
  console.log('  ✓ Dark mode persisted across reload');

  // Toggle back to light mode
  await page.waitForSelector('.dark-mode-toggle', { timeout: 5000 });
  await page.click('.dark-mode-toggle');
  await new Promise(r => setTimeout(r, 250));
  const reverted = await page.evaluate(() => !document.documentElement.classList.contains('dark-mode'));
  if (!reverted) throw new Error('Dark mode did not turn off on second toggle click');
  console.log('  ✓ Dark mode toggled back to Light Mode');
}

async function testMobileLayout(page) {
  console.log('\n=== Testing Mobile Layout (390x844) ===');
  await page.setViewport({ width: 390, height: 844 });

  try {
    for (const route of ['#dashboard', '#daily/1/1']) {
      await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle0' });
      await new Promise(r => setTimeout(r, 300));
      const overflow = await page.evaluate(() => ({
        scrollW: document.documentElement.scrollWidth,
        innerW: window.innerWidth
      }));
      if (overflow.scrollW > overflow.innerW + 2) {
        throw new Error(`Horizontal overflow on mobile ${route}: scrollWidth=${overflow.scrollW} > innerWidth=${overflow.innerW}`);
      }
      console.log(`  ✓ Mobile ${route} fits (${overflow.scrollW} <= ${overflow.innerW})`);
    }

    // Check 6x6 Sudoku on mobile 390px
    await page.goto(`${BASE_URL}#sudoku/1/1`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('.level-card[data-size="6x6"]', { timeout: 5000 });
    await page.click('.level-card[data-size="6x6"]');
    await page.waitForSelector('.level-card[data-mode="shape"]', { timeout: 5000 });
    await page.click('.level-card[data-mode="shape"]');
    await page.waitForSelector('.sudoku-6x6 .sudoku-cell', { timeout: 5000 });

    const sudokuOverflow = await page.evaluate(() => ({
      scrollW: document.documentElement.scrollWidth,
      innerW: window.innerWidth
    }));
    if (sudokuOverflow.scrollW > sudokuOverflow.innerW + 2) {
      throw new Error(`Horizontal overflow on mobile Sudoku 6x6: scrollWidth=${sudokuOverflow.scrollW} > innerWidth=${sudokuOverflow.innerW}`);
    }
    console.log(`  ✓ Mobile Sudoku 6x6 fits (${sudokuOverflow.scrollW} <= ${sudokuOverflow.innerW})`);
  } finally {
    await page.setViewport({ width: 1280, height: 720 });
  }
}

async function runTests() {
  let exitCode = 0;
  try {
    await startViteServer();

    console.log('\nLaunching Puppeteer...');
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 720 });

    await page.evaluateOnNewDocument(() => {
      window.HTMLMediaElement.prototype.play = () => Promise.resolve();
      window.Audio = class {
        constructor() {}
        play() { return Promise.resolve(); }
        pause() {}
        set currentTime(v) {}
      };
    });

    const routes = [
      { route: '#dashboard', name: 'Dashboard', expectTts: false },
      { route: '#daily/1/1', name: 'Daily' },
      { route: '#basic-math/1/1', name: 'Basic Math' },
      { route: '#basic-viet/1/1', name: 'Basic Vietnamese' },
      { route: '#coding/1/1', name: 'Coding' },
      { route: '#memory/1/1', name: 'Memory' },
      { route: '#supermarket/1/1', name: 'Supermarket' },
      { route: '#pattern/1/1', name: 'Pattern' },
      { route: '#math-puzzle/1/1', name: 'Math Puzzle' },
      { route: '#advanced/1/1', name: 'Advanced' },
      { route: '#boss/1/5', name: 'Boss Fight', preClickSelector: '#start-boss' },
      { route: '#extra/1/1', name: 'Extra Exercise' }
    ];

    for (const r of routes) {
      await testRoute(page, r);
    }

    await testSudoku(page);
    await testComputedStylesAndContrast(page);
    await testDarkMode(page);
    await testMobileLayout(page);

    console.log('\n\n✓✓✓ [✓] SMOKE TEST PASS ✓✓✓\n');
  } catch (error) {
    console.error('\n\n✗✗✗ SMOKE TEST FAILED ✗✗✗');
    console.error(error);
    exitCode = 1;
  } finally {
    if (browser) {
      try { await browser.close(); } catch {}
    }
    stopViteServer();
    process.exit(exitCode);
  }
}

runTests();
