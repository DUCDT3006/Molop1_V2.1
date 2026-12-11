import{n as e,r as t,s as n}from"./state-Bmz0-fhI.js";import{i as r,r as i,t as a}from"./sfx-EDdN1PJ0.js";import{refreshMascot as o,t as s}from"./Mascot-zQFLGMo0.js";function c(c){let l=`all`,u=``;function d(){let f=n(),p=l===`all`?s:s.filter(e=>e.category===l);c.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#dashboard')">←</button>
        <div class="title">🛍️ Cửa hàng Astro</div>
        <div class="star-counter">⭐ ${f.stars}</div>
      </div>
      <div class="game-container">
        <div class="instruction-box">
          Dùng số sao ⭐ bé kiếm được để mở khóa ngoại hình, thú cưng và huy hiệu cho người bạn Astro nhé!
        </div>

        ${u?`<div class="hint-box" style="display:block;text-align:center;margin-bottom:16px">${u}</div>`:``}

        <div class="shop-tabs">
          ${[{id:`all`,label:`Tất cả`},{id:`hat`,label:`Ngoại hình`},{id:`pet`,label:`Thú cưng`},{id:`badge`,label:`Huy hiệu`}].map(e=>`<button class="btn btn-sm ${l===e.id?`btn-primary`:`btn-ghost`}" data-cat="${e.id}">${e.label}</button>`).join(``)}
        </div>

        <div class="shop-grid-astro">
          ${p.map(e=>{let t=f.ownedItems.includes(e.id),n=f.equipped[e.category]===e.id,r=f.stars>=e.price,i;return i=n?`<button class="btn btn-sm btn-success" data-equip="${e.id}">✅ Đang dùng</button>`:t?`<button class="btn btn-sm btn-primary" data-equip="${e.id}">✨ Trang bị</button>`:`<button class="btn btn-sm ${r?`btn-secondary`:`btn-ghost`}" data-buy="${e.id}">⭐ Đổi ${e.price} sao</button>`,`
              <div class="shop-card ${n?`equipped`:``}">
                <div class="shop-card-emoji">${e.emoji}</div>
                <div class="shop-card-name">${e.name}</div>
                <div class="shop-card-desc">${e.desc}</div>
                <div style="margin-top:auto;padding-top:12px">${i}</div>
              </div>`}).join(``)}
        </div>
      </div>`,c.querySelectorAll(`[data-cat]`).forEach(e=>{e.addEventListener(`click`,()=>{a(),l=e.dataset.cat,u=``,d()})}),c.querySelectorAll(`[data-buy]`).forEach(t=>{t.addEventListener(`click`,()=>{let n=s.find(e=>e.id===t.dataset.buy);if(!n)return;let a=e(n);a.ok?(i(),u=`🎉 Đã mở khóa và trang bị "${n.name}" cho Astro!`,o()):(r(),u=`⭐ Bé cần ${n.price} sao để đổi "${n.name}" (hiện có ${a.state.stars} sao).`),d()})}),c.querySelectorAll(`[data-equip]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=s.find(t=>t.id===e.dataset.equip);n&&(a(),t(n),o(),u=`✨ Đã cập nhật trang bị "${n.name}" cho Astro!`,d())})})}d()}export{c as renderAstroShop};