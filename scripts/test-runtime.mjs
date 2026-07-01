import { spawn } from 'child_process';
import puppeteer from 'puppeteer';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = join(__dirname, '..');

const PORT = 3000;
const BASE_URL = `http://localhost:${PORT}`;

let viteProcess = null;
let browser = null;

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

  await page.goto(`${BASE_URL}/${route}`, { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1000));

  // Find all TTS buttons
  const ttsButtons = await page.$$('.tts-btn');
  console.log(`  Found ${ttsButtons.length} TTS buttons`);

  if (ttsButtons.length === 0) {
    console.warn(`  ⚠ Warning: No TTS buttons found on ${routeName}`);
  }

  // Check data-text attributes
  for (let i = 0; i < ttsButtons.length; i++) {
    const dataText = await ttsButtons[i].evaluate(el => el.getAttribute('data-text'));
    if (!dataText || dataText.trim() === '') {
      throw new Error(`TTS button ${i} on ${routeName} has empty or missing data-text attribute`);
    }
  }

  // Click the first TTS button if available
  if (ttsButtons.length > 0) {
    console.log('  Clicking first TTS button...');
    await ttsButtons[0].click();
    await new Promise(r => setTimeout(r, 1000));

    if (errors.length > 0) {
      throw new Error(`Console errors after clicking TTS button on ${routeName}: ${errors.join(', ')}`);
    }
  }

  console.log(`  ✓ ${routeName} passed`);
}

async function testSudoku(page) {
  console.log('\n=== Testing Sudoku Configurations ===');
  
  const configs = [
    { size: '3x3', mode: 'Số' },
    { size: '3x3', mode: 'Hình' },
    { size: '4x4', mode: 'Số' },
    { size: '4x4', mode: 'Hình' },
    { size: '6x6', mode: 'Số' },
    { size: '6x6', mode: 'Hình' }
  ];

  for (const config of configs) {
    console.log(`\nTesting Sudoku ${config.size} ${config.mode}...`);
    const errors = [];
    
    const errorHandler = (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    };
    
    page.on('console', errorHandler);

    try {
      // Navigate to sudoku
      await page.goto(`${BASE_URL}/#sudoku/1/1`, { waitUntil: 'networkidle0' });
      await new Promise(r => setTimeout(r, 1500));

      // Wait for size selection screen
      await page.waitForSelector('.size-card, .sudoku-size-option, button', { timeout: 5000 });

      // Click on size button
      const sizeButtons = await page.$$('button');
      let sizeClicked = false;
      
      for (const btn of sizeButtons) {
        const text = await btn.evaluate(el => el.textContent);
        if (text && text.includes(config.size)) {
          await btn.click();
          sizeClicked = true;
          break;
        }
      }

      if (!sizeClicked) {
        throw new Error(`Could not find size button for ${config.size}`);
      }

      await new Promise(r => setTimeout(r, 1000));

      // Wait for mode selection screen
      await page.waitForSelector('button', { timeout: 5000 });

      // Click on mode button
      const modeButtons = await page.$$('button');
      let modeClicked = false;
      
      for (const btn of modeButtons) {
        const text = await btn.evaluate(el => el.textContent);
        if (text && text.includes(config.mode)) {
          await btn.click();
          modeClicked = true;
          break;
        }
      }

      if (!modeClicked) {
        throw new Error(`Could not find mode button for ${config.mode}`);
      }

      await new Promise(r => setTimeout(r, 2000));

      // Wait for grid to render
      await page.waitForSelector('.sudoku-cell, .cell', { timeout: 5000 });

      // Check for TTS button
      const ttsButtons = await page.$$('.tts-btn');
      if (ttsButtons.length === 0) {
        console.warn(`  ⚠ Warning: No TTS buttons found for Sudoku ${config.size} ${config.mode}`);
      } else {
        console.log(`  Found ${ttsButtons.length} TTS button(s)`);
      }

      // Try to click an empty cell
      const emptyCells = await page.$$('.sudoku-cell.empty, .cell.empty, .sudoku-cell:not(.filled), .cell:not(.filled)');
      if (emptyCells.length > 0) {
        console.log(`  Found ${emptyCells.length} empty cell(s), clicking one...`);
        await emptyCells[0].click();
        await new Promise(r => setTimeout(r, 500));
      } else {
        console.log('  No empty cells found (puzzle might be complete or selector different)');
      }

      // Check for errors
      if (errors.length > 0) {
        throw new Error(`Console errors in Sudoku ${config.size} ${config.mode}: ${errors.join(', ')}`);
      }

      console.log(`  ✓ Sudoku ${config.size} ${config.mode} passed`);
    } catch (err) {
      throw new Error(`Failed Sudoku ${config.size} ${config.mode}: ${err.message}`);
    } finally {
      page.off('console', errorHandler);
    }
  }
}

async function runTests() {
  try {
    // Start Vite server
    await startViteServer();

    // Launch browser
    console.log('\nLaunching Puppeteer...');
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 720 });

    // Test main routes
    const routes = [
      { route: '#daily/1/1', name: 'Daily' },
      { route: '#basic-math/1/1', name: 'Basic Math' },
      { route: '#basic-viet/1/1', name: 'Basic Vietnamese' },
      { route: '#coding/1/1', name: 'Coding' },
      { route: '#memory/1/1', name: 'Memory' },
      { route: '#supermarket/1/1', name: 'Supermarket' },
      { route: '#advanced/1/1', name: 'Advanced' }
    ];

    for (const { route, name } of routes) {
      await testRoute(page, route, name);
    }

    // Test Sudoku separately with all configurations
    await testSudoku(page);

    console.log('\n\n✓✓✓ [✓] SMOKE TEST PASS ✓✓✓\n');

  } catch (error) {
    console.error('\n\n✗✗✗ SMOKE TEST FAILED ✗✗✗');
    console.error(error);
    process.exit(1);
  } finally {
    // Cleanup
    if (browser) {
      await browser.close();
    }
    stopViteServer();
  }
}

// Run tests
runTests();
