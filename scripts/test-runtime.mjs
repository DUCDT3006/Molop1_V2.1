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

async function testRoute(page, { route, name, expectTts = true, checkStaticMp3 = true, preClickSelector = null }) {
  console.log(`\nTesting route: ${name} (${route})`);
  const collector = createConsoleErrorCollector(page);

  try {
    await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle0' });
    await new Promise(r => setTimeout(r, 400));

    if (preClickSelector) {
      await page.waitForSelector(preClickSelector, { timeout: 5000 });
      await page.click(preClickSelector);
      await new Promise(r => setTimeout(r, 400));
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

      if (checkStaticMp3) {
        const clean = normalizeForSpeech(dataText);
        const hash = hashSpeechText(clean);
        const ok = fs.existsSync(join(rootDir, 'public', 'tts', `${hash}.mp3`));
        if (!ok) {
          throw new Error(`TTS MP3 missing for hash ${hash} on ${name} (text: "${dataText}")`);
        }
      }
    }

    if (ttsButtons.length > 0) {
      console.log('  Clicking first TTS button...');
      await ttsButtons[0].click();
      await new Promise(r => setTimeout(r, 350));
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
  console.log('\n=== Testing Sudoku Configurations + Hint ===');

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

      const emptyCellsBefore = (await page.$$('.sudoku-cell.empty')).length;
      if (emptyCellsBefore === 0) {
        throw new Error(`No empty cells found for Sudoku ${config.size} ${config.mode}`);
      }

      // Test Hint button on first config (3x3 Số)
      if (config.size === '3x3' && config.mode === 'Số') {
        await page.click('#hint-cell-btn');
        await new Promise(r => setTimeout(r, 200));
        const emptyCellsAfterHint = (await page.$$('.sudoku-cell.empty')).length;
        if (emptyCellsAfterHint !== emptyCellsBefore - 1) {
          throw new Error(`Sudoku Hint failed: empty went ${emptyCellsBefore} -> ${emptyCellsAfterHint}`);
        }
        console.log(`  ✓ Sudoku Hint filled 1 cell (${emptyCellsBefore} -> ${emptyCellsAfterHint})`);
      } else {
        const emptyCells = await page.$$('.sudoku-cell.empty');
        await emptyCells[0].click();
        await new Promise(r => setTimeout(r, 200));
      }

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

async function testV3Features(page) {
  console.log('\n=== Testing V3.0 Features (Weeks 2-4, Parent Gate, Endless, Mistake Review, Shop) ===');
  const collector = createConsoleErrorCollector(page);

  try {
    // 1. Default week lock check on Dashboard
    await page.goto(`${BASE_URL}#dashboard`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('.week-tab', { timeout: 5000 });
    const week2DisabledInitially = await page.$eval('.week-tab[data-week="2"]', btn => btn.disabled);
    if (!week2DisabledInitially) {
      throw new Error('Week 2 should be locked initially before winning Week 1 Boss');
    }
    console.log('  ✓ Week 2 locked initially by progression');

    // 2. Parent Gate (#parent) - reject wrong answer, accept parsed multiplication
    await page.goto(`${BASE_URL}#parent`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('#parent-gate-question', { timeout: 5000 });
    await page.type('#parent-gate-input', '1');
    await page.click('#parent-gate-submit');
    await page.waitForSelector('#parent-gate-error', { timeout: 3000 });
    console.log('  ✓ Parent Gate rejects wrong answer');

    const questionText = await page.$eval('#parent-gate-question', el => el.textContent.toLowerCase());
    const wordMap = { hai: 2, ba: 3, 'bốn': 4, 'năm': 5, 'sáu': 6, 'bảy': 7, 'tám': 8, 'chín': 9 };
    const m = questionText.match(/(\S+)\s+nhân\s+(\S+)/);
    if (!m || !wordMap[m[1]] || !wordMap[m[2]]) {
      throw new Error(`Could not parse Parent Gate question: "${questionText}"`);
    }
    const gateAnswer = String(wordMap[m[1]] * wordMap[m[2]]);
    await page.evaluate(() => { document.querySelector('#parent-gate-input').value = ''; });
    await page.type('#parent-gate-input', gateAnswer);
    await page.click('#parent-gate-submit');
    await page.waitForSelector('#toggle-unlock-all', { timeout: 5000 });

    const skillBars = (await page.$$('.skill-bar-row')).length;
    if (skillBars !== 4) throw new Error(`Expected 4 skill bars in Parent Dashboard, got ${skillBars}`);
    await page.click('#toggle-unlock-all');
    await new Promise(r => setTimeout(r, 200));
    console.log('  ✓ Parent Gate solved & unlock-all enabled');

    // 3. Switch Weeks 2, 3, 4 on Dashboard + open daily lessons
    await page.goto(`${BASE_URL}#dashboard`, { waitUntil: 'networkidle0' });
    for (const w of [2, 3, 4]) {
      await page.waitForSelector(`.week-tab[data-week="${w}"]`, { timeout: 5000 });
      await page.click(`.week-tab[data-week="${w}"]`);
      await new Promise(r => setTimeout(r, 200));
      const dayCards = (await page.$$('.day-card')).length;
      if (dayCards !== 5) throw new Error(`Expected 5 day cards for Week ${w}, got ${dayCards}`);
    }
    console.log('  ✓ Week Switcher switched Weeks 2, 3, 4 (5 days each)');

    for (const w of [2, 3, 4]) {
      await testRoute(page, { route: `#daily/${w}/1`, name: `Daily W${w}D1`, checkStaticMp3: false });
    }

    // 4. Mistake recording & Mistake Review (#review)
    await page.goto(`${BASE_URL}#basic-math/1/1`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('.quiz-option[data-val="4"]', { timeout: 5000 });
    await page.click('.quiz-option[data-val="4"]');
    await page.click('#confirm-btn');
    await new Promise(r => setTimeout(r, 300));

    await page.goto(`${BASE_URL}#review`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('.quiz-option', { timeout: 5000 });
    console.log('  ✓ Wrong answer recorded & loaded inside #review');

    // 5. Endless Practice (#endless)
    await page.goto(`${BASE_URL}#endless`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('[data-endless-mode="math"]', { timeout: 5000 });
    await page.click('[data-endless-mode="math"]');
    await page.waitForSelector('.quiz-option', { timeout: 5000 });
    console.log('  ✓ Endless Toán Siêu Tốc rendered');

    await page.click('#back-endless-menu');
    await page.waitForSelector('[data-endless-mode="sudoku"]', { timeout: 5000 });
    await page.click('[data-endless-mode="sudoku"]');
    await page.waitForSelector('.sudoku-cell', { timeout: 5000 });
    const endlessCells = (await page.$$('.sudoku-cell')).length;
    if (endlessCells !== 16) throw new Error(`Expected 16 cells in Endless Sudoku, got ${endlessCells}`);
    const beforeHint = (await page.$$('.sudoku-cell.empty')).length;
    await page.click('#hint-cell-btn');
    await new Promise(r => setTimeout(r, 200));
    const afterHint = (await page.$$('.sudoku-cell.empty')).length;
    if (afterHint !== beforeHint - 1) throw new Error(`Endless Sudoku Hint failed: ${beforeHint} -> ${afterHint}`);
    console.log('  ✓ Endless Sudoku Vô Hạn 4x4 & Hint passed');

    // 6. Astro Shop (#shop)
    await page.evaluate(() => {
      const s = JSON.parse(localStorage.getItem('molop1_v21') || '{}');
      s.stars = 20;
      localStorage.setItem('molop1_v21', JSON.stringify(s));
    });
    await page.goto(`${BASE_URL}#shop`, { waitUntil: 'networkidle0' });
    await page.waitForSelector('[data-buy="pet-cat"]', { timeout: 5000 });
    await page.click('[data-buy="pet-cat"]');
    await new Promise(r => setTimeout(r, 250));
    const hasEquippedPet = await page.$('.mascot-pet');
    if (!hasEquippedPet) throw new Error('Buying pet-cat did not render .mascot-pet on Mascot');
    console.log('  ✓ Astro Shop purchase & live Mascot update passed');

    // Restore clean localStorage defaults for remaining style/mobile checks
    await page.evaluate(() => localStorage.removeItem('molop1_v21'));

    if (collector.errors.length > 0) {
      throw new Error(`Console errors during V3 tests: ${collector.errors.join(', ')}`);
    }
  } finally {
    collector.dispose();
  }
}

async function testComputedStylesAndContrast(page) {
  console.log('\n=== Testing Computed Styles, Touch Targets & Contrast ===');

  await page.goto(`${BASE_URL}#dashboard`, { waitUntil: 'networkidle0' });
  await page.waitForSelector('.day-card', { timeout: 5000 });
  const dashCardA11y = await page.$eval('.day-card:not(.locked)', el => ({
    role: el.getAttribute('role'),
    tabindex: el.getAttribute('tabindex'),
    bodyBg: getComputedStyle(document.body).backgroundColor
  }));
  if (dashCardA11y.role !== 'button' || dashCardA11y.tabindex !== '0') {
    throw new Error(`Dashboard .day-card missing button a11y attributes: ${JSON.stringify(dashCardA11y)}`);
  }
  if (dashCardA11y.bodyBg !== 'rgb(240, 253, 250)') {
    throw new Error(`Expected Mint Light body bg rgb(240, 253, 250), got ${dashCardA11y.bodyBg}`);
  }
  console.log('  ✓ Dashboard Light Mint bg & card a11y passed:', dashCardA11y);

  await page.goto(`${BASE_URL}#daily/1/1`, { waitUntil: 'networkidle0' });
  await page.waitForSelector('.daily-container', { timeout: 5000 });

  const dailyMetrics = await page.evaluate(() => {
    const dc = document.querySelector('.daily-container');
    const ai = document.querySelector('.activity-item');
    const ib = document.querySelector('.instruction-box');
    const tts = document.querySelector('.tts-btn');
    const pbf = document.querySelector('.progress-bar-fill');
    const dcStyle = getComputedStyle(dc);
    const aiStyle = getComputedStyle(ai);
    const ibStyle = getComputedStyle(ib);
    const ttsRect = tts.getBoundingClientRect();
    const pbfRect = pbf.getBoundingClientRect();
    return {
      maxWidth: dcStyle.maxWidth,
      aiDisplay: aiStyle.display,
      aiRole: ai.getAttribute('role'),
      aiTabindex: ai.getAttribute('tabindex'),
      ibBg: ibStyle.backgroundColor,
      ttsW: ttsRect.width,
      ttsH: ttsRect.height,
      pbfH: pbfRect.height,
    };
  });

  if (dailyMetrics.maxWidth === 'none') throw new Error('.daily-container maxWidth should not be none');
  if (dailyMetrics.aiDisplay !== 'flex') throw new Error(`.activity-item display expected flex, got ${dailyMetrics.aiDisplay}`);
  if (dailyMetrics.aiRole !== 'button' || dailyMetrics.aiTabindex !== '0') throw new Error('.activity-item missing button a11y attributes');
  if (dailyMetrics.ibBg === 'rgba(0, 0, 0, 0)') throw new Error('.instruction-box background is transparent');
  if (dailyMetrics.ttsW < 44 || dailyMetrics.ttsH < 44) throw new Error(`.tts-btn below 44px touch target: ${dailyMetrics.ttsW}x${dailyMetrics.ttsH}`);
  if (dailyMetrics.pbfH < 6) throw new Error(`.progress-bar-fill height too small: ${dailyMetrics.pbfH}`);
  console.log('  ✓ Daily layout & >=44px TTS target passed');

  await page.goto(`${BASE_URL}#basic-math/1/1`, { waitUntil: 'networkidle0' });
  await page.waitForSelector('.quiz-option', { timeout: 5000 });
  await page.click('.quiz-option');
  const selectedStyles = await page.$eval('.quiz-option.selected', el => {
    const s = getComputedStyle(el);
    return { color: s.color, bg: s.backgroundColor };
  });
  if (selectedStyles.color === selectedStyles.bg || selectedStyles.color === 'rgb(255, 255, 255)') {
    throw new Error(`Invalid Light Mode .quiz-option.selected contrast: ${JSON.stringify(selectedStyles)}`);
  }
  console.log('  ✓ Light mode quiz-option.selected contrast passed:', selectedStyles);

  await page.goto(`${BASE_URL}#supermarket/1/1`, { waitUntil: 'networkidle0' });
  await page.waitForSelector('.qty-btn', { timeout: 5000 });
  const qtyMetrics = await page.$eval('.qty-btn', el => {
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return { color: s.color, bg: s.backgroundColor, w: r.width, h: r.height };
  });
  if (qtyMetrics.w < 44 || qtyMetrics.h < 44) {
    throw new Error(`.qty-btn below 44px touch target: ${qtyMetrics.w}x${qtyMetrics.h}`);
  }
  if (qtyMetrics.color === qtyMetrics.bg || qtyMetrics.color === 'rgb(255, 255, 255)') {
    throw new Error(`Supermarket .qty-btn unreadable in Light Mode: ${JSON.stringify(qtyMetrics)}`);
  }
  console.log('  ✓ Supermarket .qty-btn >=44px & contrast passed:', qtyMetrics);

  await page.goto(`${BASE_URL}#basic-viet/1/1`, { waitUntil: 'networkidle0' });
  await page.waitForSelector('.btn-primary', { timeout: 5000 });
  const lightBtn = await page.$eval('.btn-primary', el => {
    const s = getComputedStyle(el);
    return { color: s.color, bg: s.backgroundColor };
  });
  if (lightBtn.bg !== 'rgb(15, 118, 110)' || lightBtn.color !== 'rgb(255, 255, 255)') {
    throw new Error(`Expected Light Mint .btn-primary rgb(15, 118, 110) / white, got ${JSON.stringify(lightBtn)}`);
  }
  console.log('  ✓ Light Mint .btn-primary colors verified:', lightBtn);
}

async function testDarkMode(page) {
  console.log('\n=== Testing Dark Mode (Rừng Đêm Bạc Hà & Trăng Mật Ong) ===');
  await page.goto(`${BASE_URL}#basic-viet/1/1`, { waitUntil: 'networkidle0' });
  await page.waitForSelector('.dark-mode-toggle', { timeout: 5000 });

  const toggleCount = (await page.$$('.dark-mode-toggle')).length;
  if (toggleCount !== 1) throw new Error(`Expected 1 .dark-mode-toggle button, found ${toggleCount}`);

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
  if (darkState.bodyBg !== 'rgb(7, 25, 26)') throw new Error(`Unexpected dark body bg: ${darkState.bodyBg}`);
  if (darkState.bodyColor !== 'rgb(240, 253, 250)') throw new Error(`Unexpected dark body color: ${darkState.bodyColor}`);
  if (darkState.btnColor !== 'rgb(7, 25, 26)' || darkState.btnBg !== 'rgb(45, 212, 191)') {
    throw new Error(`Unexpected dark .btn-primary contrast: ${JSON.stringify(darkState)}`);
  }
  console.log('  ✓ Dark mode enabled & contrast verified:', darkState);

  await page.reload({ waitUntil: 'networkidle0' });
  const persisted = await page.evaluate(() => document.documentElement.classList.contains('dark-mode'));
  if (!persisted) throw new Error('Dark mode did not persist after reload');
  console.log('  ✓ Dark mode persisted across reload');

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
    for (const route of ['#dashboard', '#daily/1/1', '#endless', '#shop', '#parent']) {
      await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle0' });
      await new Promise(r => setTimeout(r, 250));
      const overflow = await page.evaluate(() => ({
        scrollW: document.documentElement.scrollWidth,
        innerW: window.innerWidth
      }));
      if (overflow.scrollW > overflow.innerW + 2) {
        throw new Error(`Horizontal overflow on mobile ${route}: scrollWidth=${overflow.scrollW} > innerWidth=${overflow.innerW}`);
      }
      console.log(`  ✓ Mobile ${route} fits (${overflow.scrollW} <= ${overflow.innerW})`);
    }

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
      window.SpeechSynthesisUtterance = class {
        constructor(text) { this.text = text; }
      };
      window.speechSynthesis = {
        speak(u) { setTimeout(() => { if (u && u.onend) u.onend(); }, 10); },
        cancel() {},
        getVoices() { return [{ lang: 'vi-VN', name: 'Mock VI' }]; }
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
    await testV3Features(page);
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
