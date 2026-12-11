import{t as e}from"./index-BEsP4iej.js";import{r as t}from"./lessons-ClRy_RxX.js";import{f as n,s as r,x as i}from"./state-Bmz0-fhI.js";import{t as a}from"./lifecycle-tNuMOIG-.js";import{i as o,r as s,t as c}from"./sfx-EDdN1PJ0.js";function l(l,u){let{week:d,day:f}=u,p=t(d,f),m=r();if(!p){l.innerHTML=`<div style="padding:40px;text-align:center"><h2>Không tìm thấy bài học</h2></div>`;return}let{safeTimeout:h}=a(),g=p.supermarket,_={},v=``;function y(){let e=0;return g.items.forEach(t=>{_[t.id]&&(e+=t.price*_[t.id])}),e}function b(){return Object.values(_).reduce((e,t)=>e+t,0)}function x(){let e=g.rule;if(!e)return``;let t=y(),n=b(),r=g.budget-t;return e.exactItems&&n!==e.exactItems?`💡 Đề yêu cầu mua đúng ${e.exactItems} món (bé đang chọn ${n} món) nhé!`:e.minItems&&n<e.minItems?`💡 Đề yêu cầu mua ít nhất ${e.minItems} món (bé đang chọn ${n} món) nhé!`:e.exactBudget&&t!==g.budget?`💡 Bé cần chọn sao cho tổng vừa tròn ${g.budget} xu (hiện tại là ${t} xu) nhé!`:e.minChange&&r<e.minChange?`💡 Bé cần giữ lại ít nhất ${e.minChange} xu tiền thừa (hiện tại chỉ còn dư ${r} xu) nhé!`:``}function S(){return g.items.filter(e=>_[e.id]>0)}function C(){let t=y(),n=t>g.budget,r=S(),i=Object.values(_).reduce((e,t)=>e+t,0);l.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#daily/${d}/${f}')">←</button>
        <div class="title">🛒 Siêu thị Astro</div>
        <div class="star-counter">⭐ ${m.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge practice">🎮 Thực hành - Siêu thị</div>
        <div class="instruction-box">${g.instruction} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(g.instruction)}">🔊</button></div>

        <div class="budget-display ${n?`over-budget`:``}">
          💰 Ví tiền: <span class="budget-amount">${g.budget} xu</span>
          ${t>0?`<br><span style="font-size:0.95rem;color:${n?`var(--danger)`:`var(--text-muted)`}">Đã chọn: ${i} món | Đã chi: ${t} xu | Còn lại: ${g.budget-t} xu</span>`:``}
        </div>

        <div class="shop-grid">
          ${g.items.map(e=>{let t=_[e.id]||0;return`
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
                <span>${e.emoji} ${e.name} x${_[e.id]}</span>
                <span>${e.price*_[e.id]} xu</span>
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
          ${v?`<div id="shop-rule-msg" class="hint-box" style="display:block;text-align:center;margin-top:12px">${v}</div>`:``}
        `:``}
      </div>
    `,l.querySelectorAll(`.qty-btn`).forEach(e=>{e.addEventListener(`click`,()=>{c();let t=e.dataset.id,n=e.dataset.action;_[t]||(_[t]=0),n===`plus`?_[t]++:n===`minus`&&_[t]>0&&_[t]--,v=``,C()})});let a=l.querySelector(`#checkout-btn`);a&&a.addEventListener(`click`,()=>{let e=x();if(e){o(),v=e,C();return}c(),w()})}function w(){let e=y(),t=g.budget-e,r=new Set([t]);for(;r.size<4;){let e=t+(Math.floor(Math.random()*10)-5);e>=0&&e!==t&&r.add(e)}let a=[...r].sort(()=>Math.random()-.5);l.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#daily/${d}/${f}')">←</button>
        <div class="title">🛒 Thanh toán</div>
        <div class="star-counter">⭐ ${m.stars}</div>
      </div>
      <div class="game-container">
        <div class="game-card" style="text-align:center">
          <div style="font-size:1.2rem;margin-bottom:12px">
            💰 Em đưa <strong>${g.budget} xu</strong><br>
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
    `;let c=!1;l.querySelectorAll(`.quiz-option`).forEach(r=>{r.addEventListener(`click`,()=>{if(c)return;c=!0;let a=parseInt(r.dataset.val)===t;l.querySelectorAll(`.quiz-option`).forEach(e=>e.disabled=!0),a?(r.classList.add(`correct`),s(),h(()=>{n(d,f,`supermarket`,`excellent`),i(),T(e,t)},1e3)):(r.classList.add(`incorrect`),o(),l.querySelectorAll(`.quiz-option`).forEach(e=>{parseInt(e.dataset.val)===t&&e.classList.add(`correct`)}),h(()=>{n(d,f,`supermarket`,`good`),T(e,t)},1500))})})}function T(e,t){l.innerHTML=`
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
            <button class="btn btn-primary" onclick="navigateTo('#daily/${d}/${f}')">📋 Quay lại</button>
          </div>
        </div>
      </div>
    `}C()}export{l as renderSupermarket};