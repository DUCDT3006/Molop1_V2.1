import { defineConfig } from 'vite';
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const rootDir = dirname(fileURLToPath(import.meta.url));
const ttsCacheDir = join(rootDir, '.tts-cache');
const ttsJobs = new Map();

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

async function synthesizeVietnamese(text) {
  text = cleanTtsText(text);
  mkdirSync(ttsCacheDir, { recursive: true });
  const hash = createHash('sha1').update(text).digest('hex');
  const outputPath = join(ttsCacheDir, `${hash}.mp3`);

  if (!existsSync(outputPath)) {
    if (!ttsJobs.has(hash)) {
      const job = execFileAsync('edge-tts.exe', [
        '--voice', 'vi-VN-HoaiMyNeural',
        '--rate=-8%',
        '--pitch=+2Hz',
        '--text', text,
        '--write-media', outputPath,
      ], { timeout: 30000 }).finally(() => {
        ttsJobs.delete(hash);
      });

      ttsJobs.set(hash, job);
    }

    await ttsJobs.get(hash);
  }

  return readFileSync(outputPath);
}

function vietnameseTtsProxy() {
  return {
    name: 'vietnamese-tts-proxy',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = new URL(req.url, 'http://localhost');
        if (!url.pathname.endsWith('/api/tts')) {
          next();
          return;
        }

        const text = (url.searchParams.get('text') || '').trim().slice(0, 200);
        if (!text) {
          res.statusCode = 400;
          res.end('Missing text');
          return;
        }

        try {
          const audio = await synthesizeVietnamese(text);
          res.statusCode = 200;
          res.setHeader('Content-Type', 'audio/mpeg');
          res.setHeader('Cache-Control', 'public, max-age=86400');
          res.end(audio);
        } catch (error) {
          server.config.logger.error(`Vietnamese TTS failed: ${error.message}`);
          res.statusCode = 502;
          res.end('Vietnamese TTS is unavailable');
        }
      });
    },
  };
}

export default defineConfig({
  base: '/Molop1_V2.1/',
  plugins: [vietnameseTtsProxy()],
  build: {
    outDir: 'dist',
    emptyOutDir: false
  }
});
