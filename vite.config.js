import { defineConfig } from 'vite';
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { normalizeForSpeech } from './src/utils/speechText.js';

const execFileAsync = promisify(execFile);
const rootDir = dirname(fileURLToPath(import.meta.url));
const ttsCacheDir = join(rootDir, '.tts-cache');
const ttsJobs = new Map();

async function synthesizeVietnamese(text) {
  text = normalizeForSpeech(text);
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
    emptyOutDir: true
  }
});
