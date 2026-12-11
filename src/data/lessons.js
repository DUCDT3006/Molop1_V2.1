/* ====================================
   Molop1 V3.0 - Lessons Aggregator (Weeks 1–4)
   Chuẩn GDPT 2018 - Thông tư 32/2018
   ==================================== */
import { week1Lessons } from './weeks/week1.js';
import { week2Lessons } from './weeks/week2.js';
import { week3Lessons } from './weeks/week3.js';
import { week4Lessons } from './weeks/week4.js';

export const WEEKS_META = [
  {
    week: 1,
    title: 'Khám phá Thiên hà Chữ & Số',
    subtitle: 'Số 0–5, Cộng trừ PV5 & Âm a, c, b',
    emoji: '🚀',
    bossName: 'Rồng Không gian'
  },
  {
    week: 2,
    title: 'Tinh vân Số 6–10 & Thanh điệu',
    subtitle: 'Số 6–10, Dãy số, Đếm hình & Âm o, ô, ơ, d, đ, e',
    emoji: '🦖',
    bossName: 'Khủng long Sao Băng'
  },
  {
    week: 3,
    title: 'Cán cân So sánh & Vần đôi',
    subtitle: 'Nhiều/ít/bằng nhau, Dấu >, <, = & Âm ê, l, g, h, i, ia',
    emoji: '🐙',
    bossName: 'Bạch tuộc Ngân Hà'
  },
  {
    week: 4,
    title: 'Trạm Tách–Gộp & Hình phẳng',
    subtitle: 'Tách–Gộp PV10, Hình học, Thứ ngày & Chữ ghép gh, gi, k, kh, nh',
    emoji: '🤖',
    bossName: 'Siêu Robot Thiên Hà'
  }
];

export const lessons = [
  ...week1Lessons,
  ...week2Lessons,
  ...week3Lessons,
  ...week4Lessons
];

export function getLesson(week, day) {
  return lessons.find(l => l.week === week && l.day === day);
}

export function getAllLessonsForWeek(week) {
  return lessons.filter(l => l.week === week).sort((a, b) => a.day - b.day);
}

export function getAvailableWeeks() {
  return WEEKS_META.map(w => w.week);
}
