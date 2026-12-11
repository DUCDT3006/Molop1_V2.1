/* ====================================
   Molop1 V3.0 - Dashboard (Multi-week + Streak + Quick Actions)
   ==================================== */
import { lessons as allLessons, WEEKS_META, getAllLessonsForWeek } from '../data/lessons.js';
import {
  getState,
  getDayProgress,
  isWeekUnlocked,
  setCurrentWeek,
  isAllWeeksCompleted
} from '../data/state.js';
import { playClick } from '../utils/sfx.js';
import { bindCardKeyboard } from '../utils/keyboard.js';

export function renderDashboard(container) {
  const state = getState();
  const activeWeek = isWeekUnlocked(state.currentWeek) ? state.currentWeek : 1;
  const weekMeta = WEEKS_META.find(w => w.week === activeWeek) || WEEKS_META[0];
  const lessons = getAllLessonsForWeek(activeWeek);
  const dayEmojis = ['🚀', '🪐', '🌟', '🛸', '🛡️'];
  const allCompleted = isAllWeeksCompleted(allLessons);
  const streakCount = state.streak?.count || 0;
  const mistakeCount = (state.mistakes || []).length;

  container.innerHTML = `
    <div class="header-bar">
      <div class="streak-pill" title="Chuỗi ngày học liên tiếp">${streakCount > 0 ? `🔥 ${streakCount} ngày` : '🌟 Sẵn sàng'}</div>
      <div class="title">Molop1 V3.0 🚀</div>
      <div class="star-counter">⭐ ${state.stars}</div>
    </div>
    <div class="dashboard-container">
      <div class="week-switcher" role="tablist" aria-label="Chọn tuần học">
        ${WEEKS_META.map(w => {
          const unlocked = isWeekUnlocked(w.week);
          const isCurrent = w.week === activeWeek;
          const bossDone = !!state.completed[`w${w.week}d5-boss`];
          return `
            <button type="button"
              class="week-tab ${isCurrent ? 'active' : ''} ${!unlocked ? 'locked' : ''} ${bossDone ? 'done' : ''}"
              data-week="${w.week}"
              ${!unlocked ? 'disabled title="Đánh bại Boss tuần trước để mở khóa (hoặc mở trong Góc Phụ huynh)"' : ''}>
              ${!unlocked ? '🔒 ' : bossDone ? '✅ ' : `${w.emoji} `}Tuần ${w.week}
            </button>`;
        }).join('')}
      </div>

      ${allCompleted ? `
        <div class="trophy-banner">
          <div>
            <strong>🏆 Chúc mừng Bé đã hoàn thành tất cả ${WEEKS_META.length} Tuần học!</strong>
            <div style="font-size:0.9rem;color:var(--text-muted)">Bé có thể vào chế độ Luyện tập Vô hạn để chinh phục đề mới không giới hạn mỗi ngày!</div>
          </div>
          <button type="button" class="btn btn-primary btn-sm" onclick="navigateTo('#endless')">♾️ Luyện Vô Hạn</button>
        </div>
      ` : ''}

      <div class="week-header">
        <h1>${weekMeta.emoji} Tuần ${activeWeek}: ${weekMeta.title}</h1>
        <p>${weekMeta.subtitle}</p>
      </div>

      <div class="quick-actions">
        <button type="button" class="quick-action-btn" onclick="navigateTo('#endless')">
          <span>♾️</span> Luyện Vô Hạn
        </button>
        <button type="button" class="quick-action-btn" onclick="navigateTo('#review')">
          <span>🔁</span> Sổ Lỗi Sai
          ${mistakeCount > 0 ? `<span class="badge-count">${mistakeCount}</span>` : ''}
        </button>
        <button type="button" class="quick-action-btn" onclick="navigateTo('#shop')">
          <span>🛍️</span> Tủ đồ Astro
        </button>
        <button type="button" class="quick-action-btn" onclick="navigateTo('#parent')">
          <span>👨‍👩‍👧</span> Phụ huynh
        </button>
      </div>

      <div class="dashboard-grid">
        ${lessons.map((lesson, i) => {
          const isBoss = lesson.isBossDay;
          const prog = getDayProgress(activeWeek, lesson.day, isBoss);
          const prevProg = i > 0 ? getDayProgress(activeWeek, lessons[i - 1].day, lessons[i - 1].isBossDay) : { percent: 100 };
          const isUnlocked = i === 0 || prevProg.percent >= 50 || !!state.unlockAllWeeks;
          const isCompleted = prog.percent === 100;
          const isActive = isUnlocked && !isCompleted;

          let cardClass = 'day-card';
          if (!isUnlocked) cardClass += ' locked';
          else if (isCompleted) cardClass += ' completed';
          else if (isActive) cardClass += ' active';
          if (isBoss) cardClass += ' boss-card';

          return `
            <div class="${cardClass}" data-day="${lesson.day}" ${!isUnlocked ? 'aria-disabled="true"' : `role="button" tabindex="0" onclick="window.navigateTo('#${isBoss ? 'boss' : 'daily'}/${activeWeek}/${lesson.day}')"`}>
              <span class="day-emoji">${isBoss ? (lesson.bossEmoji || '🛡️') : (dayEmojis[i] || '📚')}</span>
              <div class="day-name">${lesson.dayName}</div>
              <div class="day-theme">${lesson.theme}</div>
              <div class="progress-bar">
                <div class="progress-bar-fill" style="width:${prog.percent}%"></div>
              </div>
              <div style="margin-top:8px;font-size:0.8rem;color:var(--text-muted)">${prog.done}/${prog.total} ${isBoss ? 'trận Boss' : 'hoạt động'}</div>
            </div>
          `;
        }).join('')}
      </div>

      <div style="text-align:center;padding:12px 0;color:var(--text-muted);">
        <p style="font-size:1.05rem;">🧑‍🚀 Astro nói: "Mỗi ngày một chặng, bé sẽ chinh phục cả vũ trụ kiến thức!"</p>
      </div>
    </div>
  `;

  container.querySelectorAll('.week-tab:not(:disabled)').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetWeek = parseInt(btn.dataset.week, 10);
      if (targetWeek === activeWeek) return;
      playClick();
      setCurrentWeek(targetWeek);
      renderDashboard(container);
    });
  });
  bindCardKeyboard(container, '.day-card:not(.locked)');
}
