import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { normalizeForSpeech, hashSpeechText } from '../src/utils/speechText.js';
import { collectTtsTexts, collectStaticTtsTexts } from '../src/data/ttsTextRegistry.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const publicTtsDir = path.join(rootDir, 'public', 'tts');

async function auditTTS() {
  console.log("Bat dau kiem toan he thong TTS (Audit TTS Coverage)...");

  let lessons = [];
  try {
    const lessonUrl = pathToFileURL(path.join(rootDir, 'src', 'data', 'lessons.js')).href;
    const mod = await import(lessonUrl);
    lessons = mod.lessons;
  } catch (err) {
    console.error("Khong the load lessons.js", err);
    process.exit(1);
  }

  const staticTexts = collectStaticTtsTexts(lessons);
  const allTexts = collectTtsTexts(lessons);
  console.log(`Tim thay ${staticTexts.length} cau static MP3 (Tuan 1 + UI) va ${allTexts.length - staticTexts.length} cau dung Hybrid Web Speech fallback (Tuan 2-4).`);

  let manifestObj = {};
  try {
    const manifestPath = path.join(publicTtsDir, 'manifest.json');
    manifestObj = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  } catch (err) {
    console.error("Loi doc manifest.json hoac chua duoc tao:", err.message);
    process.exit(1);
  }

  const missingFiles = [];
  const sizeZeroFiles = [];
  const missingManifest = [];

  for (const rawText of staticTexts) {
    const cleanText = normalizeForSpeech(rawText);
    if (!cleanText) continue;
    const hash = hashSpeechText(cleanText);

    if (!manifestObj[hash]) {
      missingManifest.push({ hash, text: rawText });
    }

    const filePath = path.join(publicTtsDir, `${hash}.mp3`);
    if (!fs.existsSync(filePath)) {
      missingFiles.push({ hash, text: rawText });
    } else {
      const stats = fs.statSync(filePath);
      if (stats.size === 0) {
        sizeZeroFiles.push({ hash, text: rawText });
      }
    }
  }

  let hasError = false;

  if (missingManifest.length > 0) {
    console.error(`\n[LOI] Thieu ${missingManifest.length} entries trong manifest.json!`);
    missingManifest.slice(0, 5).forEach(m => console.error(` - Hash: ${m.hash}, Text: "${m.text}"`));
    hasError = true;
  }

  if (missingFiles.length > 0) {
    console.error(`\n[LOI] Thieu ${missingFiles.length} file MP3 tren o cung!`);
    missingFiles.slice(0, 5).forEach(m => console.error(` - File: ${m.hash}.mp3, Text: "${m.text}"`));
    hasError = true;
  }

  if (sizeZeroFiles.length > 0) {
    console.error(`\n[LOI] Phat hien ${sizeZeroFiles.length} file MP3 co dung luong bang 0!`);
    sizeZeroFiles.slice(0, 5).forEach(m => console.error(` - File: ${m.hash}.mp3, Text: "${m.text}"`));
    hasError = true;
  }

  if (hasError) {
    console.error("\n[X] KIEM TOAN THAT BAI! Vui long chay 'npm run generate:tts' de tao lai file.");
    process.exit(1);
  }

  console.log("\n[v] KIEM TOAN THANH CONG! Tat ca cac file TTS static da day du.");
}

auditTTS();
