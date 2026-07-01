import { hashSpeechText, normalizeForSpeech } from './speechText.js';

let currentAudio = null;

function isGithubPagesHost() {
  return typeof window !== 'undefined' && window.location.hostname.endsWith('github.io');
}

export function playTTS(text) {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }
  
  const cleanText = normalizeForSpeech(text);
  if (!cleanText) return;
  
  const hash = hashSpeechText(cleanText);
  // Base URL cho Github Pages là /Molop1_V2.1/
  // Vite import.meta.env.BASE_URL sẽ cung cấp prefix này nếu build đúng.
  const baseUrl = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL) 
                  ? import.meta.env.BASE_URL 
                  : '/Molop1_V2.1/';
                  
  const url = `${baseUrl}tts/${hash}.mp3`;
  const audio = new Audio(url);
  
  // Không cần chỉnh playbackRate nữa vì lúc generate bằng edge-tts đã để rate=-8%
  
  audio.play().catch(e => {
    console.error("Missing TTS asset or play blocked:", e);
    
    if (!isGithubPagesHost()) {
      console.log("Local dev fallback...");
      // Dev local có thể dùng /api/tts nếu cần (vite proxy)
      const fallbackAudio = new Audio(`/api/tts?text=${encodeURIComponent(cleanText)}`);
      fallbackAudio.play().catch(err => console.error(err));
      currentAudio = fallbackAudio;
    } else {
      console.error(`Missing TTS asset for hash: ${hash}. Không được gọi fallback trên production.`);
    }
  });
  
  currentAudio = audio;
}
