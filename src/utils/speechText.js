// src/utils/speechText.js

// cyrb53 (c) 2018 bryc (github.com/bryc). License: Public domain.
// A fast, simple, and 53-bit string hash function.
export function cyrb53(str, seed = 0) {
    let h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
    for (let i = 0, ch; i < str.length; i++) {
        ch = str.charCodeAt(i);
        h1 = Math.imul(h1 ^ ch, 2654435761);
        h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507);
    h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507);
    h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}

export function hashSpeechText(text) {
    return cyrb53(text).toString(16);
}

const cp1252ReverseMap = {
  0x20AC: 0x80, 0x201A: 0x82, 0x0192: 0x83, 0x201E: 0x84,
  0x2026: 0x85, 0x2020: 0x86, 0x2021: 0x87, 0x02C6: 0x88,
  0x2030: 0x89, 0x0160: 0x8A, 0x2039: 0x8B, 0x0152: 0x8C,
  0x017D: 0x8E, 0x2018: 0x91, 0x2019: 0x92, 0x201C: 0x93,
  0x201D: 0x94, 0x2022: 0x95, 0x2013: 0x96, 0x2014: 0x97,
  0x02DC: 0x98, 0x2122: 0x99, 0x0161: 0x9A, 0x203A: 0x9B,
  0x0153: 0x9C, 0x017E: 0x9E, 0x0178: 0x9F,
};

export function repairMojibake(text) {
  const value = String(text || '');

  try {
    const bytes = [];
    for (const char of value) {
      const code = char.charCodeAt(0);
      if (code <= 0xff) bytes.push(code);
      else if (cp1252ReverseMap[code]) bytes.push(cp1252ReverseMap[code]);
      else return value;
    }

    // eslint-disable-next-line no-undef
    const decoded = typeof TextDecoder !== 'undefined' 
        ? new TextDecoder('utf-8', { fatal: false }).decode(new Uint8Array(bytes))
        : value; // Fallback if TextDecoder not available (e.g. very old node/browser)
    return decoded.includes('\uFFFD') ? value : decoded;
  } catch {
    return value;
  }
}

export function normalizeForSpeech(text) {
  return repairMojibake(text)
    .replace(/<[^>]*>?/gm, '') // Strip HTML tags first
    .replace(/\bemoji\b/gi, ' biểu tượng ')
    .replace(/\bAstro\b/g, ' át trô ')
    .replace(/\bBoss Fight\b/gi, ' thử thách cuối tuần ')
    .replace(/\bCoding\b/gi, ' lập trình ')
    .replace(/\bMemory Match\b/gi, ' ghép thẻ nhớ ')
    .replace(/\bSudoku\b/gi, ' su đô ku ')
    .replace(/\bHSG\b/g, ' học sinh giỏi ')
    .replace(/\bSGK\b/g, ' sách giáo khoa ')
    .replace(/[\u{1F000}-\u{1FAFF}]/gu, ' ')
    .replace(/[\u{2600}-\u{27BF}]/gu, ' ')
    .replace(/[★☆✓✔✕✖→←↑↓↔↵]/g, ' ')
    .replace(/[=]/g, ' bằng ')
    .replace(/[+]/g, ' cộng ')
    .replace(/[-]/g, ' trừ ')
    .replace(/[<>]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 200);
}

export function escapeSpeechAttr(text) {
  if (!text || typeof text !== 'string') return '';
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
