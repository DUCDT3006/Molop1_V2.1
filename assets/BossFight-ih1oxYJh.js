import{t as e}from"./index-C5MmFDvj.js";import{n as t,r as n}from"./lessons-ClRy_RxX.js";import{C as r,f as i,m as a,s as o,x as s}from"./state-Bmz0-fhI.js";import{t as c}from"./lifecycle-tNuMOIG-.js";import{i as l,n as u,r as d,t as f}from"./sfx-EDdN1PJ0.js";import{t as p}from"./keyboard-CDmwKm0v.js";function m(m,h){let{week:g,day:_}=h,v=n(g,_||5),y=o();if(!v||!v.isBossDay){m.innerHTML=`<div class="boss-fight-container" style="padding-top:100px">
      <div class="boss-display">🔒</div><h2>Boss Fight chưa sẵn sàng</h2>
      <p style="color:var(--text-muted);margin:12px 0">Hoàn thành các bài học trong tuần để mở khóa!</p>
      <button class="btn btn-primary" onclick="navigateTo('#dashboard')">🏠 Về trang chủ</button></div>`;return}let b=null,{safeTimeout:x}=c(()=>{b&&=(b(),null)}),S=v.bossFight,C=0,w=0,T=null,E=100,D=100/S.length;function O(){m.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#dashboard')">←</button>
        <div class="title">🛡️ Boss Fight</div>
        <div class="star-counter">⭐ ${y.stars}</div>
      </div>
      <div class="boss-fight-container">
        <div style="animation: bossEntrance 1s ease">
          <h2 style="color:var(--secondary);margin-bottom:8px">⚔️ Đại chiến Boss Tuần ${g}!</h2>
          <p style="color:var(--text-muted);margin-bottom:24px">Trả lời đúng để đánh bại ${v.bossName}!</p>
          <div class="boss-display">${v.bossEmoji}</div>
          <h3 style="margin:12px 0">${v.bossName}</h3>
          <div class="boss-hp-bar"><div class="boss-hp-fill" style="width:100%"></div></div>
          <p style="color:var(--danger);font-weight:700">HP: 100%</p>
        </div>
        <button class="btn btn-secondary btn-lg" id="start-boss" style="margin-top:24px">⚔️ Bắt đầu chiến đấu!</button>
      </div>`,m.querySelector(`#start-boss`).addEventListener(`click`,()=>{f(),k()})}function k(){b&&=(b(),null);let t=S[C];T=null,m.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#dashboard')">←</button>
        <div class="title">⚔️ Boss Fight - Câu ${C+1}/${S.length}</div>
        <div class="star-counter">⭐ ${y.stars}</div>
      </div>
      <div class="boss-fight-container">
        <div style="display:flex;align-items:center;justify-content:center;gap:20px;margin-bottom:16px">
          <div style="font-size:3rem">${v.bossEmoji}</div>
          <div style="flex:1;max-width:300px">
            <div style="font-size:0.85rem;color:var(--text-muted);margin-bottom:4px">${v.bossName} - HP</div>
            <div class="boss-hp-bar"><div class="boss-hp-fill" id="boss-hp" style="width:${E}%"></div></div>
            <div style="font-size:0.85rem;color:var(--danger);font-weight:700">${Math.round(E)}%</div>
          </div>
        </div>
        <div class="boss-score">Điểm: ${w}/${S.length}</div>
        <div class="game-card" style="text-align:left">
          <div class="question-counter">Câu ${C+1} / ${S.length}</div>
          <div class="progress-bar" style="margin-bottom:16px">
            <div class="progress-bar-fill" style="width:${C/S.length*100}%"></div>
          </div>
          <div class="question-text">${t.text} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(t.text)}">🔊</button></div>
          <div class="quiz-options">
            ${t.options.map(e=>`<button class="quiz-option" data-val="${e}">${e}</button>`).join(``)}
          </div>
          <div style="text-align:center;margin-top:16px">
            <button class="btn btn-success btn-lg" id="confirm-btn" disabled>✅ Xác nhận</button>
          </div>
        </div>
      </div>`;let n=m.querySelectorAll(`.quiz-option`),r=m.querySelector(`#confirm-btn`),i=e=>{f(),n.forEach(e=>e.classList.remove(`selected`)),e.classList.add(`selected`),T=e.dataset.val,r.disabled=!1},o=()=>{if(T===null)return;let e=String(T)===String(t.answer);if(n.forEach(n=>{n.disabled=!0,String(n.dataset.val)===String(t.answer)&&n.classList.add(`correct`),n.classList.contains(`selected`)&&!e&&n.classList.add(`incorrect`)}),r.disabled=!0,e){w++,u(),E=Math.max(0,E-D);let e=m.querySelector(`#boss-hp`);e&&(e.style.width=`${E}%`)}else l(),a({text:t.text,answer:t.answer,options:t.options,source:`Boss Tuần ${g}`,week:g,day:_||5});x(()=>{C++,C<S.length?k():A()},1300)};n.forEach(e=>e.addEventListener(`click`,()=>i(e))),r.addEventListener(`click`,o),b=p(m,(e,t)=>i(t),o)}function A(){b&&=(b(),null);let e=w,n=S.length,a=Math.ceil(n*.6),o=Math.ceil(n*.9),c=e>=a,l=t(g+1).length>0;c&&l&&r(g+1),c&&s(),d();let u;u=e>=o?`excellent`:c?`good`:`try`,i(g,_||5,`boss`,u);let f=l?`Đã đánh bại ${v.bossName}! Tuần ${g+1} đã mở khóa!`:`Đã đánh bại ${v.bossName}! Bạn đã hoàn thành xuất sắc Tuần ${g}!`;m.innerHTML=`
      <div class="reward-screen" style="position:relative"><div class="reward-content">
        <div class="reward-emoji">${c?`🏆`:`💪`}</div>
        <div class="reward-title">${c?`Chiến thắng! 🎉`:`Cố gắng thêm nào!`}</div>
        <div class="score-display">${e}/${n}</div>
        <div class="reward-stars">${c?`⭐⭐⭐`:`⭐`}</div>
        <div class="reward-subtitle">${c?f:`Hãy ôn lại bài và thử lại nhé!`}</div>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:8px">
          <button class="btn btn-primary" onclick="navigateTo('#dashboard')">🏠 Về trang chủ</button>
          ${c?``:`<button class="btn btn-secondary" onclick="navigateTo('#boss/${g}/${_||5}')">🔄 Thử lại</button>`}
        </div>
      </div></div>`}O()}export{m as renderBossFight};