import { hashSpeechText, normalizeForSpeech } from './speechText.js';
import { ttsManifest } from '../data/ttsManifest.js';

let currentAudio = null;
let currentButton = null;

function setButtonState(button, state) {
  if (!button) return;
  button.classList.remove('loading', 'playing', 'missing');
  if (state !== 'idle') {
    button.classList.add(state);
  }

  switch (state) {
    case 'loading': button.textContent = '⏳'; break;
    case 'playing': button.textContent = '🔊'; break;
    case 'missing': button.textContent = '❌'; break;
    case 'idle':
    default: button.textContent = '🔊'; break;
  }
}

function isGithubPagesHost() {
  return typeof window !== 'undefined' && window.location.hostname.endsWith('github.io');
}

function speakWithBrowserFallback(cleanText, button) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance === 'undefined') {
    return false;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new window.SpeechSynthesisUtterance(cleanText);
    const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
    const viVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('vi'));
    if (viVoice) utterance.voice = viVoice;
    utterance.lang = 'vi-VN';
    utterance.rate = 0.92;
    utterance.pitch = 1.05;

    currentButton = button;
    setButtonState(button, 'playing');

    utterance.onend = () => {
      if (currentButton === button) {
        setButtonState(button, 'idle');
        currentButton = null;
      }
    };
    utterance.onerror = () => {
      if (currentButton === button) {
        setButtonState(button, 'idle');
        currentButton = null;
      }
    };

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

export function stopTTS() {
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch {}
    currentAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {}
  }
  if (currentButton) {
    setButtonState(currentButton, 'idle');
    currentButton = null;
  }
}

export function playTTS(text, button = null) {
  stopTTS();

  const cleanText = normalizeForSpeech(text);
  if (!cleanText) return;

  const hash = hashSpeechText(cleanText);
  const baseUrl = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL)
    ? import.meta.env.BASE_URL
    : '/Molop1_V2.1/';

  // Tier 1: Static pre-generated MP3
  if (ttsManifest[hash]) {
    const url = `${baseUrl}tts/${hash}.mp3`;
    const audio = new Audio(url);

    currentAudio = audio;
    currentButton = button;
    setButtonState(button, 'playing');

    audio.onended = () => setButtonState(button, 'idle');
    audio.onerror = () => {
      if (!speakWithBrowserFallback(cleanText, button)) {
        setButtonState(button, 'missing');
      }
    };

    audio.play().catch(e => {
      if (e.name === 'NotAllowedError') {
        setButtonState(button, 'idle');
      } else if (!speakWithBrowserFallback(cleanText, button)) {
        setButtonState(button, 'missing');
      }
    });
    return;
  }

  // Tier 2: Web Speech API fallback (used for Weeks 2-4 & procedural endless questions)
  if (speakWithBrowserFallback(cleanText, button)) {
    return;
  }

  // Tier 3: Local dev proxy fallback
  if (!isGithubPagesHost()) {
    const fallbackUrl = `/api/tts?text=${encodeURIComponent(cleanText)}`;
    const audio = new Audio(fallbackUrl);

    currentAudio = audio;
    currentButton = button;
    setButtonState(button, 'playing');

    audio.onended = () => setButtonState(button, 'idle');
    audio.onerror = () => setButtonState(button, 'missing');
    audio.play().catch(() => setButtonState(button, 'missing'));
    return;
  }

  setButtonState(button, 'missing');
}
