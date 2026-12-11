/* ====================================
   Molop1 V2.1 - Extra Exercise (Bài tập bổ sung - Phụ huynh)
   ==================================== */
import { getLesson } from '../data/lessons.js';
import { getState, markComplete, recordMistake, showConfetti } from '../data/state.js';
import { TTS_CONSTANTS } from '../data/ttsTextRegistry.js';
import { escapeSpeechAttr } from '../utils/speechText.js';
import { createLifecycle } from '../utils/lifecycle.js';
import { playClick, playCorrect, playWrong, playVictory } from '../utils/sfx.js';
import { bindQuizKeyboard, bindCardKeyboard } from '../utils/keyboard.js';

export function renderExtraExercise(container, params) {
  const { week, day } = params;
  const lesson = getLesson(week, day);
  const state = getState();
  if (!lesson) { container.innerHTML = '<div style="padding:40px;text-align:center"><h2>Không tìm thấy bài học</h2></div>'; return; }

  let unbindKey = null;
  const { safeTimeout } = createLifecycle(() => {
    if (unbindKey) { unbindKey(); unbindKey = null; }
  });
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
        <div class="section-badge parent">👨‍👩‍👧 Phụ huynh hướng dẫn</div>
        <div class="instruction-box">
          💡 <strong>Dành cho phụ huynh:</strong> Chọn mức độ phù hợp để bé luyện thêm. Các bài tập được tạo từ nội dung đã học trong ngày.
         <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${escapeSpeechAttr(TTS_CONSTANTS.EXTRA_PARENT_NOTE)}">🔊</button></div>
        <div class="level-select-grid">
          <div class="level-card unlocked" role="button" tabindex="0" data-mode="review">
            <div class="level-emoji">📖</div>
            <div class="level-name">Ôn tập cơ bản</div>
            <div class="level-stars">⭐</div>
            <div class="level-desc">Ôn lại kiến thức Toán + Tiếng Việt</div>
          </div>
          <div class="level-card unlocked" role="button" tabindex="0" data-mode="practice">
            <div class="level-emoji">✏️</div>
            <div class="level-name">Luyện thêm</div>
            <div class="level-stars">⭐⭐</div>
            <div class="level-desc">Bài tập nâng cao hơn một chút</div>
          </div>
          <div class="level-card unlocked" role="button" tabindex="0" data-mode="challenge">
            <div class="level-emoji">🏆</div>
            <div class="level-name">Thử thách</div>
            <div class="level-stars">⭐⭐⭐</div>
            <div class="level-desc">Bài tập tổng hợp khó hơn</div>
          </div>
        </div>
      </div>`;

    container.querySelectorAll('.level-card.unlocked').forEach(card => {
      card.addEventListener('click', () => {
        playClick();
        currentMode = card.dataset.mode;
        startExercise(currentMode);
      });
    });
    bindCardKeyboard(container, '.level-card.unlocked');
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
    let currentQ = 0, correct = 0, selectedAnswer = null;

    function renderQuestion() {
      if (unbindKey) { unbindKey(); unbindKey = null; }
      const q = questions[currentQ];
      selectedAnswer = null;
      container.innerHTML = `
        <div class="header-bar">
          <button class="back-btn" id="back-to-select">←</button>
          <div class="title">📝 ${mode === 'review' ? 'Ôn tập' : mode === 'practice' ? 'Luyện thêm' : 'Thử thách'}</div>
          <div class="star-counter">⭐ ${state.stars}</div>
        </div>
        <div class="game-container">
          <div class="game-card">
            <div class="question-counter">Câu ${currentQ + 1} / ${questions.length}</div>
            <div class="progress-bar" style="margin-bottom:16px">
              <div class="progress-bar-fill" style="width:${(currentQ / questions.length) * 100}%"></div>
            </div>
            <div class="question-text">${q.text} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${escapeSpeechAttr(q.text)}">🔊</button></div>
            <div class="quiz-options">
              ${q.options.map(opt => `<button class="quiz-option" data-val="${opt}">${opt}</button>`).join('')}
            </div>
            <div style="text-align:center;margin-top:16px">
              <button class="btn btn-success btn-lg" id="confirm-btn" disabled>✅ Xác nhận</button>
            </div>
          </div>
        </div>`;

      container.querySelector('#back-to-select').addEventListener('click', () => { playClick(); showModeSelect(); });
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
          correct++;
          playCorrect();
        } else {
          playWrong();
          recordMistake({ text: q.text, answer: q.answer, options: q.options, source: `Bổ sung T${week}-N${day}`, week, day });
        }
        safeTimeout(() => { currentQ++; if (currentQ < questions.length) renderQuestion(); else showResults(); }, 1300);
      };

      optBtns.forEach(btn => btn.addEventListener('click', () => selectOpt(btn)));
      confirmBtn.addEventListener('click', submitOpt);
      unbindKey = bindQuizKeyboard(container, (_i, btn) => selectOpt(btn), submitOpt);
    }

    function showResults() {
      if (unbindKey) { unbindKey(); unbindKey = null; }
      const score = correct, total = questions.length;
      let rating; if (score >= total * 0.9) rating = 'excellent'; else if (score >= total * 0.7) rating = 'good'; else rating = 'try';
      markComplete(week, day, `extra-${mode}`, rating);
      if (rating === 'excellent') showConfetti();
      playVictory();
      container.innerHTML = `
        <div class="reward-screen" style="position:relative"><div class="reward-content">
          <div class="reward-emoji">${rating === 'excellent' ? '🏆' : rating === 'good' ? '👍' : '💪'}</div>
          <div class="reward-title">${rating === 'excellent' ? 'Xuất sắc!' : rating === 'good' ? 'Tốt lắm!' : 'Cố gắng thêm nào!'}</div>
          <div class="score-display">${score}/${total}</div>
          <div class="reward-stars">${rating === 'excellent' ? '⭐⭐⭐' : rating === 'good' ? '⭐⭐' : '⭐'}</div>
          <div class="reward-subtitle">${rating === 'excellent' ? 'Bé học rất tốt!' : rating === 'good' ? 'Bé đã làm tốt!' : 'Hãy ôn lại bài nhé!'}</div>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:8px">
            <button class="btn btn-primary" onclick="navigateTo('#daily/${week}/${day}')">🏠 Về bài học</button>
            <button class="btn btn-secondary" id="retry-btn">🔄 Thử lại</button>
          </div>
        </div></div>`;
      container.querySelector('#retry-btn').addEventListener('click', () => startExercise(mode));
    }

    renderQuestion();
  }

  showModeSelect();
}
