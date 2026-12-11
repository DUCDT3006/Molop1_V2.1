/* ====================================
   Molop1 V3.0 - Mascot Astro (with Shop Equipment)
   ==================================== */
import { getState } from '../data/state.js';
import { SHOP_ITEMS } from '../data/shopItems.js';

const messages = [
  'Cố lên nào! 💪',
  'Tuyệt vời lắm! 🌟',
  'Astro tin bạn! 🚀',
  'Hãy tiếp tục nhé! ✨',
  'Giỏi quá đi! 🎉',
  'Bạn là ngôi sao! ⭐',
  'Thật siêu! 🏆',
  'Astro tự hào về bạn! 💖',
];

let mascotEl = null;
let bubbleVisible = false;

function getEquippedEmojis() {
  const state = getState();
  const hat = SHOP_ITEMS.find(i => i.id === state.equipped?.hat);
  const pet = SHOP_ITEMS.find(i => i.id === state.equipped?.pet);
  const badge = SHOP_ITEMS.find(i => i.id === state.equipped?.badge);
  return {
    avatar: hat ? hat.emoji : '🧑‍🚀',
    pet: pet ? pet.emoji : '',
    badge: badge ? badge.emoji : ''
  };
}

export function refreshMascot() {
  if (!mascotEl) return;
  const gear = getEquippedEmojis();
  const avatar = mascotEl.querySelector('#mascot-avatar');
  if (avatar) {
    avatar.innerHTML = `
      <span>${gear.avatar}</span>
      ${gear.pet ? `<span class="mascot-pet" title="Thú cưng">${gear.pet}</span>` : ''}
      ${gear.badge ? `<span class="mascot-badge" title="Huy hiệu">${gear.badge}</span>` : ''}
    `;
  }
}

export function renderMascot() {
  if (mascotEl && document.body.contains(mascotEl)) {
    refreshMascot();
    return;
  }

  mascotEl = document.createElement('div');
  mascotEl.className = 'mascot';
  mascotEl.innerHTML = `
    <div class="mascot-bubble hidden" id="mascot-bubble">
      ${messages[0]}
    </div>
    <div class="mascot-avatar" id="mascot-avatar"></div>
  `;
  document.body.appendChild(mascotEl);
  refreshMascot();

  const avatar = mascotEl.querySelector('#mascot-avatar');
  const bubble = mascotEl.querySelector('#mascot-bubble');

  avatar.addEventListener('click', () => {
    bubbleVisible = !bubbleVisible;
    if (bubbleVisible) {
      const msg = messages[Math.floor(Math.random() * messages.length)];
      bubble.textContent = msg;
      bubble.classList.remove('hidden');
    } else {
      bubble.classList.add('hidden');
    }
  });

  setTimeout(() => {
    if (!bubbleVisible && mascotEl && document.body.contains(mascotEl)) {
      const msg = messages[Math.floor(Math.random() * messages.length)];
      bubble.textContent = msg;
      bubble.classList.remove('hidden');
      bubbleVisible = true;
      setTimeout(() => {
        bubble.classList.add('hidden');
        bubbleVisible = false;
      }, 4000);
    }
  }, 5000);
}

export function showMascotMessage(msg) {
  if (!mascotEl) return;
  const bubble = mascotEl.querySelector('#mascot-bubble');
  if (bubble) {
    bubble.textContent = msg;
    bubble.classList.remove('hidden');
    bubbleVisible = true;
    setTimeout(() => {
      bubble.classList.add('hidden');
      bubbleVisible = false;
    }, 4000);
  }
}
