/* ====================================
   Molop1 V3.0 - Endless Practice Mode (#endless)
   Luyện tập vô hạn sau khi hoàn thành các tuần hoặc muốn ôn thêm
   ==================================== */
import { lessons } from '../data/lessons.js';
import { getState, addStars, recordEndlessResult, recordMistake, touchStreak, saveState, showConfetti } from '../data/state.js';
import { escapeSpeechAttr } from '../utils/speechText.js';
import { createLifecycle } from '../utils/lifecycle.js';
import { playClick, playCorrect, playWrong, playVictory } from '../utils/sfx.js';
import { bindQuizKeyboard, bindCardKeyboard } from '../utils/keyboard.js';

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function buildNumericOptions(correct, minVal = 0, maxVal = 20) {
  const opts = new Set([String(correct)]);
  let guard = 0;
  while (opts.size < 4 && guard < 40) {
    guard++;
    const delta = randInt(-3, 3);
    const cand = correct + delta;
    if (cand >= minVal && cand <= maxVal && cand !== correct) {
      opts.add(String(cand));
    }
  }
  return shuffle([...opts]);
}

function generateMathRound(count = 8) {
  const qs = [];
  for (let i = 0; i < count; i++) {
    const kind = i % 5;
    if (kind === 0) {
      const a = randInt(2, 12);
      const b = randInt(1, 20 - a);
      const ans = a + b;
      qs.push({
        text: `${a} + ${b} = ?`,
        answer: String(ans),
        options: buildNumericOptions(ans, 0, 20),
        explanation: `${a} + ${b} = ${ans}`
      });
    } else if (kind === 1) {
      const a = randInt(5, 18);
      const b = randInt(1, a - 1);
      const ans = a - b;
      qs.push({
        text: `${a} - ${b} = ?`,
        answer: String(ans),
        options: buildNumericOptions(ans, 0, 20),
        explanation: `${a} - ${b} = ${ans}`
      });
    } else if (kind === 2) {
      const sum = randInt(6, 16);
      const a = randInt(1, sum - 1);
      const ans = sum - a;
      qs.push({
        text: `? + ${a} = ${sum}. Tìm số ?`,
        answer: String(ans),
        options: buildNumericOptions(ans, 0, 18),
        explanation: `${ans} + ${a} = ${sum}`
      });
    } else if (kind === 3) {
      const ans = randInt(3, 14);
      const b = randInt(1, 5);
      const start = ans + b;
      qs.push({
        text: `${start} - ? = ${ans}. Tìm số ?`,
        answer: String(b),
        options: buildNumericOptions(b, 0, 15),
        explanation: `${start} - ${b} = ${ans}`
      });
    } else {
      const a = randInt(2, 9);
      const b = randInt(1, 9);
      const left = a + b;
      const c = Math.max(1, left + randInt(-2, 2));
      const ans = left > c ? '>' : left < c ? '<' : '=';
      qs.push({
        text: `Điền dấu thích hợp: ${a} + ${b} ? ${c}`,
        answer: ans,
        options: ['>', '<', '='],
        explanation: `${a} + ${b} = ${left}, so với ${c} điền dấu ${ans}`
      });
    }
  }
  return qs;
}

function generateLogicRound(count = 6) {
  const qs = [];
  const emojiSets = [
    ['🍎', '🍋', '🍇'],
    ['🚀', '🪐', '⭐'],
    ['🐶', '🐱', '🐰'],
    ['🔺', '🟦', '⭕']
  ];
  const poolPuzzles = lessons.flatMap(l => l.mathPuzzles || []);

  for (let i = 0; i < count; i++) {
    if (i % 2 === 0) {
      const seqKind = randInt(0, 2);
      if (seqKind === 0) {
        const step = randInt(1, 3);
        const start = randInt(0, 6);
        const seq = [start, start + step, start + 2 * step, start + 3 * step];
        const ans = start + 4 * step;
        qs.push({
          text: `Tìm số tiếp theo: ${seq.join(', ')}, ?`,
          answer: String(ans),
          options: buildNumericOptions(ans, 0, 25),
          explanation: `Mỗi số tăng thêm ${step}`
        });
      } else if (seqKind === 1) {
        const step = randInt(1, 2);
        const start = randInt(8, 14);
        const seq = [start, start - step, start - 2 * step];
        const ans = start - 3 * step;
        qs.push({
          text: `Đếm lùi: ${seq.join(', ')}, ?`,
          answer: String(ans),
          options: buildNumericOptions(ans, 0, 20),
          explanation: `Mỗi bước giảm ${step}`
        });
      } else {
        const [e1, e2, e3] = emojiSets[randInt(0, emojiSets.length - 1)];
        const pat = randInt(0, 1) === 0 ? [e1, e2, e1, e2, e1] : [e1, e1, e2, e1, e1];
        const ans = pat[pat.length - 1] === e1 && pat[1] === e2 ? e2 : (pat[1] === e1 ? e2 : e1);
        const fullAns = pat[0] === e1 && pat[1] === e2 ? e2 : e2;
        qs.push({
          text: `Hình nào tiếp theo: ${pat.join(' ')} ❓`,
          answer: fullAns,
          options: shuffle([e1, e2, e3]),
          explanation: `Quy luật lặp lại với ${e1} và ${e2}`
        });
      }
    } else if (poolPuzzles.length > 0) {
      const pick = poolPuzzles[randInt(0, poolPuzzles.length - 1)];
      qs.push({
        text: pick.text,
        answer: String(pick.answer),
        options: pick.options.map(String),
        explanation: pick.explanation || ''
      });
    }
  }
  return qs;
}

function generateMixedRound(count = 10) {
  const pool = [];
  for (const l of lessons) {
    (l.basicMath?.questions || []).forEach(q => pool.push({ text: q.text, answer: String(q.answer), options: q.options.map(String), explanation: '' }));
    (l.basicVietnamese?.questions || []).forEach(q => pool.push({ text: q.text, answer: String(q.answer), options: q.options.map(String), explanation: '' }));
    (l.mathPuzzles || []).forEach(q => pool.push({ text: q.text, answer: String(q.answer), options: q.options.map(String), explanation: q.explanation || '' }));
    (l.advanced || []).forEach(q => pool.push({ text: q.text, answer: String(q.answer), options: q.options.map(String), explanation: '' }));
    (l.bossFight || []).forEach(q => pool.push({ text: q.text, answer: String(q.answer), options: q.options.map(String), explanation: '' }));
  }
  return shuffle(pool).slice(0, count);
}

function generateProceduralSudoku4x4() {
  const base = [
    [0, 1, 2, 3],
    [2, 3, 0, 1],
    [1, 0, 3, 2],
    [3, 2, 1, 0]
  ];
  let grid = base.map(r => [...r]);

  // Permute rows within bands
  if (Math.random() < 0.5) [grid[0], grid[1]] = [grid[1], grid[0]];
  if (Math.random() < 0.5) [grid[2], grid[3]] = [grid[3], grid[2]];
  if (Math.random() < 0.5) grid = [grid[2], grid[3], grid[0], grid[1]];

  // Permute cols within bands
  const swapCols = (c1, c2) => grid.forEach(r => { [r[c1], r[c2]] = [r[c2], r[c1]]; });
  if (Math.random() < 0.5) swapCols(0, 1);
  if (Math.random() < 0.5) swapCols(2, 3);
  if (Math.random() < 0.5) { swapCols(0, 2); swapCols(1, 3); }

  // Permute symbol mapping
  const perm = shuffle([0, 1, 2, 3]);
  const solution = grid.map(row => row.map(v => perm[v]));

  // Blank out 8 cells randomly (2 per row)
  const initial = solution.map(row => {
    const copy = [...row];
    const blanks = shuffle([0, 1, 2, 3]).slice(0, 2);
    blanks.forEach(c => { copy[c] = -1; });
    return copy;
  });

  return { initial, solution };
}

export function renderEndlessPractice(container) {
  let unbindKey = null;
  const { safeTimeout, isDisposed } = createLifecycle(() => {
    if (unbindKey) { unbindKey(); unbindKey = null; }
  });

  function showMenu() {
    if (unbindKey) { unbindKey(); unbindKey = null; }
    const state = getState();
    container.innerHTML = `
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#dashboard')">←</button>
        <div class="title">♾️ Luyện tập Vô hạn</div>
        <div class="star-counter">⭐ ${state.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge practice">♾️ Chế độ Không giới hạn</div>
        <div class="instruction-box">
          Đề bài được tạo mới ngẫu nhiên mỗi lượt chơi! Hoàn thành để tích thêm sao và rèn phản xạ thật nhanh nhé!
          <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="Đề bài được tạo mới ngẫu nhiên mỗi lượt chơi! Hoàn thành để tích thêm sao nhé!">🔊</button>
        </div>

        <div class="endless-stats">
          <div class="memory-stat">
            <div class="stat-val">${state.endlessPlayed || 0}</div>
            <div class="stat-label">Lượt đã luyện</div>
          </div>
          <div class="memory-stat">
            <div class="stat-val">${state.endlessBest || 0}</div>
            <div class="stat-label">Điểm cao nhất</div>
          </div>
        </div>

        <div class="level-select-grid">
          <div class="level-card unlocked" role="button" tabindex="0" data-endless-mode="math">
            <div class="level-emoji">🔢</div>
            <div class="level-name">Toán Siêu Tốc</div>
            <div class="level-desc">8 câu cộng trừ, tìm x, so sánh (PV 0–20)</div>
          </div>
          <div class="level-card unlocked" role="button" tabindex="0" data-endless-mode="sudoku">
            <div class="level-emoji">🧩</div>
            <div class="level-name">Sudoku Vô Hạn</div>
            <div class="level-desc">Bảng 4×4 ngẫu nhiên mới mỗi ván + Gợi ý</div>
          </div>
          <div class="level-card unlocked" role="button" tabindex="0" data-endless-mode="logic">
            <div class="level-emoji">🔎</div>
            <div class="level-name">Quy luật & Tư duy</div>
            <div class="level-desc">6 câu dãy số, hình ảnh & toán đố TIMO</div>
          </div>
          <div class="level-card unlocked" role="button" tabindex="0" data-endless-mode="mixed">
            <div class="level-emoji">🎲</div>
            <div class="level-name">Tổng hợp 4 Tuần</div>
            <div class="level-desc">10 câu chọn ngẫu nhiên Toán, TV & HSG</div>
          </div>
        </div>
      </div>`;

    container.querySelectorAll('[data-endless-mode]').forEach(card => {
      card.addEventListener('click', () => {
        playClick();
        const mode = card.dataset.endlessMode;
        if (mode === 'math') runQuiz('🔢 Toán Siêu Tốc', generateMathRound(8));
        else if (mode === 'logic') runQuiz('🔎 Quy luật & Tư duy', generateLogicRound(6));
        else if (mode === 'mixed') runQuiz('🎲 Tổng hợp 4 Tuần', generateMixedRound(10));
        else if (mode === 'sudoku') runEndlessSudoku();
      });
    });
    bindCardKeyboard(container, '.level-card.unlocked');
  }

  function runQuiz(title, questions) {
    let currentQ = 0;
    let correctCount = 0;
    let selectedAnswer = null;

    function renderQ() {
      if (isDisposed()) return;
      if (unbindKey) { unbindKey(); unbindKey = null; }
      const state = getState();
      const q = questions[currentQ];
      selectedAnswer = null;

      container.innerHTML = `
        <div class="header-bar">
          <button class="back-btn" id="back-endless-menu">←</button>
          <div class="title">${title}</div>
          <div class="star-counter">⭐ ${state.stars}</div>
        </div>
        <div class="game-container">
          <div class="game-card">
            <div class="question-counter">Câu ${currentQ + 1} / ${questions.length}</div>
            <div class="progress-bar" style="margin-bottom:18px">
              <div class="progress-bar-fill" style="width:${(currentQ / questions.length) * 100}%"></div>
            </div>
            <div class="question-text">${q.text} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${escapeSpeechAttr(q.text)}">🔊</button></div>
            <div class="quiz-options">
              ${q.options.map(opt => `<button class="quiz-option" data-val="${escapeSpeechAttr(String(opt))}">${opt}</button>`).join('')}
            </div>
            <div style="text-align:center;margin-top:16px">
              <button class="btn btn-success btn-lg" id="confirm-btn" disabled>✅ Xác nhận</button>
            </div>
            <div id="explanation" style="display:none" class="explanation-box"></div>
          </div>
        </div>`;

      container.querySelector('#back-endless-menu').addEventListener('click', () => { playClick(); showMenu(); });

      const optBtns = container.querySelectorAll('.quiz-option');
      const confirmBtn = container.querySelector('#confirm-btn');

      const selectOption = (btn) => {
        playClick();
        optBtns.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedAnswer = btn.dataset.val;
        confirmBtn.disabled = false;
      };

      const submitAnswer = () => {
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
          recordMistake({ text: q.text, answer: q.answer, options: q.options, explanation: q.explanation || '', source: title, week: 0, day: 0 });
        }

        if (q.explanation) {
          const expEl = container.querySelector('#explanation');
          if (expEl) {
            expEl.style.display = 'block';
            expEl.innerHTML = `<div class="explanation-icon">${isCorrect ? '✅' : '📖'}</div><div>${q.explanation}</div>`;
          }
        }

        safeTimeout(() => {
          currentQ++;
          if (currentQ < questions.length) renderQ();
          else showQuizResults(title, correctCount, questions);
        }, q.explanation ? 1500 : 1100);
      };

      optBtns.forEach(btn => btn.addEventListener('click', () => selectOption(btn)));
      confirmBtn.addEventListener('click', submitAnswer);
      unbindKey = bindQuizKeyboard(container, (_idx, btn) => selectOption(btn), submitAnswer);
    }

    renderQ();
  }

  function showQuizResults(title, score, questions) {
    if (unbindKey) { unbindKey(); unbindKey = null; }
    const total = questions.length;
    const { reward } = recordEndlessResult(score, total);
    const pct = Math.round((score / total) * 100);
    if (pct >= 80) showConfetti();
    playVictory();

    container.innerHTML = `
      <div class="reward-screen" style="position:relative">
        <div class="reward-content">
          <div class="reward-emoji">${pct >= 80 ? '🏆' : pct >= 50 ? '🌟' : '💪'}</div>
          <div class="reward-title">Hoàn thành ${title}!</div>
          <div class="score-display">${score}/${total}</div>
          <div class="reward-stars">+${reward} ⭐</div>
          <div class="reward-subtitle">Đúng ${pct}% — Trí tuệ ngày càng sắc bén!</div>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
            <button class="btn btn-primary" id="endless-again">🔄 Chơi lượt mới</button>
            <button class="btn btn-ghost" onclick="navigateTo('#dashboard')">🏠 Về trang chủ</button>
          </div>
        </div>
      </div>`;

    container.querySelector('#endless-again').addEventListener('click', () => { playClick(); showMenu(); });
  }

  function runEndlessSudoku() {
    const { initial, solution } = generateProceduralSudoku4x4();
    const useShapes = Math.random() < 0.5;
    const symbols = useShapes ? ['🍎', '🍉', '🍋', '🍇'] : ['1', '2', '3', '4'];
    let grid = initial.map(r => [...r]);
    let selectedCell = null;

    function renderGrid() {
      const state = getState();
      container.innerHTML = `
        <div class="header-bar">
          <button class="back-btn" id="back-endless-menu">←</button>
          <div class="title">🧩 Sudoku Vô Hạn (${useShapes ? 'Hình' : 'Số'})</div>
          <div class="star-counter">⭐ ${state.stars}</div>
        </div>
        <div class="game-container">
          <div class="instruction-box">
            Mỗi hàng, mỗi cột và mỗi ô vuông 2×2 đều có đủ 4 ${useShapes ? 'hình' : 'số'} khác nhau!
            <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="Điền sao cho mỗi hàng và mỗi cột đều có đủ 4 loại khác nhau!">🔊</button>
          </div>
          <div style="text-align:center">
            <div class="sudoku-grid sudoku-4x4">
              ${grid.map((row, r) => row.map((val, c) => {
                const isInitial = initial[r][c] !== -1;
                const isSelected = selectedCell && selectedCell[0] === r && selectedCell[1] === c;
                let cls = 'sudoku-cell';
                if (isInitial) cls += ' filled';
                else if (val === -1) cls += ' empty';
                if (isSelected) cls += ' selected';
                if (c === 1) cls += ' border-right-thick';
                if (r === 1) cls += ' border-bottom-thick';
                return `<div class="${cls}" data-r="${r}" data-c="${c}">${val === -1 ? '' : symbols[val]}</div>`;
              }).join('')).join('')}
            </div>
          </div>
          <div style="text-align:center;margin:16px 0">
            <div class="symbol-picker">
              ${symbols.map((sym, i) => `<button class="symbol-btn" data-idx="${i}">${sym}</button>`).join('')}
              <button class="symbol-btn" data-idx="-1">❌</button>
            </div>
          </div>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:16px">
            <button class="btn btn-success" id="check-btn">✅ Kiểm tra</button>
            <button class="btn btn-ghost" id="hint-cell-btn">💡 Gợi ý 1 ô</button>
            <button class="btn btn-ghost" id="new-board-btn">🎲 Bảng mới</button>
          </div>
          <div id="result-msg" style="text-align:center;margin-top:14px;font-weight:700;min-height:24px"></div>
        </div>`;

      container.querySelector('#back-endless-menu').addEventListener('click', () => { playClick(); showMenu(); });
      container.querySelector('#new-board-btn').addEventListener('click', () => { playClick(); runEndlessSudoku(); });

      container.querySelectorAll('.sudoku-cell:not(.filled)').forEach(cell => {
        cell.addEventListener('click', () => {
          playClick();
          selectedCell = [parseInt(cell.dataset.r, 10), parseInt(cell.dataset.c, 10)];
          renderGrid();
        });
      });

      container.querySelectorAll('.symbol-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (!selectedCell) return;
          playClick();
          const [r, c] = selectedCell;
          grid[r][c] = parseInt(btn.dataset.idx, 10);
          renderGrid();
        });
      });

      container.querySelector('#hint-cell-btn').addEventListener('click', () => {
        const candidates = [];
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 4; c++) {
            if (initial[r][c] === -1 && grid[r][c] !== solution[r][c]) {
              candidates.push([r, c]);
            }
          }
        }
        if (candidates.length === 0) return;
        const [hr, hc] = candidates[0];
        grid[hr][hc] = solution[hr][hc];
        selectedCell = [hr, hc];
        playClick();
        renderGrid();
        const msgEl = container.querySelector('#result-msg');
        if (msgEl) { msgEl.textContent = '💡 Đã gợi ý 1 ô giúp bé!'; msgEl.style.color = 'var(--warning)'; }
      });

      container.querySelector('#check-btn').addEventListener('click', () => {
        let allFilled = true;
        let allCorrect = true;
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 4; c++) {
            if (grid[r][c] === -1) allFilled = false;
            else if (grid[r][c] !== solution[r][c]) allCorrect = false;
          }
        }
        const msgEl = container.querySelector('#result-msg');
        if (!allFilled) {
          playWrong();
          if (msgEl) { msgEl.textContent = 'Vẫn còn ô trống! 📝'; msgEl.style.color = 'var(--warning)'; }
          return;
        }
        if (!allCorrect) {
          playWrong();
          if (msgEl) { msgEl.textContent = 'Có ô chưa khớp, bé thử kiểm tra lại hàng và cột nhé! 🔧'; msgEl.style.color = 'var(--danger)'; }
          return;
        }
        const s = addStars(2);
        touchStreak(s);
        saveState(s);
        showConfetti();
        playVictory();
        safeTimeout(() => {
          container.innerHTML = `
            <div class="reward-screen" style="position:relative">
              <div class="reward-content">
                <div class="reward-emoji">🧩</div>
                <div class="reward-title">Giải Sudoku Vô Hạn thành công!</div>
                <div class="reward-stars">+2 ⭐</div>
                <div class="reward-subtitle">Siêu logic! Làm thêm ván mới nhé?</div>
                <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
                  <button class="btn btn-primary" id="again-sudoku">🎲 Ván mới</button>
                  <button class="btn btn-ghost" id="back-menu-btn">📋 Chọn chế độ</button>
                </div>
              </div>
            </div>`;
          container.querySelector('#again-sudoku').addEventListener('click', () => { playClick(); runEndlessSudoku(); });
          container.querySelector('#back-menu-btn').addEventListener('click', () => { playClick(); showMenu(); });
        }, 400);
      });
    }

    renderGrid();
  }

  showMenu();
}
