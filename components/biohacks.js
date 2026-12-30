import { BIOHACKS } from './biohacks-data';

export { BIOHACKS };

// По време на затворения тест всичко е отключено. След теста: true → безплатни са само последните 3 съвета (днешният + 2 предишни).
export const BIOHACK_LOCKS = false;
export const FREE_COUNT = 3;

const DAY = 86400000;
const START = Date.UTC(2026, 0, 1);

// всеки ден нов съвет, по ред, после отначало
export function dayIndex(date = new Date()) {
  const d = Math.floor((Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - START) / DAY);
  return ((d % BIOHACKS.length) + BIOHACKS.length) % BIOHACKS.length;
}

export function todayTip(date) { return BIOHACKS[dayIndex(date)]; }

// подредени от днешния назад: днешният, вчерашният, …
export function tipsByRecency(date) {
  const i = dayIndex(date);
  return BIOHACKS.map((_, k) => BIOHACKS[(i - k + BIOHACKS.length) % BIOHACKS.length]);
}

export function isLocked(pos) { return BIOHACK_LOCKS && pos >= FREE_COUNT; }
