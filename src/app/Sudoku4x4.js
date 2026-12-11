/* ====================================
   Molop1 V2.1 - Sudoku Game (3x3 → 4x4 → 6x6 with Number/Shape modes)
   ==================================== */
import { getLesson } from '../data/lessons.js';
import { getState, markComplete, showConfetti } from '../data/state.js';
import { TTS_CONSTANTS } from '../data/ttsTextRegistry.js';
import { escapeSpeechAttr } from '../utils/speechText.js';
import { createLifecycle } from '../utils/lifecycle.js';
import { playClick, playWrong, playVictory } from '../utils/sfx.js';
import { bindCardKeyboard } from '../utils/keyboard.js';

export function renderSudoku(container, params) {
  const { week, day } = params;
  const lesson = getLesson(week, day);
  const state = getState();
  if (!lesson) { container.innerHTML = '<div style="padding:40px;text-align:center"><h2>Không tìm thấy bài học</h2></div>'; return; }

  const { safeTimeout } = createLifecycle();
  let selectedSize = null;
  let selectedMode = null;

  function showSizeSelect() {
    const sizes = [
      { id: '3x3', size: 3, name: 'Lưới 3×3', emoji: '🌱', desc: '3 ký hiệu, lưới nhỏ', unlocked: true },
      { id: '4x4', size: 4, name: 'Lưới 4×4', emoji: '🌿', desc: '4 ký hiệu, lưới vừa', unlocked: true },
      { id: '6x6', size: 6, name: 'Lưới 6×6', emoji: '🌳', desc: '6 ký hiệu, lưới lớn', unlocked: true },
    ];

    container.innerHTML = `
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#daily/${week}/${day}')">←</button>
        <div class="title">🧩 Sudoku Hoa Quả</div>
        <div class="star-counter">⭐ ${state.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge practice">🎮 Thực hành - Sudoku</div>
        <div class="instruction-box">${TTS_CONSTANTS.SUDOKU_CHOOSE_SIZE} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${escapeSpeechAttr(TTS_CONSTANTS.SUDOKU_CHOOSE_SIZE)}">🔊</button></div>
        <div class="level-select-grid">
          ${sizes.map(sz => `
            <div class="level-card ${sz.unlocked ? 'unlocked' : 'locked'}" ${sz.unlocked ? 'role="button" tabindex="0"' : 'aria-disabled="true"'} data-size="${sz.id}">
              <div class="level-emoji">${sz.unlocked ? sz.emoji : '🔒'}</div>
              <div class="level-name">${sz.name}</div>
              <div class="level-desc">${sz.unlocked ? sz.desc : 'Chưa mở khóa!'}</div>
            </div>
          `).join('')}
        </div>
      </div>`;

    container.querySelectorAll('.level-card.unlocked').forEach(card => {
      card.addEventListener('click', () => {
        playClick();
        selectedSize = card.dataset.size;
        showModeSelect();
      });
    });
    bindCardKeyboard(container, '.level-card.unlocked');
  }

  function showModeSelect() {
    const modes = [
      { id: 'number', name: 'Chơi với Số', emoji: '🔢', desc: 'Dùng các con số' },
      { id: 'shape', name: 'Chơi với Hình', emoji: '🍎', desc: 'Dùng các emoji hoa quả' },
    ];

    container.innerHTML = `
      <div class="header-bar">
        <button class="back-btn" id="back-to-size">←</button>
        <div class="title">🧩 Sudoku - ${selectedSize.toUpperCase()}</div>
        <div class="star-counter">⭐ ${state.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge practice">🎮 Chọn Kiểu Chơi</div>
        <div class="instruction-box">${TTS_CONSTANTS.SUDOKU_CHOOSE_MODE} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${escapeSpeechAttr(TTS_CONSTANTS.SUDOKU_CHOOSE_MODE)}">🔊</button></div>
        <div class="level-select-grid">
          ${modes.map(mode => `
            <div class="level-card unlocked" role="button" tabindex="0" data-mode="${mode.id}">
              <div class="level-emoji">${mode.emoji}</div>
              <div class="level-name">${mode.name}</div>
              <div class="level-desc">${mode.desc}</div>
            </div>
          `).join('')}
        </div>
      </div>`;

    container.querySelector('#back-to-size').addEventListener('click', showSizeSelect);

    container.querySelectorAll('.level-card[data-mode]').forEach(card => {
      card.addEventListener('click', () => {
        playClick();
        selectedMode = card.dataset.mode;
        startGame();
      });
    });
    bindCardKeyboard(container, '.level-card.unlocked');
  }

  function getSymbols(size, mode) {
    if (mode === 'number') {
      if (size === 3) return ['1', '2', '3'];
      if (size === 4) return ['1', '2', '3', '4'];
      if (size === 6) return ['1', '2', '3', '4', '5', '6'];
    } else {
      if (size === 3) return ['🍎', '🍉', '🍋'];
      if (size === 4) return ['🍎', '🍉', '🍋', '🍇'];
      if (size === 6) return ['🍎', '🍉', '🍋', '🍇', '🍓', '🍊'];
    }
    return ['1', '2', '3'];
  }

  function validateSudokuDefinition(size, initial, solution) {
    // Validate solution is a valid complete Sudoku grid
    const n = size;
    
    // Check rows
    for (let r = 0; r < n; r++) {
      const seen = new Set();
      for (let c = 0; c < n; c++) {
        const val = solution[r][c];
        if (val < 0 || val >= n) throw new Error(`Invalid value ${val} at [${r}][${c}]`);
        if (seen.has(val)) throw new Error(`Duplicate ${val} in row ${r}`);
        seen.add(val);
      }
    }
    
    // Check columns
    for (let c = 0; c < n; c++) {
      const seen = new Set();
      for (let r = 0; r < n; r++) {
        const val = solution[r][c];
        if (seen.has(val)) throw new Error(`Duplicate ${val} in column ${c}`);
        seen.add(val);
      }
    }
    
    // Check blocks
    if (size === 3) {
      // Size 3 doesn't use traditional blocks, just rows and columns
      // Skip block validation
    } else if (size === 4) {
      // 2x2 blocks
      for (let br = 0; br < 2; br++) {
        for (let bc = 0; bc < 2; bc++) {
          const seen = new Set();
          for (let i = 0; i < 2; i++) {
            for (let j = 0; j < 2; j++) {
              const r = br * 2 + i;
              const c = bc * 2 + j;
              const val = solution[r][c];
              if (seen.has(val)) throw new Error(`Duplicate ${val} in block [${br}][${bc}]`);
              seen.add(val);
            }
          }
        }
      }
    } else if (size === 6) {
      // 2x3 blocks (2 rows, 3 columns)
      for (let br = 0; br < 3; br++) {
        for (let bc = 0; bc < 2; bc++) {
          const seen = new Set();
          for (let i = 0; i < 2; i++) {
            for (let j = 0; j < 3; j++) {
              const r = br * 2 + i;
              const c = bc * 3 + j;
              const val = solution[r][c];
              if (seen.has(val)) throw new Error(`Duplicate ${val} in block [${br}][${bc}]`);
              seen.add(val);
            }
          }
        }
      }
    }
    
    // Validate initial is a subset of solution
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const initVal = initial[r][c];
        if (initVal !== -1 && initVal !== solution[r][c]) {
          throw new Error(`Initial value mismatch at [${r}][${c}]: ${initVal} != ${solution[r][c]}`);
        }
      }
    }
  }

  function getSudokuData(sizeStr, mode) {
    const size = parseInt(sizeStr.split('x')[0], 10);

    if (size === 3) {
      const def = lesson.sudoku3x3;
      const solution = def?.solution || [[0, 1, 2], [1, 2, 0], [2, 0, 1]];
      const initial = def?.initial || [[0, -1, 2], [-1, 2, -1], [2, -1, 1]];
      const symbols = mode === 'shape' && def?.symbols?.length === 3 ? def.symbols : getSymbols(3, mode);
      validateSudokuDefinition(size, initial, solution);
      return { size: 3, symbols, initial, solution };
    }

    if (size === 4) {
      const def = lesson.sudoku;
      const solution = def?.solution || [[0, 3, 2, 1], [1, 2, 3, 0], [2, 1, 0, 3], [3, 0, 1, 2]];
      const initial = def?.initial || [[0, -1, 2, -1], [-1, 2, -1, 0], [2, -1, 0, -1], [-1, 0, -1, 2]];
      const symbols = mode === 'shape' && def?.symbols?.length === 4 ? def.symbols : getSymbols(4, mode);
      validateSudokuDefinition(size, initial, solution);
      return { size: 4, symbols, initial, solution };
    }

    if (size === 6) {
      const symbols = getSymbols(6, mode);
      const solution = [
        [0, 1, 2, 3, 4, 5],
        [3, 4, 5, 0, 1, 2],
        [1, 2, 0, 4, 5, 3],
        [4, 5, 3, 1, 2, 0],
        [2, 0, 1, 5, 3, 4],
        [5, 3, 4, 2, 0, 1]
      ];
      const initial = [
        [0, -1, 2, 3, -1, 5],
        [-1, 4, -1, 0, 1, -1],
        [1, 2, 0, -1, 5, 3],
        [-1, -1, 3, 1, 2, 0],
        [2, 0, -1, 5, -1, 4],
        [5, -1, 4, -1, 0, 1]
      ];
      validateSudokuDefinition(size, initial, solution);
      return { size: 6, symbols, initial, solution };
    }

    return { size: 3, symbols: getSymbols(3, mode), initial: [[0, -1, 2], [-1, 2, -1], [2, -1, 1]], solution: [[0, 1, 2], [1, 2, 0], [2, 0, 1]] };
  }

  function startGame() {
    const data = getSudokuData(selectedSize, selectedMode);
    const size = data.size;
    const symbols = data.symbols;
    let grid = data.initial.map(row => [...row]);
    let selectedCell = null;

    function renderGrid() {
      const ttsInstruction = size === 3
        ? TTS_CONSTANTS.SUDOKU_INSTRUCTION_3x3
        : size === 6
          ? TTS_CONSTANTS.SUDOKU_INSTRUCTION_6x6
          : TTS_CONSTANTS.SUDOKU_INSTRUCTION_4x4;

      const displayInstruction = selectedMode === 'number'
        ? `Điền số sao cho mỗi hàng và mỗi cột đều có đủ ${size} số khác nhau!`
        : ttsInstruction;

      const modeLabel = selectedMode === 'number' ? 'Số' : 'Hình';

      container.innerHTML = `
        <div class="header-bar">
          <button class="back-btn" id="back-to-mode">←</button>
          <div class="title">🧩 Sudoku ${size}×${size} (${modeLabel})</div>
          <div class="star-counter">⭐ ${state.stars}</div>
        </div>
        <div class="game-container">
          <div class="section-badge practice">🎮 ${size}×${size} - ${modeLabel}</div>
          <div class="instruction-box">${displayInstruction} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${escapeSpeechAttr(ttsInstruction)}">🔊</button></div>
          <div style="text-align:center">
            <div class="sudoku-grid sudoku-${size}x${size}" id="sudoku-grid">
              ${grid.map((row, r) => row.map((val, c) => {
                const isInitial = data.initial[r][c] !== -1;
                const isEmpty = val === -1;
                const isSelected = selectedCell && selectedCell[0] === r && selectedCell[1] === c;
                let cls = 'sudoku-cell';
                if (isInitial) cls += ' filled';
                else if (isEmpty) cls += ' empty';
                if (isSelected) cls += ' selected';

                // Add block borders for 6x6 (2x3 blocks)
                if (size === 6) {
                  if (c === 2) cls += ' border-right-thick';
                  if (r === 1 || r === 3) cls += ' border-bottom-thick';
                }

                const display = val === -1 ? '' : symbols[val];
                return `<div class="${cls}" data-r="${r}" data-c="${c}">${display}</div>`;
              }).join('')).join('')}
            </div>
          </div>
          <div style="text-align:center;margin:16px 0">
            <h4 style="margin-bottom:10px">Chọn ${selectedMode === 'number' ? 'số' : 'emoji'} để điền:</h4>
            <div class="symbol-picker">
              ${symbols.map((sym, i) => `<button class="symbol-btn" data-idx="${i}">${sym}</button>`).join('')}
              <button class="symbol-btn" data-idx="-1" style="font-size:1.2rem">❌</button>
            </div>
          </div>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:16px">
            <button class="btn btn-success" id="check-btn">✅ Kiểm tra</button>
            <button class="btn btn-ghost" id="hint-cell-btn">💡 Gợi ý 1 ô</button>
            <button class="btn btn-ghost" id="reset-btn">🔄 Làm lại</button>
          </div>
          <div id="result-msg" style="text-align:center;margin-top:16px;font-size:1.05rem;font-weight:700;min-height:24px"></div>
        </div>`;

      container.querySelector('#back-to-mode').addEventListener('click', () => { playClick(); showModeSelect(); });

      container.querySelectorAll('.sudoku-cell:not(.filled)').forEach(cell => {
        cell.addEventListener('click', () => {
          playClick();
          selectedCell = [parseInt(cell.dataset.r), parseInt(cell.dataset.c)];
          renderGrid();
        });
      });

      container.querySelectorAll('.symbol-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (!selectedCell) { playWrong(); showMsg('Hãy chọn một ô trống trước!', 'var(--warning)'); return; }
          const [r, c] = selectedCell;
          if (data.initial[r][c] !== -1) return;
          playClick();
          grid[r][c] = parseInt(btn.dataset.idx);
          renderGrid();
        });
      });

      container.querySelector('#hint-cell-btn').addEventListener('click', () => {
        const candidates = [];
        for (let r = 0; r < size; r++) {
          for (let c = 0; c < size; c++) {
            if (data.initial[r][c] === -1 && grid[r][c] !== data.solution[r][c]) {
              candidates.push([r, c]);
            }
          }
        }
        if (candidates.length === 0) {
          showMsg('Tất cả các ô đã điền khớp đáp án rồi! 🌟', 'var(--success)');
          return;
        }
        const [hr, hc] = candidates[0];
        grid[hr][hc] = data.solution[hr][hc];
        selectedCell = [hr, hc];
        playClick();
        renderGrid();
        showMsg('💡 Đã gợi ý 1 ô giúp bé!', 'var(--warning)');
      });

      container.querySelector('#check-btn').addEventListener('click', () => checkSolution(data, grid, size));
      container.querySelector('#reset-btn').addEventListener('click', () => {
        playClick();
        grid = data.initial.map(row => [...row]); selectedCell = null; renderGrid();
      });
    }

    function showMsg(text, color) {
      const el = container.querySelector('#result-msg');
      if (el) { el.textContent = text; el.style.color = color; }
    }

    function checkSolution(data, grid, size) {
      let allFilled = true, allCorrect = true;
      const cells = container.querySelectorAll('.sudoku-cell');
      
      cells.forEach(c => { c.classList.remove('error', 'success-cell'); });

      // Check if all filled
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          const idx = r * size + c;
          const cell = cells[idx];
          if (grid[r][c] === -1) { 
            allFilled = false; 
            cell.classList.add('error'); 
          }
        }
      }
      if (!allFilled) { playWrong(); showMsg('Vẫn còn ô trống! 📝', 'var(--warning)'); return; }

      // Validate rows, columns, and blocks
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          const val = grid[r][c];
          let isValid = true;

          // Check row
          for (let i = 0; i < size; i++) {
            if (i !== c && grid[r][i] === val) isValid = false;
          }

          // Check column
          for (let i = 0; i < size; i++) {
            if (i !== r && grid[i][c] === val) isValid = false;
          }

          // Check block
          if (size === 4) {
            const br = Math.floor(r / 2) * 2;
            const bc = Math.floor(c / 2) * 2;
            for (let i = 0; i < 2; i++) {
              for (let j = 0; j < 2; j++) {
                if ((br + i !== r || bc + j !== c) && grid[br + i][bc + j] === val) {
                  isValid = false;
                }
              }
            }
          } else if (size === 6) {
            // 6x6 uses 2x3 blocks (2 rows, 3 columns)
            const br = Math.floor(r / 2) * 2;
            const bc = Math.floor(c / 3) * 3;
            for (let i = 0; i < 2; i++) {
              for (let j = 0; j < 3; j++) {
                if ((br + i !== r || bc + j !== c) && grid[br + i][bc + j] === val) {
                  isValid = false;
                }
              }
            }
          }

          const idx = r * size + c;
          const cell = cells[idx];
          if (!isValid) {
            allCorrect = false;
            if (data.initial[r][c] === -1) cell.classList.add('error');
          } else {
            cell.classList.add('success-cell');
          }
        }
      }

      if (allCorrect) {
        markComplete(week, day, 'sudoku', size >= 6 ? 'excellent' : size >= 4 ? 'good' : 'ok');
        showConfetti();
        playVictory();
        safeTimeout(() => {
          container.innerHTML = `
            <div class="reward-screen" style="position:relative"><div class="reward-content">
              <div class="reward-emoji">🧩</div>
              <div class="reward-title">Giải Sudoku ${size}×${size} thành công!</div>
              <div class="reward-stars">${'⭐'.repeat(size === 6 ? 3 : size >= 4 ? 2 : 1)}</div>
              <div class="reward-subtitle">Xuất sắc! Bạn đã hoàn thành!</div>
              <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
                <button class="btn btn-primary" onclick="navigateTo('#daily/${week}/${day}')">📋 Quay lại</button>
                <button class="btn btn-accent" id="play-again-btn">🔄 Chơi lại</button>
              </div>
            </div></div>`;
          const playAgainBtn = container.querySelector('#play-again-btn');
          if (playAgainBtn) playAgainBtn.addEventListener('click', () => showSizeSelect());
        }, 800);
      } else {
        playWrong();
        showMsg('Có ô sai rồi! Thử sửa lại nhé! 🔧', 'var(--danger)');
      }
    }

    renderGrid();
  }

  showSizeSelect();
}
