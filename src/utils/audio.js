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
    case 'playing': button.textContent = '🔊'; break; // Could be animated eq icon
    case 'missing': button.textContent = '❌'; break;
    case 'idle':
    default: button.textContent = '🔊'; break;
  }
}

function isGithubPagesHost() {
  return typeof window !== 'undefined' && window.location.hostname.endsWith('github.io');
}

export function stopTTS() {
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch {}
    currentAudio = null;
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
                  
  if (!ttsManifest[hash]) {
    console.error(`Missing TTS asset: ${hash} for text: "${text}"`);
    setButtonState(button, 'missing');
    
    // Only local dev allows fallback to /api/tts. Production strictly forbids it.
    if (!isGithubPagesHost()) {
      console.log("Local dev fallback to /api/tts...");
      const fallbackUrl = `/api/tts?text=${encodeURIComponent(cleanText)}`;
      const audio = new Audio(fallbackUrl);
      
      currentAudio = audio;
      currentButton = button;
      setButtonState(button, 'playing');
      
      audio.onended = () => setButtonState(button, 'idle');
      audio.onerror = () => setButtonState(button, 'missing');
      audio.play().catch(err => console.error("Fallback TTS failed", err));
    }
    return;
  }
  
  // Use the generated static MP3
  const url = `${baseUrl}tts/${hash}.mp3`;
  const audio = new Audio(url);
  
  currentAudio = audio;
  currentButton = button;
  setButtonState(button, 'playing');
  
  audio.onended = () => setButtonState(button, 'idle');
  audio.onerror = (e) => {
    console.error("Audio playback error:", e);
    setButtonState(button, 'missing');
  };
  
  // Play directly in click path
  audio.play().catch(e => {
    if (e.name === 'NotAllowedError') {
      console.warn('Autoplay blocked');
      setButtonState(button, 'idle');
    } else {
      console.error("Play blocked or failed:", e);
      setButtonState(button, 'missing');
    }
  });
}
