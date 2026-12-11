/* ====================================
   Molop1 V3.0 - Parent Dashboard (#parent)
   Cổng Phụ Huynh (Parent Gate) + Báo cáo kỹ năng + Cài đặt + Sao lưu JSON
   ==================================== */
import { lessons, WEEKS_META } from '../data/lessons.js';
import {
  getState,
  getSkillStats,
  setUnlockAllWeeks,
  setSfxEnabled,
  exportStateJson,
  importStateJson,
  resetState
} from '../data/state.js';
import { playClick, playCorrect, playWrong } from '../utils/sfx.js';

const NUM_WORDS = {
  2: 'Hai', 3: 'Ba', 4: 'Bốn', 5: 'Năm',
  6: 'Sáu', 7: 'Bảy', 8: 'Tám', 9: 'Chín'
};

export function renderParentDashboard(container) {
  let unlocked = false;
  const a = Math.floor(Math.random() * 7) + 3; // 3..9
  const b = Math.floor(Math.random() * 7) + 3; // 3..9
  const expectedAns = a * b;
  let gateError = '';
  let statusNotice = '';
  let confirmResetArmed = false;

  function renderGate() {
    const state = getState();
    container.innerHTML = `
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#dashboard')">←</button>
        <div class="title">👨‍👩‍👧 Góc Phụ Huynh</div>
        <div class="star-counter">⭐ ${state.stars}</div>
      </div>
      <div class="game-container">
        <div class="game-card parent-gate">
          <div style="font-size:3rem;margin-bottom:8px">🔐</div>
          <h2 style="margin-bottom:8px">Xác nhận dành cho Phụ huynh</h2>
          <p style="color:var(--text-muted);margin-bottom:20px">
            Để tránh bé bấm nhầm vào phần cài đặt, phụ huynh vui lòng giải phép tính sau:
          </p>
          <div class="gate-question" id="parent-gate-question">${NUM_WORDS[a]} nhân ${NUM_WORDS[b].toLowerCase()} bằng bao nhiêu?</div>
          <form id="parent-gate-form" class="gate-form">
            <input type="number" id="parent-gate-input" class="gate-input" placeholder="Nhập kết quả..." inputmode="numeric" required />
            <button type="submit" id="parent-gate-submit" class="btn btn-primary">Mở khóa</button>
          </form>
          ${gateError ? `<div id="parent-gate-error" style="color:var(--danger);font-weight:700;margin-top:12px">${gateError}</div>` : ''}
        </div>
      </div>`;

    const input = container.querySelector('#parent-gate-input');
    if (input) input.focus();

    container.querySelector('#parent-gate-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = parseInt(input.value, 10);
      if (val === expectedAns) {
        playCorrect();
        unlocked = true;
        gateError = '';
        renderDashboard();
      } else {
        playWrong();
        gateError = 'Kết quả chưa đúng, phụ huynh thử lại nhé!';
        renderGate();
      }
    });
  }

  function renderDashboard() {
    const state = getState();
    const skills = getSkillStats(lessons);
    const completedBosses = WEEKS_META.filter(w => state.completed[`w${w.week}d5-boss`]).length;
    const sorted = [...skills].sort((x, y) => y.percent - x.percent);
    const strongest = sorted[0];
    const weakest = sorted[sorted.length - 1];

    container.innerHTML = `
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#dashboard')">←</button>
        <div class="title">👨‍👩‍👧 Bảng điều khiển Phụ huynh</div>
        <div class="star-counter">⭐ ${state.stars}</div>
      </div>
      <div class="game-container">
        ${statusNotice ? `<div class="hint-box" style="display:block;text-align:center;margin-bottom:16px">${statusNotice}</div>` : ''}

        <div class="parent-summary-grid">
          <div class="memory-stat">
            <div class="stat-val">⭐ ${state.stars}</div>
            <div class="stat-label">Tổng số sao</div>
          </div>
          <div class="memory-stat">
            <div class="stat-val">🔥 ${state.streak?.count || 0}</div>
            <div class="stat-label">Chuỗi ngày học</div>
          </div>
          <div class="memory-stat">
            <div class="stat-val">${completedBosses}/${WEEKS_META.length}</div>
            <div class="stat-label">Tuần đã xong</div>
          </div>
          <div class="memory-stat">
            <div class="stat-val">${state.mistakes.length}</div>
            <div class="stat-label">Câu cần ôn lại</div>
          </div>
        </div>

        <div class="game-card">
          <h3 style="margin-bottom:14px">📊 Tiến độ theo 4 nhóm kỹ năng</h3>
          <div class="skill-bars">
            ${skills.map(sk => `
              <div class="skill-bar-row">
                <div class="skill-bar-head">
                  <span>${sk.icon} ${sk.label}</span>
                  <span>${sk.done}/${sk.total} (${sk.percent}%)</span>
                </div>
                <div class="progress-bar">
                  <div class="progress-bar-fill" style="width:${sk.percent}%"></div>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="curriculum-ref" style="margin-top:16px;margin-bottom:0">
            <strong>💡 Nhận xét & Gợi ý thực hành ngoài đời:</strong><br>
            • Điểm nổi bật: <strong>${strongest.label}</strong> (${strongest.percent}%). Cần khích lệ thêm: <strong>${weakest.label}</strong> (${weakest.percent}%).<br>
            • Gợi ý 1: Khi đi chợ hoặc dọn bàn ăn, hãy nhờ bé đếm số bát/đũa và so sánh "nhiều hơn – ít hơn".<br>
            • Gợi ý 2: Mỗi tối cùng bé đọc 1 đoạn ngắn trong mục Tiếng Việt và hỏi lại "Vì sao?" để rèn suy luận.
          </div>
        </div>

        <div class="game-card">
          <h3 style="margin-bottom:14px">⚙️ Cài đặt học tập</h3>
          <div class="parent-setting-row">
            <div>
              <div style="font-weight:700">Mở khóa tự do cả ${WEEKS_META.length} tuần</div>
              <div style="font-size:0.85rem;color:var(--text-muted)">Cho phép bé học nhảy cóc sang Tuần 2, 3, 4 không cần thắng Boss tuần trước</div>
            </div>
            <button id="toggle-unlock-all" type="button" class="btn btn-sm ${state.unlockAllWeeks ? 'btn-success' : 'btn-ghost'}">
              ${state.unlockAllWeeks ? '✅ Đang mở hết' : '🔒 Theo tiến độ'}
            </button>
          </div>
          <div class="parent-setting-row" style="border-bottom:none;padding-bottom:0">
            <div>
              <div style="font-weight:700">Hiệu ứng âm thanh tương tác (SFX)</div>
              <div style="font-size:0.85rem;color:var(--text-muted)">Tiếng click, chuông trả lời đúng và nhạc chiến thắng</div>
            </div>
            <button id="toggle-sfx" type="button" class="btn btn-sm ${state.sfxEnabled !== false ? 'btn-success' : 'btn-ghost'}">
              ${state.sfxEnabled !== false ? '🔊 Đang bật' : '🔇 Đang tắt'}
            </button>
          </div>
        </div>

        <div class="game-card">
          <h3 style="margin-bottom:14px">💾 Sao lưu & Quản lý dữ liệu</h3>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button id="export-json-btn" type="button" class="btn btn-primary btn-sm">⬇️ Xuất file sao lưu (JSON)</button>
            <label class="btn btn-ghost btn-sm" style="cursor:pointer">
              ⬆️ Khôi phục từ JSON
              <input type="file" id="import-json-input" accept="application/json,.json" style="display:none" />
            </label>
            <button id="reset-progress-btn" type="button" class="btn btn-sm ${confirmResetArmed ? 'btn-secondary' : 'btn-ghost'}" style="${confirmResetArmed ? 'background:var(--danger);color:#fff' : ''}">
              ${confirmResetArmed ? '⚠️ Bấm lại lần nữa để XÓA HẾT' : '🗑️ Đặt lại tiến độ'}
            </button>
          </div>
        </div>
      </div>`;

    container.querySelector('#toggle-unlock-all').addEventListener('click', () => {
      playClick();
      const next = !getState().unlockAllWeeks;
      setUnlockAllWeeks(next);
      statusNotice = next ? '🔓 Đã mở khóa tất cả các tuần!' : '🔒 Đã bật lại chế độ mở khóa dần theo tiến độ.';
      renderDashboard();
    });

    container.querySelector('#toggle-sfx').addEventListener('click', () => {
      const next = getState().sfxEnabled === false;
      setSfxEnabled(next);
      if (next) playClick();
      statusNotice = next ? '🔊 Đã bật hiệu ứng âm thanh.' : '🔇 Đã tắt hiệu ứng âm thanh.';
      renderDashboard();
    });

    container.querySelector('#export-json-btn').addEventListener('click', () => {
      playClick();
      const blob = new Blob([exportStateJson()], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `molop1-progress-${new Date().toISOString().slice(0, 10)}.json`;
      link.click();
      URL.revokeObjectURL(url);
      statusNotice = '✅ Đã tải xuống file sao lưu tiến độ của bé!';
      renderDashboard();
    });

    container.querySelector('#import-json-input').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          importStateJson(String(reader.result || ''));
          playCorrect();
          statusNotice = '✅ Khôi phục dữ liệu thành công!';
        } catch {
          playWrong();
          statusNotice = '❌ File JSON không hợp lệ, vui lòng kiểm tra lại.';
        }
        renderDashboard();
      };
      reader.readAsText(file);
    });

    container.querySelector('#reset-progress-btn').addEventListener('click', () => {
      if (!confirmResetArmed) {
        playClick();
        confirmResetArmed = true;
        renderDashboard();
        return;
      }
      resetState();
      confirmResetArmed = false;
      playClick();
      statusNotice = '🔄 Đã đặt lại toàn bộ tiến độ về ban đầu.';
      renderDashboard();
    });
  }

  if (unlocked) renderDashboard();
  else renderGate();
}
