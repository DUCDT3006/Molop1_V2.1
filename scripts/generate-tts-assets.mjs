import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { exec } from 'child_process';
import util from 'util';
import { normalizeForSpeech, hashSpeechText } from '../src/utils/speechText.js';

const execAsync = util.promisify(exec);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const publicTtsDir = path.join(rootDir, 'public', 'tts');

// Create TTS directory if it doesn't exist
if (!fs.existsSync(publicTtsDir)) {
  fs.mkdirSync(publicTtsDir, { recursive: true });
}

async function extractTexts() {
  const texts = new Set();

  // 1. Extract from lessons.js by importing it
  try {
    const lessonUrl = pathToFileURL(path.join(rootDir, 'src', 'data', 'lessons.js')).href;
    const { lessons } = await import(lessonUrl);
    for (const lesson of lessons) {
        if (lesson.basicMath) {
          if (lesson.basicMath.instruction) texts.add(lesson.basicMath.instruction);
          if (lesson.basicMath.questions) {
            lesson.basicMath.questions.forEach(q => q.text && texts.add(q.text));
          }
        }
        if (lesson.basicVietnamese) {
          if (lesson.basicVietnamese.instruction) texts.add(lesson.basicVietnamese.instruction);
          if (lesson.basicVietnamese.questions) {
            lesson.basicVietnamese.questions.forEach(q => q.text && texts.add(q.text));
          }
        }
        if (lesson.advanced) {
          lesson.advanced.forEach(q => q.text && texts.add(q.text));
        }
        if (lesson.bossFight) {
          lesson.bossFight.forEach(q => q.text && texts.add(q.text));
        }
        if (lesson.coding) {
          if (lesson.coding.instruction) texts.add(lesson.coding.instruction);
        }
    }
  } catch (err) {
    console.error("Lỗi khi load lessons.js:", err);
  }

  // 2. Extract from src/app/*.js
  const appDir = path.join(rootDir, 'src', 'app');
  const files = fs.readdirSync(appDir).filter(f => f.endsWith('.js'));
  
  // Regex to match data-text="${String(`...`)}" or similar constructs used in previous injections
  // Since we injected things like: data-text="${String(`...`).replace...}" we might need to extract the raw text inside.
  // Actually, a simpler way is to just grep for any Vietnamese text that we know is static, OR extract all template literal strings inside data-text.
  for (const file of files) {
    const content = fs.readFileSync(path.join(appDir, file), 'utf8');
    
    // Tìm các chuỗi kiểu: data-text="${String(`chuỗi cần đọc`)...}"
    const regex = /data-text="\$\{String\(`(.*?)`\)/g;
    let match;
    while ((match = regex.exec(content)) !== null) {
      // The matched string might contain variables like ${lesson.basicMath.instruction}
      // If it contains ${}, we skip it because we already extracted from lessons.js
      if (!match[1].includes('${')) {
        texts.add(match[1]);
      }
    }
  }

  // Thêm một số text tĩnh chắc chắn có
  texts.add("Trò chơi Mê Cung - Hãy giúp Astro tìm đường đến đích!");
  texts.add("Trò chơi Ghép Thẻ Nhớ - Hãy tìm các cặp thẻ giống nhau!");
  texts.add("Trò chơi Siêu Thị - Hãy nhặt đúng số lượng trái cây vào giỏ!");
  texts.add("Thử thách Sudoku - Hãy điền các hình còn thiếu!");
  texts.add("💡 Giải các bài toán nâng cao về số 1, 2, 3 nhé!");

  return Array.from(texts);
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
    
    manifest[hash] = rawText;

    if (fs.existsSync(outputPath)) {
      const stats = fs.statSync(outputPath);
      if (stats.size > 0) {
        successCount++;
        continue;
      }
    }

    try {
      console.log(`Đang tạo TTS cho: "${cleanText}"`);
      // Rate -8% and pitch +2Hz for HoaiMy
      const cmd = `edge-tts --voice vi-VN-HoaiMyNeural --rate=-8% --pitch=+2Hz --text "${cleanText}" --write-media "${outputPath}"`;
      await execAsync(cmd);
      
      if (fs.existsSync(outputPath) && fs.statSync(outputPath).size > 0) {
        successCount++;
      } else {
        throw new Error("File created but size is 0");
      }
    } catch (err) {
      console.error(`Lỗi tạo TTS cho hash ${hash}:`, err.message);
      failCount++;
      // Clean up empty file
      if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath);
    }
  }

  fs.writeFileSync(path.join(publicTtsDir, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');
  
  console.log(`\nHoàn thành! Thành công: ${successCount}. Thất bại: ${failCount}.`);
  if (failCount > 0) {
    console.error("CẢNH BÁO: Có một số file không tạo được. Vui lòng kiểm tra lại edge-tts.");
    process.exit(1);
  }
}

generateTTS();
