import{t as e}from"./index-Dk5ECIc7.js";import{a as t,c as n,i as r,n as i}from"./state-DJ1ESoyh.js";import{t as a}from"./lifecycle-tNuMOIG-.js";function o(o,s){let{week:c,day:l}=s,u=n(c,l),d=i();if(!u){o.innerHTML=`<div style="padding:40px;text-align:center"><h2>Không tìm thấy bài học</h2></div>`;return}let{safeTimeout:f}=a(),p=u.supermarket,m={};function h(){let e=0;return p.items.forEach(t=>{m[t.id]&&(e+=t.price*m[t.id])}),e}function g(){return p.items.filter(e=>m[e.id]>0)}function _(){let t=h(),n=t>p.budget,r=g(),i=Object.values(m).reduce((e,t)=>e+t,0);o.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#daily/${c}/${l}')">←</button>
        <div class="title">🛒 Siêu thị Astro</div>
        <div class="star-counter">⭐ ${d.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge practice">🎮 Thực hành - Siêu thị</div>
        <div class="instruction-box">${p.instruction} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(p.instruction)}">🔊</button></div>

        <div class="budget-display ${n?`over-budget`:``}">
          💰 Ví tiền: <span class="budget-amount">${p.budget} xu</span>
          ${t>0?`<br><span style="font-size:0.95rem;color:${n?`var(--danger)`:`var(--text-muted)`}">Đã chọn: ${i} món | Đã chi: ${t} xu | Còn lại: ${p.budget-t} xu</span>`:``}
        </div>

        <div class="shop-grid">
          ${p.items.map(e=>{let t=m[e.id]||0;return`
              <div class="shop-item">
                <span class="item-emoji">${e.emoji}</span>
                <div class="item-name">${e.name}</div>
                <div class="item-price">${e.price} xu</div>
                <div class="qty-control">
                  <button class="qty-btn" data-action="minus" data-id="${e.id}" ${t===0?`disabled style="opacity:0.3"`:``}>−</button>
                  <span class="qty-val">${t}</span>
                  <button class="qty-btn" data-action="plus" data-id="${e.id}">+</button>
                </div>
              </div>
            `}).join(``)}
        </div>

        ${r.length>0?`
          <div class="cart-panel">
            <h3>🛒 Giỏ hàng</h3>
            ${r.map(e=>`
              <div class="cart-item-row">
                <span>${e.emoji} ${e.name} x${m[e.id]}</span>
                <span>${e.price*m[e.id]} xu</span>
              </div>
            `).join(``)}
            <div class="cart-total ${n?`over-budget`:``}">
              <span>Tổng cộng:</span>
              <span style="color:${n?`var(--danger)`:`var(--warning)`}">${t} xu</span>
            </div>
            ${n?`<div style="color:var(--danger);text-align:center;margin-top:8px;font-size:0.9rem">⚠️ Vượt quá ngân sách!</div>`:``}
          </div>
          <div style="text-align:center;margin-top:16px">
            <button class="btn btn-success btn-lg" id="checkout-btn" ${n||t===0?`disabled`:``}>
              💳 Thanh toán
            </button>
          </div>
        `:``}
      </div>
    `,o.querySelectorAll(`.qty-btn`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.id,n=e.dataset.action;m[t]||(m[t]=0),n===`plus`?m[t]++:n===`minus`&&m[t]>0&&m[t]--,_()})});let a=o.querySelector(`#checkout-btn`);a&&a.addEventListener(`click`,()=>{v()})}function v(){let e=h(),n=p.budget-e,i=new Set([n]);for(;i.size<4;){let e=n+(Math.floor(Math.random()*10)-5);e>=0&&e!==n&&i.add(e)}let a=[...i].sort(()=>Math.random()-.5);o.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#daily/${c}/${l}')">←</button>
        <div class="title">🛒 Thanh toán</div>
        <div class="star-counter">⭐ ${d.stars}</div>
      </div>
      <div class="game-container">
        <div class="game-card" style="text-align:center">
          <div style="font-size:1.2rem;margin-bottom:12px">
            💰 Em đưa <strong>${p.budget} xu</strong><br>
            🛒 Tổng tiền hàng: <strong>${e} xu</strong>
          </div>
          <div class="question-text" style="margin:20px 0">
            Em được trả lại bao nhiêu xu? 🤔
          </div>
          <div class="quiz-options" id="change-options">
            ${a.map(e=>`
              <button class="quiz-option" data-val="${e}">${e} xu</button>
            `).join(``)}
          </div>
        </div>
      </div>
    `;let s=!1;o.querySelectorAll(`.quiz-option`).forEach(i=>{i.addEventListener(`click`,()=>{if(s)return;s=!0;let a=parseInt(i.dataset.val)===n;o.querySelectorAll(`.quiz-option`).forEach(e=>e.disabled=!0),a?(i.classList.add(`correct`),f(()=>{r(c,l,`supermarket`,`excellent`),t(),y(e,n)},1e3)):(i.classList.add(`incorrect`),o.querySelectorAll(`.quiz-option`).forEach(e=>{parseInt(e.dataset.val)===n&&e.classList.add(`correct`)}),f(()=>{r(c,l,`supermarket`,`good`),y(e,n)},1500))})})}function y(e,t){o.innerHTML=`
      <div class="reward-screen" style="position:relative">
        <div class="reward-content">
          <div class="reward-emoji">🛍️</div>
          <div class="reward-title">Mua sắm thành công!</div>
          <div style="font-size:1.1rem;color:var(--text-muted);margin:12px 0">
            Đã chi: ${e} xu | Tiền thối: ${t} xu
          </div>
          <div class="reward-stars">⭐⭐⭐</div>
          <div class="reward-subtitle">Bạn là nhà mua sắm thông minh!</div>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
            <button class="btn btn-primary" onclick="navigateTo('#daily/${c}/${l}')">📋 Quay lại</button>
          </div>
        </div>
      </div>
    `}_()}export{o as renderSupermarket};