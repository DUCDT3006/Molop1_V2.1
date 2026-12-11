/* ====================================
   Molop1 V3.0 - Astro Shop (#shop)
   Đổi sao ⭐ lấy trang phục, thú cưng & huy hiệu cho Astro
   ==================================== */
import { SHOP_ITEMS } from '../data/shopItems.js';
import { getState, buyShopItem, equipShopItem } from '../data/state.js';
import { refreshMascot } from './Mascot.js';
import { playClick, playVictory, playWrong } from '../utils/sfx.js';

export function renderAstroShop(container) {
  let activeCat = 'all';
  let statusMsg = '';

  function render() {
    const state = getState();
    const filtered = activeCat === 'all' ? SHOP_ITEMS : SHOP_ITEMS.filter(i => i.category === activeCat);
    const tabs = [
      { id: 'all', label: 'Tất cả' },
      { id: 'hat', label: 'Ngoại hình' },
      { id: 'pet', label: 'Thú cưng' },
      { id: 'badge', label: 'Huy hiệu' }
    ];

    container.innerHTML = `
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#dashboard')">←</button>
        <div class="title">🛍️ Cửa hàng Astro</div>
        <div class="star-counter">⭐ ${state.stars}</div>
      </div>
      <div class="game-container">
        <div class="instruction-box">
          Dùng số sao ⭐ bé kiếm được để mở khóa ngoại hình, thú cưng và huy hiệu cho người bạn Astro nhé!
        </div>

        ${statusMsg ? `<div class="hint-box" style="display:block;text-align:center;margin-bottom:16px">${statusMsg}</div>` : ''}

        <div class="shop-tabs">
          ${tabs.map(t => `<button class="btn btn-sm ${activeCat === t.id ? 'btn-primary' : 'btn-ghost'}" data-cat="${t.id}">${t.label}</button>`).join('')}
        </div>

        <div class="shop-grid-astro">
          ${filtered.map(item => {
            const owned = state.ownedItems.includes(item.id);
            const equipped = state.equipped[item.category] === item.id;
            const canAfford = state.stars >= item.price;

            let actionBtn;
            if (equipped) {
              actionBtn = `<button class="btn btn-sm btn-success" data-equip="${item.id}">✅ Đang dùng</button>`;
            } else if (owned) {
              actionBtn = `<button class="btn btn-sm btn-primary" data-equip="${item.id}">✨ Trang bị</button>`;
            } else {
              actionBtn = `<button class="btn btn-sm ${canAfford ? 'btn-secondary' : 'btn-ghost'}" data-buy="${item.id}">⭐ Đổi ${item.price} sao</button>`;
            }

            return `
              <div class="shop-card ${equipped ? 'equipped' : ''}">
                <div class="shop-card-emoji">${item.emoji}</div>
                <div class="shop-card-name">${item.name}</div>
                <div class="shop-card-desc">${item.desc}</div>
                <div style="margin-top:auto;padding-top:12px">${actionBtn}</div>
              </div>`;
          }).join('')}
        </div>
      </div>`;

    container.querySelectorAll('[data-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        playClick();
        activeCat = btn.dataset.cat;
        statusMsg = '';
        render();
      });
    });

    container.querySelectorAll('[data-buy]').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = SHOP_ITEMS.find(i => i.id === btn.dataset.buy);
        if (!item) return;
        const res = buyShopItem(item);
        if (res.ok) {
          playVictory();
          statusMsg = `🎉 Đã mở khóa và trang bị "${item.name}" cho Astro!`;
          refreshMascot();
        } else {
          playWrong();
          statusMsg = `⭐ Bé cần ${item.price} sao để đổi "${item.name}" (hiện có ${res.state.stars} sao).`;
        }
        render();
      });
    });

    container.querySelectorAll('[data-equip]').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = SHOP_ITEMS.find(i => i.id === btn.dataset.equip);
        if (!item) return;
        playClick();
        equipShopItem(item);
        refreshMascot();
        statusMsg = `✨ Đã cập nhật trang bị "${item.name}" cho Astro!`;
        render();
      });
    });
  }

  render();
}
