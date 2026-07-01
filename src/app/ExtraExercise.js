/* ====================================
   Molop1 V2.1 - Extra Exercise (Bài tập bổ sung - Phụ huynh)
   ==================================== */
import { getLesson } from '../data/lessons.js';
import { getState, markComplete, showConfetti } from '../data/state.js';
import { TTS_CONSTANTS } from '../data/ttsTextRegistry.js';
import { escapeSpeechAttr } from '../utils/speechText.js';

export function renderExtraExercise(container, params) {
  const { week, day } = params;
  const lesson = getLesson(week, day);
  const state = getState();
  if (!lesson) { container.innerHTML = '<div style="padding:40px;text-align:center"><h2>Không tìm thấy bài học</h2></div>'; return; }

  let currentMode = null; // 'review', 'practice', 'challenge'

  function showModeSelect() {
    const extra = lesson.extraExercises || {};
    container.innerHTML = `
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#daily/${week}/${day}')">←</button>
        <div class="title">📝 Bài tập Bổ sung</div>
        <div class="star-counter">⭐ ${state.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge" style="background:linear-gradient(135deg,#9B59B6,#8E44AD)">👨‍👩‍👧 Phụ huynh hướng dẫn</div>
        <div class="instruction-box">
          💡 <strong>Dành cho phụ huynh:</strong> Chọn mức độ phù hợp để bé luyện thêm. Các bài tập được tạo từ nội dung đã học trong ngày.
         <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${escapeSpeechAttr(TTS_CONSTANTS.EXTRA_PARENT_NOTE)}">🔊</button></div>
        <div class="level-select-grid">
          <div class="level-card unlocked" data-mode="review">
            <div class="level-emoji">📖</div>
            <div class="level-name">Ôn tập cơ bản</div>
            <div class="level-stars">⭐</div>
            <div class="level-desc">Ôn lại kiến thức Toán + Tiếng Việt</div>
          </div>
          <div class="level-card unlocked" data-mode="practice">
            <div class="level-emoji">✏️</div>
            <div class="level-name">Luyện thêm</div>
            <div class="level-stars">⭐⭐</div>
            <div class="level-desc">Bài tập nâng cao hơn một chút</div>
          </div>
          <div class="level-card unlocked" data-mode="challenge">
            <div class="level-emoji">🏆</div>
            <div class="level-name">Thử thách</div>
            <div class="level-stars">⭐⭐⭐</div>
            <div class="level-desc">Bài tập tổng hợp khó hơn</div>
          </div>
        </div>
      </div>`;

    container.querySelectorAll('.level-card.unlocked').forEach(card => {
      card.addEventListener('click', () => {
        currentMode = card.dataset.mode;
        startExercise(currentMode);
      });
    });
  }

  function getQuestions(mode) {
    const extra = lesson.extraExercises || {};
    if (mode === 'review') return extra.review || generateReview();
    if (mode === 'practice') return extra.practice || generatePractice();
    if (mode === 'challenge') return extra.challenge || generateChallenge();
    return generateReview();
  }

  function generateReview() {
    // Fallback: generate from existing lesson data
    const qs = [];
    if (lesson.basicMath && lesson.basicMath.questions) {
      const mq = lesson.basicMath.questions[0];
      if (mq) qs.push({ text: mq.text, answer: String(mq.answer), options: mq.options.map(String) });
    }
    if (lesson.basicVietnamese && lesson.basicVietnamese.questions) {
      const vq = lesson.basicVietnamese.questions[0];
      if (vq) qs.push({ text: vq.text, answer: vq.answer, options: vq.options });
    }
    if (qs.length < 3) {
      qs.push({ text: TTS_CONSTANTS.FALLBACK_QUESTION, answer: '2', options: ['1', '2', '3', '4'] });
    }
    return qs;
  }

  function generatePractice() {
    const qs = [];
    if (lesson.basicMath && lesson.basicMath.questions) {
      lesson.basicMath.questions.forEach(mq => {
        qs.push({ text: mq.text, answer: String(mq.answer), options: mq.options.map(String) });
      });
    }
    return qs.length >= 2 ? qs : generateReview();
  }

  function generateChallenge() {
    const qs = [];
    if (lesson.advanced) {
      lesson.advanced.forEach(aq => {
        qs.push({ text: aq.text, answer: aq.answer, options: aq.options });
      });
    }
    if (lesson.basicVietnamese && lesson.basicVietnamese.questions) {
      lesson.basicVietnamese.questions.forEach(vq => {
        qs.push({ text: vq.text, answer: vq.answer, options: vq.options });
      });
    }
    return qs.length >= 2 ? qs : generateReview();
  }

  function startExercise(mode) {
    const questions = getQuestions(mode);
    let currentQ = 0, correct