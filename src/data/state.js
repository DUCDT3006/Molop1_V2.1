/* ====================================
   Molop1 V2.1 / V3.0 - State Management
   ==================================== */

const STATE_KEY = 'molop1_v21';

function createDefault() {
  return {
    completed: {},
    stars: 0,
    currentWeek: 1,
    unlockedWeeks: [1],
    unlockAllWeeks: false,
    sfxEnabled: true,
    streak: { count: 0, lastDate: null },
    mistakes: [],
    ownedItems: ['hat-default'],
    equipped: { hat: 'hat-default', pet: null, badge: null },
    endlessBest: 0,
    endlessPlayed: 0
  };
}

function normalizeState(raw) {
  const def = createDefault();
  if (!raw || typeof raw !== 'object') return def;
  return {
    ...def,
    ...raw,
    completed: raw.completed && typeof raw.completed === 'object' ? raw.completed : {},
    unlockedWeeks: Array.isArray(raw.unlockedWeeks) && raw.unlockedWeeks.length > 0 ? raw.unlockedWeeks : [1],
    streak: raw.streak && typeof raw.streak === 'object' ? { count: raw.streak.count || 0, lastDate: raw.streak.lastDate || null } : def.streak,
    mistakes: Array.isArray(raw.mistakes) ? raw.mistakes : [],
    ownedItems: Array.isArray(raw.ownedItems) && raw.ownedItems.length > 0 ? raw.ownedItems : ['hat-default'],
    equipped: raw.equipped && typeof raw.equipped === 'object' ? { ...def.equipped, ...raw.equipped } : def.equipped
  };
}

export function getState() {
  try {
    const d = localStorage.getItem(STATE_KEY);
    return d ? normalizeState(JSON.parse(d)) : createDefault();
  } catch {
    return createDefault();
  }
}

export function saveState(state) {
  localStorage.setItem(STATE_KEY, JSON.stringify(state));
}

function getLocalDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function touchStreak(state) {
  const today = getLocalDateKey();
  const prev = state.streak?.lastDate;
  if (prev === today) return state;

  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = getLocalDateKey(yesterdayDate);

  if (prev === yesterday) {
    state.streak = { count: (state.streak?.count || 0) + 1, lastDate: today };
  } else {
    state.streak = { count: 1, lastDate: today };
  }
  return state;
}

export function markComplete(week, day, activity, rating) {
  const s = getState();
  const key = `w${week}d${day}-${activity}`;
  if (!s.completed[key]) {
    s.completed[key] = rating;
    if (rating === 'excellent') s.stars += 3;
    else if (rating === 'good') s.stars += 2;
    else s.stars += 1;
  }
  touchStreak(s);
  saveState(s);
  return s;
}

export function isComplete(week, day, activity) {
  return !!getState().completed[`w${week}d${day}-${activity}`];
}

export function getDayProgress(week, day, isBossDay = false) {
  const s = getState();
  const activities = isBossDay
    ? ['boss']
    : ['basic-math', 'basic-viet', 'coding', 'sudoku', 'memory', 'supermarket', 'pattern', 'math-puzzle', 'advanced'];
  let done = 0;
  activities.forEach(a => {
    if (s.completed[`w${week}d${day}-${a}`]) done++;
  });
  return { done, total: activities.length, percent: Math.round((done / activities.length) * 100) };
}

export function unlockWeek(week) {
  const s = getState();
  if (!s.unlockedWeeks.includes(week)) {
    s.unlockedWeeks.push(week);
  }
  saveState(s);
}

export function isWeekUnlocked(week) {
  const s = getState();
  return week === 1 || !!s.unlockAllWeeks || s.unlockedWeeks.includes(week);
}

export function setCurrentWeek(week) {
  const s = getState();
  s.currentWeek = week;
  saveState(s);
  return s;
}

export function setUnlockAllWeeks(flag) {
  const s = getState();
  s.unlockAllWeeks = !!flag;
  saveState(s);
  return s;
}

export function setSfxEnabled(flag) {
  const s = getState();
  s.sfxEnabled = !!flag;
  saveState(s);
  return s;
}

export function addStars(amount) {
  const s = getState();
  s.stars = Math.max(0, s.stars + amount);
  saveState(s);
  return s;
}

export function spendStars(amount) {
  const s = getState();
  if (s.stars < amount) return false;
  s.stars -= amount;
  saveState(s);
  return true;
}

export function recordMistake({ text, answer, options, explanation = '', source = '', week = 1, day = 1 }) {
  if (!text) return;
  const s = getState();
  const cleanOptions = Array.isArray(options) ? options.map(String) : [];
  if (cleanOptions.length < 2) return;

  s.mistakes = s.mistakes.filter(m => m.text !== text);
  s.mistakes.unshift({
    text,
    answer: String(answer),
    options: cleanOptions,
    explanation,
    source,
    week,
    day,
    recordedAt: Date.now()
  });
  if (s.mistakes.length > 50) {
    s.mistakes = s.mistakes.slice(0, 50);
  }
  saveState(s);
}

export function resolveMistake(text) {
  const s = getState();
  const before = s.mistakes.length;
  s.mistakes = s.mistakes.filter(m => m.text !== text);
  if (s.mistakes.length < before) {
    s.stars += 1;
  }
  touchStreak(s);
  saveState(s);
  return s;
}

export function recordEndlessResult(score, total) {
  const s = getState();
  s.endlessPlayed = (s.endlessPlayed || 0) + 1;
  if (score > (s.endlessBest || 0)) s.endlessBest = score;
  const pct = total > 0 ? score / total : 0;
  const reward = pct >= 0.8 ? 3 : pct >= 0.5 ? 2 : 1;
  s.stars += reward;
  touchStreak(s);
  saveState(s);
  return { state: s, reward };
}

export function buyShopItem(item) {
  const s = getState();
  if (s.ownedItems.includes(item.id)) {
    return { ok: true, state: s, alreadyOwned: true };
  }
  if (s.stars < item.price) {
    return { ok: false, reason: 'not_enough_stars', state: s };
  }
  s.stars -= item.price;
  s.ownedItems.push(item.id);
  s.equipped[item.category] = item.id;
  saveState(s);
  return { ok: true, state: s };
}

export function equipShopItem(item) {
  const s = getState();
  if (!s.ownedItems.includes(item.id)) return s;
  if (s.equipped[item.category] === item.id) {
    s.equipped[item.category] = item.category === 'hat' ? 'hat-default' : null;
  } else {
    s.equipped[item.category] = item.id;
  }
  saveState(s);
  return s;
}

export function getSkillStats(lessons) {
  const s = getState();
  const groups = {
    math: { label: 'Toán SGK', icon: '🔢', keys: ['basic-math'], done: 0, total: 0 },
    vietnamese: { label: 'Tiếng Việt Đọc hiểu', icon: '📖', keys: ['basic-viet'], done: 0, total: 0 },
    logic: { label: 'Tư duy & Logic', icon: '🧩', keys: ['coding', 'sudoku', 'memory', 'supermarket', 'pattern', 'math-puzzle'], done: 0, total: 0 },
    hsg: { label: 'Toán HSG & Boss', icon: '🏆', keys: ['advanced', 'boss'], done: 0, total: 0 }
  };

  for (const lesson of lessons) {
    if (lesson.isBossDay) {
      groups.hsg.total += 1;
      if (s.completed[`w${lesson.week}d${lesson.day}-boss`]) groups.hsg.done += 1;
      continue;
    }
    for (const g of Object.values(groups)) {
      for (const act of g.keys) {
        if (act === 'boss') continue;
        g.total += 1;
        if (s.completed[`w${lesson.week}d${lesson.day}-${act}`]) g.done += 1;
      }
    }
  }

  return Object.entries(groups).map(([id, g]) => ({
    id,
    label: g.label,
    icon: g.icon,
    done: g.done,
    total: g.total,
    percent: g.total > 0 ? Math.round((g.done / g.total) * 100) : 0
  }));
}

export function isAllWeeksCompleted(lessons) {
  const s = getState();
  const bossDays = lessons.filter(l => l.isBossDay);
  if (bossDays.length === 0) return false;
  return bossDays.every(b => !!s.completed[`w${b.week}d${b.day}-boss`]);
}

export function exportStateJson() {
  return JSON.stringify(getState(), null, 2);
}

export function importStateJson(rawJson) {
  const parsed = JSON.parse(rawJson);
  const normalized = normalizeState(parsed);
  saveState(normalized);
  return normalized;
}

export function resetState() {
  const def = createDefault();
  saveState(def);
  return def;
}

export function showConfetti() {
  const container = document.createElement('div');
  container.className = 'confetti-container';
  const colors = ['#FF6B6B', '#4ECDC4', '#6C63FF', '#F1C40F', '#2ECC71', '#FF8E8E'];
  for (let i = 0; i < 50; i++) {
    const c = document.createElement('div');
    c.className = 'confetti';
    c.style.left = Math.random() * 100 + '%';
    c.style.background = colors[Math.floor(Math.random() * colors.length)];
    c.style.animationDelay = Math.random() * 2 + 's';
    c.style.width = (Math.random() * 8 + 6) + 'px';
    c.style.height = (Math.random() * 8 + 6) + 'px';
    container.appendChild(c);
  }
  document.body.appendChild(container);
  setTimeout(() => container.remove(), 4000);
}
