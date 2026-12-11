import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

function fail(errors, msg) {
  errors.push(msg);
}

function validateQuizList(errors, ctx, list) {
  if (!Array.isArray(list) || list.length === 0) {
    fail(errors, `${ctx}: empty or non-array question list`);
    return;
  }
  list.forEach((q, idx) => {
    if (!q.text || typeof q.text !== 'string' || !q.text.trim()) {
      fail(errors, `${ctx}[${idx}]: missing text`);
    }
    if (!Array.isArray(q.options) || q.options.length < 2) {
      fail(errors, `${ctx}[${idx}]: options must have at least 2 items`);
      return;
    }
    const opts = q.options.map(String);
    if (!opts.includes(String(q.answer))) {
      fail(errors, `${ctx}[${idx}]: answer "${q.answer}" not in options [${opts.join(', ')}]`);
    }
  });
}

function validateSudoku(errors, ctx, def) {
  if (!def) {
    fail(errors, `${ctx}: missing sudoku definition`);
    return;
  }
  const n = def.size;
  if (![3, 4].includes(n)) {
    fail(errors, `${ctx}: invalid size ${n}`);
    return;
  }
  if (!Array.isArray(def.symbols) || def.symbols.length !== n) {
    fail(errors, `${ctx}: symbols length !== ${n}`);
  }
  for (let r = 0; r < n; r++) {
    const rowSet = new Set(def.solution[r]);
    if (rowSet.size !== n) fail(errors, `${ctx}: duplicate in row ${r}`);
    const colSet = new Set();
    for (let c = 0; c < n; c++) {
      const val = def.solution[r][c];
      if (val < 0 || val >= n) fail(errors, `${ctx}: invalid value ${val} at [${r}][${c}]`);
      colSet.add(def.solution[c][r]);
      const initVal = def.initial[r][c];
      if (initVal !== -1 && initVal !== val) {
        fail(errors, `${ctx}: initial mismatch at [${r}][${c}]`);
      }
    }
    if (colSet.size !== n) fail(errors, `${ctx}: duplicate in col ${r}`);
  }
  if (n === 4) {
    for (let br = 0; br < 2; br++) {
      for (let bc = 0; bc < 2; bc++) {
        const blk = new Set();
        for (let i = 0; i < 2; i++) {
          for (let j = 0; j < 2; j++) {
            blk.add(def.solution[br * 2 + i][bc * 2 + j]);
          }
        }
        if (blk.size !== 4) fail(errors, `${ctx}: duplicate in 2x2 block [${br}][${bc}]`);
      }
    }
  }
}

function validateMaze(errors, ctx, coding) {
  if (!coding || !Array.isArray(coding.maze) || !coding.targetWord) {
    fail(errors, `${ctx}: missing coding config`);
    return;
  }
  const { maze, startPos, goalPos, targetWord } = coding;
  const rows = maze.length;
  const cols = maze[0].length;
  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  function collectAt(r, c, collectedMask, currentStr) {
    const ch = maze[r][c];
    const idx = r * cols + c;
    if (ch !== ' ' && ch !== '🌀' && !(collectedMask & (1 << idx))) {
      return { mask: collectedMask | (1 << idx), str: currentStr + ch };
    }
    return { mask: collectedMask, str: currentStr };
  }

  const start = collectAt(startPos[0], startPos[1], 0, '');
  if (!targetWord.startsWith(start.str)) {
    fail(errors, `${ctx}: start cell "${start.str}" cannot prefix "${targetWord}"`);
    return;
  }

  const queue = [{ r: startPos[0], c: startPos[1], mask: start.mask, str: start.str }];
  const visited = new Set([`${startPos[0]},${startPos[1]},${start.mask},${start.str}`]);
  let found = false;

  while (queue.length > 0) {
    const cur = queue.shift();
    if (cur.r === goalPos[0] && cur.c === goalPos[1] && cur.str === targetWord) {
      found = true;
      break;
    }
    for (const [dr, dc] of dirs) {
      const nr = cur.r + dr;
      const nc = cur.c + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
      const next = collectAt(nr, nc, cur.mask, cur.str);
      if (!targetWord.startsWith(next.str)) continue;
      const key = `${nr},${nc},${next.mask},${next.str}`;
      if (!visited.has(key)) {
        visited.add(key);
        queue.push({ r: nr, c: nc, mask: next.mask, str: next.str });
      }
    }
  }

  if (!found) {
    fail(errors, `${ctx}: no valid path spelling "${targetWord}" to goal [${goalPos}]`);
  }
}

function validateMemory(errors, ctx, memory) {
  if (!Array.isArray(memory) || memory.length === 0 || memory.length % 2 !== 0) {
    fail(errors, `${ctx}: memory must have positive even card count`);
    return;
  }
  const byId = new Map(memory.map(c => [c.id, c]));
  for (const card of memory) {
    const partner = byId.get(card.matchId);
    if (!partner || partner.matchId !== card.id) {
      fail(errors, `${ctx}: broken symmetric matchId on card ${card.id}`);
    }
  }
}

function validateSupermarket(errors, ctx, shop) {
  if (!shop || !Array.isArray(shop.items) || shop.items.length === 0) {
    fail(errors, `${ctx}: missing supermarket items`);
    return;
  }
  const { budget, items, rule = {} } = shop;
  let solvable = false;

  function dfs(idx, count, spent) {
    if (solvable || spent > budget) return;
    if (count > 0) {
      const okExactItems = !rule.exactItems || count === rule.exactItems;
      const okMinItems = !rule.minItems || count >= rule.minItems;
      const okExactBudget = !rule.exactBudget || spent === budget;
      const okMinChange = !rule.minChange || (budget - spent) >= rule.minChange;
      if (okExactItems && okMinItems && okExactBudget && okMinChange) {
        solvable = true;
        return;
      }
    }
    if (idx >= items.length) return;
    // Allow repeating items (qty up to floor(budget/price))
    const maxQty = Math.min(6, Math.floor((budget - spent) / items[idx].price));
    for (let q = 0; q <= maxQty; q++) {
      dfs(idx + 1, count + q, spent + q * items[idx].price);
      if (solvable) return;
    }
  }

  dfs(0, 0, 0);
  if (!solvable) {
    fail(errors, `${ctx}: supermarket rule ${JSON.stringify(rule)} unsolvable within budget ${budget}`);
  }
}

async function runAudit() {
  const { lessons, WEEKS_META } = await import(pathToFileURL(path.join(rootDir, 'src', 'data', 'lessons.js')).href);
  const errors = [];

  console.log(`Auditing ${WEEKS_META.length} weeks, ${lessons.length} lessons...`);

  for (const l of lessons) {
    const prefix = `W${l.week}D${l.day}`;
    validateQuizList(errors, `${prefix}.basicMath`, l.basicMath?.questions);
    validateQuizList(errors, `${prefix}.basicVietnamese`, l.basicVietnamese?.questions);
    validateQuizList(errors, `${prefix}.patterns`, l.patterns);
    validateQuizList(errors, `${prefix}.mathPuzzles`, l.mathPuzzles);
    validateQuizList(errors, `${prefix}.advanced`, l.advanced);
    if (l.isBossDay) {
      validateQuizList(errors, `${prefix}.bossFight`, l.bossFight);
    }
    if (l.extraExercises) {
      validateQuizList(errors, `${prefix}.extra.review`, l.extraExercises.review);
      validateQuizList(errors, `${prefix}.extra.practice`, l.extraExercises.practice);
      validateQuizList(errors, `${prefix}.extra.challenge`, l.extraExercises.challenge);
    }
    validateSudoku(errors, `${prefix}.sudoku3x3`, l.sudoku3x3);
    validateSudoku(errors, `${prefix}.sudoku`, l.sudoku);
    validateMaze(errors, `${prefix}.coding`, l.coding);
    validateMemory(errors, `${prefix}.memory`, l.memory);
    validateSupermarket(errors, `${prefix}.supermarket`, l.supermarket);
  }

  if (errors.length > 0) {
    console.error(`\n[X] LESSON AUDIT FAILED (${errors.length} error(s)):`);
    errors.forEach(e => console.error(' - ' + e));
    process.exit(1);
  }

  console.log(`\n[v] LESSON AUDIT PASS! All ${lessons.length} lessons (Weeks 1-${WEEKS_META.length}) verified.`);
}

runAudit();
