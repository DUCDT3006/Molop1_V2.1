import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { execFile } from 'child_process';
import util from 'util';
import { normalizeForSpeech, hashSpeechText } from '../src/utils/speechText.js';
import { collectTtsTexts, collectStaticTtsTexts } from '../src/data/ttsTextRegistry.js';

const execFileAsync = util.promisify(execFile);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const publicTtsDir = path.join(rootDir, 'public', 'tts');

// Create TTS directory if it doesn't exist
if (!fs.existsSync(publicTtsDir)) {
  fs.mkdirSync(publicTtsDir, { recursive: true });
}

async function extractTexts() {
  try {
    const lessonUrl = pathToFileURL(path.join(rootDir, 'src', 'data', 'lessons.js')).href;
    const { lessons } = await import(lessonUrl);
    const includeAll = process.argv.includes('--all');
    return includeAll ? collectTtsTexts(lessons) : collectStaticTtsTexts(lessons);
  } catch (err) {
    console.error("Lỗi khi load lessons.js:", err);
    return [];
  }
}

async function generateTTS() {
  const texts = await extractTexts();
  console.log(`Tìm thấy ${texts.length} câu cần tạo TTS.`);

  const manifest = {};
  let successCount = 0;
  let failCount = 0;

  for (const rawText of texts) {
    if (!rawText || typeof rawText !== 'string') continue;

    const cleanText = normalizeForSpeech(rawText);
    if (!cleanText) continue;

    const hash = hashSpeechText(cleanText);
    const filename = `${hash}.mp3`;
    const outputPath = path.join(publicTtsDir, filename);

    if (fs.existsSync(outputPath)) {
      const stats = fs.statSync(outputPath);
      if (stats.size > 0) {
        manifest[hash] = {
          text: rawText,
          clean: cleanText,
          src: `/Molop1_V2.1/tts/${filename}`
        };
        successCount++;
        continue;
      }
    }

    try {
      console.log(`Đang tạo TTS cho: "${cleanText}"`);
      // Rate -8% and pitch +2Hz for HoaiMy
      await execFileAsync('edge-tts', [
        '--voice', 'vi-VN-HoaiMyNeural',
        '--rate=-8%',
        '--pitch=+2Hz',
        '--text', cleanText,
        '--write-media', outputPath
      ], { timeout: 30000 });

      if (fs.existsSync(outputPath) && fs.statSync(outputPath).size > 0) {
        manifest[hash] = {
          text: rawText,
          clean: cleanText,
          src: `/Molop1_V2.1/tts/${filename}`
        };
        successCount++;
        // Thêm delay 500ms để tránh rate limit của edge-tts
        await new Promise(resolve => setTimeout(resolve, 500));
      } else {
        throw new Error("File created but size is 0");
      }
    } catch (err) {
      console.error(`Lỗi tạo TTS cho hash ${hash}:`, err.message);
      failCount++;
      // Clean up empty file, handle EBUSY
      try {
        if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath);
      } catch (e) {
        console.error("Không thể xóa file rác (đang bị khóa):", e.message);
      }
    }
  }

  // Save the JSON manifest to public
  fs.writeFileSync(path.join(publicTtsDir, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');

  // Save the JS manifest to src/data/ttsManifest.js
  const jsManifestContent = `// Auto-generated file. DO NOT EDIT.\nexport const ttsManifest = ${JSON.stringify(manifest, null, 2)};\n`;
  fs.writeFileSync(path.join(rootDir, 'src', 'data', 'ttsManifest.js'), jsManifestContent, 'utf8');

  console.log(`\nHoàn thành! Thành công: ${successCount}. Thất bại: ${failCount}.`);
  if (failCount > 0) {
    console.error("CẢNH BÁO: Có một số file không tạo được. Vui lòng kiểm tra lại edge-tts.");
    process.exit(1);
  }
}

generateTTS();
