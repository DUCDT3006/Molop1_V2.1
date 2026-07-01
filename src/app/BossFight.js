/* ====================================
   Molop1 V2.1 - Boss Fight (with confirm button)
   ==================================== */
import { getLesson } from '../data/lessons.js';
import { getState, markComplete, unlockWeek, showConfetti } from '../data/state.js';
import { escapeSpeechAttr } from '../utils/speechText.js';

export function renderBossFight(container, params) {
  const { week, day } = params;
  const lesson = getLesson(week, day || 5);
  const state = getState();

  if (!lesson || !lesson.isBossDay) {
    container.innerHTML = `<div class="boss-fight-container" style="padding-top:100px">
      <div class="boss-display">🔒</div><h2>Boss Fight chưa sẵn sàng</h2>
      <p style="color:var(--text-muted);margin:12px 0">Hoàn thành các bài học trong tuần để mở khóa!</p>
      <button class="btn btn-primary" onclick="navigateTo('#dashboard')">🏠 Về trang chủ</button></div>`;
    return;
  }

  const questions = lesson.bossFight;
  let currentQ = 0, correctCount = 0, selectedAnswer = null;
  let bossHP = 100;
  const hpPerQ = 100 / questions.length;

  function renderIntro() {
    container.innerHTML = `
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#dashboard')">←</button>
        <div class="title">🛡️ Boss Fight</div>
        <div class="star-counter">⭐ ${state.stars}</div>
      </div>
      <div class="boss-fight-container">
        <div style="animation: bossEntrance 1s ease">
          <h2 style="color:var(--secondary);margin-bottom:8px">⚔️ Đại chiến Boss Tuần ${week}!</h2>
          <p style="color:var(--text-muted);margin-bottom:24px">Trả lời đúng để đánh bại ${lesson.bossName}!</p>
          <div class="boss-display">${lesson.bossEmoji}</div>
          <h3 style="margin:12px 0">${lesson.bossName}</h3>
          <div class="boss-hp-bar"><div class="boss-hp-fill" style="width:100%"></div></div>
          <p style="color:var(--danger);font-weight:700">HP: 100%</p>
        </div>
        <button class="btn btn-secondary btn-lg" id="start-boss" style="margin-top:24px">⚔️ Bắt đầu chiến đấu!</button>
      </div>`;
    container.querySelector('#start-boss').addEventListener('click', renderQuestion);
  }

  function renderQuestion() {
    const q = questions[currentQ];
    selectedAnswer = null;
    container.innerHTML = `
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#dashboard')">←</button>
        <div class="title">⚔️ Boss Fight - Câu ${currentQ + 1}/${questions.length}</div>
        <div class="star-counter">⭐ ${state.stars}</div>
      </div>
      <div class="boss-fight-container">
        <div style="display:flex;align-items:center;justify-content:center;gap:20px;margin-bottom:16px">
          <div style="font-size:3rem">${lesson.bossEmoji}</div>
          <div style="flex:1;max-width:300px">
            <div style="font-size:0.85rem;color:var(--text-muted);margin-bottom:4px">${lesson.bossName} - HP</div>
            <div class="boss-hp-bar"><div class="boss-hp-fill" id="boss-hp" style="width:${bossHP}%"></div></div>
            <div style="font-size:0.85rem;color:var(--danger);font-weight:700">${Math.round(bossHP)}%</div>
          </div>
        </div>
        <div class="boss-score">Điểm: ${correctCount}/${questions.length}</div>
        <div class="game-card" style="text-align:left">
          <div class="question-counter">Câu ${currentQ + 1} / ${questions.length}</div>
          <div class="progress-bar" style="margin-bottom:16px">
            <div class="progress-bar-fill" style="width:${(currentQ / questions.length) * 100