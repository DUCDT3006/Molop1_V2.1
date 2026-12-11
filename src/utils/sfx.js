import { getState } from '../data/state.js';

let audioCtx = null;

function getContext() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freqStart, freqEnd, durationSec, gainPeak = 0.08, delaySec = 0, type = 'sine') {
  try {
    if (getState().sfxEnabled === false) return;
    const ctx = getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd && freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(freqEnd, now + durationSec);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  } catch {
    // Ignore audio context restrictions in headless/restricted environments
  }
}

export function playClick() {
  playTone(520, 620, 0.055, 0.07, 0, 'sine');
}

export function playCorrect() {
  playTone(523.25, 523.25, 0.11, 0.08, 0, 'triangle');
  playTone(659.25, 659.25, 0.11, 0.08, 0.09, 'triangle');
  playTone(783.99, 783.99, 0.16, 0.09, 0.18, 'triangle');
}

export function playWrong() {
  playTone(280, 210, 0.18, 0.08, 0, 'sine');
}

export function playVictory() {
  playTone(523.25, 523.25, 0.11, 0.09, 0, 'triangle');
  playTone(659.25, 659.25, 0.11, 0.09, 0.1, 'triangle');
  playTone(783.99, 783.99, 0.11, 0.09, 0.2, 'triangle');
  playTone(1046.5, 1046.5, 0.28, 0.1, 0.3, 'triangle');
}
