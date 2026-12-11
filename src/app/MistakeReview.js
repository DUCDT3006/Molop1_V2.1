/* ====================================
   Molop1 V3.0 - Mistake Review (#review)
   Sổ lỗi sai thông minh: Ôn lại các câu bé làm sai
   ==================================== */
import { getState, resolveMistake, showConfetti } from '../data/state.js';
import { escapeSpeechAttr } from '../utils/speechText.js';
import { createLifecycle } from '../utils/lifecycle.js';
import { playClick, playCorrect, playWrong, playVictory } from '../utils/sfx.js';
import { bindQuizKeyboard } from '../utils/keyboard.js';

export function renderMistakeReview(container) {
  let unbindKey = null;
  const { safeTimeout, isDisposed } = createLifecycle(() => {
    if (unbindKey) { unbindKey(); unbindKey = null; }
  });

  const queue = [...(getState().mistakes || [])];
  let idx = 0;
  let fixedCount = 0;

  function renderEmpty() {
    const state = getState();
    container.innerHTML = `
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#dashboard')">←</button>
        <div class="title">🔁 Sổ Lỗi Sai</div>
        <div class="star-counter">⭐ ${state.stars}</div>
      </div>
      <div class="game-container">
        <div class="game-card" style="text-align:center;padding:40px 24px">
          <div style="font-size:4rem;margin-bottom:12px">🎉</div>
          <h2 style="margin-bottom:8px">Tuyệt vời! Bé không còn câu sai nào!</h2>
          <p style="color:var(--text-muted);margin-bottom:24px">
            Khi làm bài bị nhầm, câu đó sẽ tự động lưu vào đây để bé ôn lại cho nhớ thật lâu.
          </p>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
            <button class="btn btn-primary" onclick="navigateTo('#dashboard')">🏠 Về trang chủ</button>
            <button class="btn btn-ghost" onclick="navigateTo('#endless')">♾️ Luyện tập Vô hạn</button>
          </div>
        </div>
      </div>`;
  }

  function renderQuestion() {
    if (isDisposed()) return;
    if (unbindKey) { unbindKey(); unbindKey = null; }
    if (idx >= queue.length) {
      showSummary();
      return;
    }

    const state = getState();
    const q = queue[idx];
    let selectedAnswer = null;

    container.innerHTML = `
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#dashboard')">←</button>
        <div class="title">🔁 Ôn lỗi sai (${idx + 1}/${queue.length})</div>
        <div class="star-counter">⭐ ${state.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge advanced">🔁 Sửa lỗi cũ (+1 ⭐ mỗi câu đúng)</div>
        <div class="game-card">
          <div class="question-counter">Câu ${idx + 1} / ${queue.length} ${q.source ? `• ${q.source}` : ''}</div>
          <div class="progress-bar" style="margin-bottom:18px">
            <div class="progress-bar-fill" style="width:${(idx / queue.length) * 100}%"></div>
          </div>
          <div class="question-text">${q.text} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${escapeSpeechAttr(q.text)}">🔊</button></div>
          <div class="quiz-options">
            ${q.options.map(opt => `<button class="quiz-option" data-val="${escapeSpeechAttr(String(opt))}">${opt}</button>`).join('')}
          </div>
          <div style="text-align:center;margin-top:16px">
            <button class="btn btn-success btn-lg" id="confirm-btn" disabled>✅ Xác nhận đáp án</button>
          </div>
          <div id="explanation" style="display:none" class="explanation-box"></div>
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
        fixedCount++;
        resolveMistake(q.text);
        playCorrect();
      } else {
        playWrong();
      }

      const expEl = container.querySelector('#explanation');
      if (expEl && (q.explanation || !isCorrect)) {
        expEl.style.display = 'block';
        expEl.innerHTML = `<div class="explanation-icon">${isCorrect ? '✅' : '📖'}</div><div>${q.explanation || `Đáp án đúng là: ${q.answer}`}</div>`;
      }

      safeTimeout(() => {
        idx++;
        renderQuestion();
      }, 1400);
    };

    optBtns.forEach(btn => btn.addEventListener('click', () => selectOpt(btn)));
    confirmBtn.addEventListener('click', submitOpt);
    unbindKey = bindQuizKeyboard(container, (_i, btn) => selectOpt(btn), submitOpt);
  }

  function showSummary() {
    if (unbindKey) { unbindKey(); unbindKey = null; }
    if (fixedCount > 0) {
      showConfetti();
      playVictory();
    }
    const remaining = getState().mistakes.length;
    container.innerHTML = `
      <div class="reward-screen" style="position:relative">
        <div class="reward-content">
          <div class="reward-emoji">${fixedCount === queue.length ? '🌟' : '👍'}</div>
          <div class="reward-title">Đã sửa ${fixedCount}/${queue.length} câu!</div>
          <div class="reward-stars">+${fixedCount} ⭐</div>
          <div class="reward-subtitle">${remaining === 0 ? 'Sổ lỗi sai đã sạch bong!' : `Còn ${remaining} câu nữa để lần sau bé chinh phục tiếp nhé!`}</div>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
            <button class="btn btn-primary" onclick="navigateTo('#dashboard')">🏠 Về trang chủ</button>
            ${remaining > 0 ? `<button class="btn btn-secondary" onclick="navigateTo('#review')">🔄 Ôn tiếp</button>` : ''}
          </div>
        </div>
      </div>`;
  }

  if (queue.length === 0) renderEmpty();
  else renderQuestion();
}
