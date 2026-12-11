/* ====================================
   Molop1 V2.1 - Basic Vietnamese (with confirm button)
   ==================================== */
import { getLesson } from '../data/lessons.js';
import { getState, markComplete, recordMistake, showConfetti } from '../data/state.js';
import { escapeSpeechAttr } from '../utils/speechText.js';
import { createLifecycle } from '../utils/lifecycle.js';
import { playClick, playCorrect, playWrong, playVictory } from '../utils/sfx.js';
import { bindQuizKeyboard } from '../utils/keyboard.js';

export function renderBasicVietnamese(container, params) {
  const { week, day } = params;
  const lesson = getLesson(week, day);
  const state = getState();
  if (!lesson) { container.innerHTML = '<div style="padding:40px;text-align:center"><h2>Không tìm thấy bài học</h2></div>'; return; }

  let unbindKey = null;
  const { safeTimeout } = createLifecycle(() => {
    if (unbindKey) { unbindKey(); unbindKey = null; }
  });
  const bv = lesson.basicVietnamese;
  let currentQ = 0, correctCount = 0, selectedAnswer = null;

  function renderReading() {
    container.innerHTML = `
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#daily/${week}/${day}')">←</button>
        <div class="title">📖 ${bv.title}</div>
        <div class="star-counter">⭐ ${state.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge basic">📚 Cơ bản - Tiếng Việt</div>
        <div class="instruction-box">${bv.instruction} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${escapeSpeechAttr(bv.instruction)}">🔊</button></div>
        <div class="reading-card">
          <div class="passage-title">📄 ${bv.passage.title}</div>
          <div class="passage-text">${bv.passage.text}</div>
          <div class="reading-meta">
            <span>📝 ${bv.passage.wordCount} từ</span>
            <span>⏱️ Đọc chậm, rõ ràng nhé!</span>
          </div>
        </div>
        <div style="text-align:center;margin-top:20px">
          <button class="btn btn-primary btn-lg" id="done-reading">✅ Đã đọc xong - Trả lời câu hỏi</button>
        </div>
      </div>`;
    container.querySelector('#done-reading').addEventListener('click', () => { playClick(); renderQuiz(); });
  }

  function renderQuiz() {
    if (unbindKey) { unbindKey(); unbindKey = null; }
    const q = bv.questions[currentQ];
    selectedAnswer = null;
    container.innerHTML = `
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#daily/${week}/${day}')">←</button>
        <div class="title">📖 ${bv.title} - Câu hỏi</div>
        <div class="star-counter">⭐ ${state.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge basic">📚 Cơ bản - Tiếng Việt</div>
        <div class="game-card">
          <div class="question-counter">Câu ${currentQ + 1} / ${bv.questions.length}</div>
          <div class="progress-bar" style="margin-bottom:20px">
            <div class="progress-bar-fill" style="width:${(currentQ / bv.questions.length) * 100}%"></div>
          </div>
          <div class="question-text">${q.text} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${escapeSpeechAttr(q.text)}">🔊</button></div>
          <div class="quiz-options">
            ${q.options.map((opt, i) => `<button class="quiz-option" data-val="${opt}">${opt}</button>`).join('')}
          </div>
          <div style="text-align:center;margin-top:16px">
            <button class="btn btn-success btn-lg" id="confirm-btn" disabled>✅ Xác nhận đáp án</button>
          </div>
        </div>
      </div>`;

    const optBtns = container.querySelectorAll('.quiz-option');
    const confirmBtn = container.querySelector('#confirm-btn');

    const selectOpt = (btn) => {
      playClick();
      optBtns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      selectedAnswer = btn.dataset.val;
      confirmBtn.disabled = false;
    };

    const submitOpt = () => {
      if (selectedAnswer === null) return;
      const isCorrect = String(selectedAnswer) === String(q.answer);
      optBtns.forEach(b => {
        b.disabled = true;
        if (String(b.dataset.val) === String(q.answer)) b.classList.add('correct');
        if (b.classList.contains('selected') && !isCorrect) b.classList.add('incorrect');
      });
      confirmBtn.disabled = true;
      if (isCorrect) {
        correctCount++;
        playCorrect();
      } else {
        playWrong();
        recordMistake({ text: q.text, answer: q.answer, options: q.options, source: `Tiếng Việt T${week}-N${day}`, week, day });
      }
      safeTimeout(() => { currentQ++; if (currentQ < bv.questions.length) renderQuiz(); else showResults(); }, 1200);
    };

    optBtns.forEach(btn => btn.addEventListener('click', () => selectOpt(btn)));
    confirmBtn.addEventListener('click', submitOpt);
    unbindKey = bindQuizKeyboard(container, (_i, btn) => selectOpt(btn), submitOpt);
  }

  function showResults() {
    if (unbindKey) { unbindKey(); unbindKey = null; }
    const pct = Math.round((correctCount / bv.questions.length) * 100);
    let rating, emoji, title, stars;
    if (pct >= 80) { rating='excellent'; emoji='🌟'; title='Hoàn thành tốt!'; stars='⭐⭐⭐'; }
    else if (pct >= 50) { rating='good'; emoji='👍'; title='Hoàn thành!'; stars='⭐⭐'; }
    else { rating='try'; emoji='💪'; title='Cần cố gắng thêm!'; stars='⭐'; }
    markComplete(week, day, 'basic-viet', rating);
    if (rating === 'excellent') showConfetti();
    playVictory();
    container.innerHTML = `
      <div class="reward-screen" style="position:relative"><div class="reward-content">
        <div class="reward-emoji">${emoji}</div><div class="reward-title">${title}</div>
        <div class="score-display">${correctCount}/${bv.questions.length}</div>
        <div class="reward-stars">${stars}</div>
        <div class="reward-subtitle">Đúng ${pct}% câu hỏi đọc hiểu</div>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <button class="btn btn-primary" onclick="navigateTo('#daily/${week}/${day}')">📋 Quay lại</button>
          ${pct < 100 ? `<button class="btn btn-secondary" onclick="navigateTo('#basic-viet/${week}/${day}')">🔄 Làm lại</button>` : ''}
        </div>
      </div></div>`;
  }
  renderReading();
}
