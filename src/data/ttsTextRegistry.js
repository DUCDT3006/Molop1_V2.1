// TTS Constants for Hardcoded UI text
export const TTS_CONSTANTS = {
  MEMORY_INSTRUCTION: "Lật 2 thẻ mỗi lượt. Tìm các cặp thẻ có liên quan với nhau!",
  SUDOKU_LEVEL_SELECT: "Chọn trình độ bạn muốn chơi!",
  SUDOKU_INSTRUCTION_3x3: "Điền emoji sao cho mỗi hàng và mỗi cột đều có đủ 3 loại emoji khác nhau!",
  SUDOKU_INSTRUCTION_4x4: "Điền emoji sao cho mỗi hàng và mỗi cột đều có đủ 4 loại emoji khác nhau!",
  SUDOKU_INSTRUCTION_6x6: "Điền hình sao cho mỗi hàng và mỗi cột đều có đủ sáu loại hình khác nhau!",
  EXTRA_PARENT_NOTE: "Dành cho phụ huynh: Chọn mức độ phù hợp để bé luyện thêm. Các bài tập được tạo từ nội dung đã học trong ngày.",
  FALLBACK_QUESTION: "1 + 1 = ?",
  SUDOKU_CHOOSE_SIZE: "Chọn kích thước lưới để bắt đầu!",
  SUDOKU_CHOOSE_MODE: "Bạn muốn chơi với số hay hình?",
};

// Function to collect all TTS texts from the lessons array and static constants
export function collectTtsTexts(lessons) {
  const texts = new Set();

  // 1. Add static UI constants
  Object.values(TTS_CONSTANTS).forEach(text => texts.add(text));

  // 2. Add texts from lessons
  if (Array.isArray(lessons)) {
    for (const lesson of lessons) {
      if (lesson.theme) texts.add(lesson.theme);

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

      if (lesson.coding) {
        if (lesson.coding.instruction) texts.add(lesson.coding.instruction);
      }

      if (lesson.supermarket) {
        if (lesson.supermarket.instruction) texts.add(lesson.supermarket.instruction);
      }

      if (lesson.patterns && Array.isArray(lesson.patterns)) {
        lesson.patterns.forEach(p => p.text && texts.add(p.text));
      }

      if (lesson.mathPuzzles && Array.isArray(lesson.mathPuzzles)) {
        lesson.mathPuzzles.forEach(p => p.text && texts.add(p.text));
      }

      if (lesson.advanced && Array.isArray(lesson.advanced)) {
        lesson.advanced.forEach(q => q.text && texts.add(q.text));
      }

      if (lesson.bossFight && Array.isArray(lesson.bossFight)) {
        lesson.bossFight.forEach(q => q.text && texts.add(q.text));
      }

      if (lesson.extraExercises) {
        if (lesson.extraExercises.review && Array.isArray(lesson.extraExercises.review)) {
          lesson.extraExercises.review.forEach(q => q.text && texts.add(q.text));
        }
        if (lesson.extraExercises.practice && Array.isArray(lesson.extraExercises.practice)) {
          lesson.extraExercises.practice.forEach(q => q.text && texts.add(q.text));
        }
        if (lesson.extraExercises.challenge && Array.isArray(lesson.extraExercises.challenge)) {
          lesson.extraExercises.challenge.forEach(q => q.text && texts.add(q.text));
        }
      }
    }
  }

  // Filter out any empty, undefined or whitespace-only texts
  return Array.from(texts).filter(t => t && typeof t === 'string' && t.trim().length > 0);
}

// Collect texts backed by static MP3s (Week 1 + UI constants)
export function collectStaticTtsTexts(lessons) {
  const week1 = Array.isArray(lessons) ? lessons.filter(l => l.week === 1) : [];
  return collectTtsTexts(week1);
}
