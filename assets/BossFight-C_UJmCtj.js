import{t as e}from"./index-Dk5ECIc7.js";import{a as t,c as n,i as r,n as i,o as a,s as o}from"./state-DJ1ESoyh.js";import{t as s}from"./lifecycle-tNuMOIG-.js";function c(c,l){let{week:u,day:d}=l,f=n(u,d||5),p=i();if(!f||!f.isBossDay){c.innerHTML=`<div class="boss-fight-container" style="padding-top:100px">
      <div class="boss-display">🔒</div><h2>Boss Fight chưa sẵn sàng</h2>
      <p style="color:var(--text-muted);margin:12px 0">Hoàn thành các bài học trong tuần để mở khóa!</p>
      <button class="btn btn-primary" onclick="navigateTo('#dashboard')">🏠 Về trang chủ</button></div>`;return}let{safeTimeout:m}=s(),h=f.bossFight,g=0,_=0,v=null,y=100,b=100/h.length;function x(){c.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#dashboard')">←</button>
        <div class="title">🛡️ Boss Fight</div>
        <div class="star-counter">⭐ ${p.stars}</div>
      </div>
      <div class="boss-fight-container">
        <div style="animation: bossEntrance 1s ease">
          <h2 style="color:var(--secondary);margin-bottom:8px">⚔️ Đại chiến Boss Tuần ${u}!</h2>
          <p style="color:var(--text-muted);margin-bottom:24px">Trả lời đúng để đánh bại ${f.bossName}!</p>
          <div class="boss-display">${f.bossEmoji}</div>
          <h3 style="margin:12px 0">${f.bossName}</h3>
          <div class="boss-hp-bar"><div class="boss-hp-fill" style="width:100%"></div></div>
          <p style="color:var(--danger);font-weight:700">HP: 100%</p>
        </div>
        <button class="btn btn-secondary btn-lg" id="start-boss" style="margin-top:24px">⚔️ Bắt đầu chiến đấu!</button>
      </div>`,c.querySelector(`#start-boss`).addEventListener(`click`,S)}function S(){let t=h[g];v=null,c.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#dashboard')">←</button>
        <div class="title">⚔️ Boss Fight - Câu ${g+1}/${h.length}</div>
        <div class="star-counter">⭐ ${p.stars}</div>
      </div>
      <div class="boss-fight-container">
        <div style="display:flex;align-items:center;justify-content:center;gap:20px;margin-bottom:16px">
          <div style="font-size:3rem">${f.bossEmoji}</div>
          <div style="flex:1;max-width:300px">
            <div style="font-size:0.85rem;color:var(--text-muted);margin-bottom:4px">${f.bossName} - HP</div>
            <div class="boss-hp-bar"><div class="boss-hp-fill" id="boss-hp" style="width:${y}%"></div></div>
            <div style="font-size:0.85rem;color:var(--danger);font-weight:700">${Math.round(y)}%</div>
          </div>
        </div>
        <div class="boss-score">Điểm: ${_}/${h.length}</div>
        <div class="game-card" style="text-align:left">
          <div class="question-counter">Câu ${g+1} / ${h.length}</div>
          <div class="progress-bar" style="margin-bottom:16px">
            <div class="progress-bar-fill" style="width:${g/h.length*100}%"></div>
          </div>
          <div class="question-text">${t.text} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(t.text)}">🔊</button></div>
          <div class="quiz-options">
            ${t.options.map(e=>`<button class="quiz-option" data-val="${e}">${e}</button>`).join(``)}
          </div>
          <div style="text-align:center;margin-top:16px">
            <button class="btn btn-success btn-lg" id="confirm-btn" disabled>✅ Xác nhận</button>
          </div>
        </div>
      </div>`;let n=c.querySelectorAll(`.quiz-option`),r=c.querySelector(`#confirm-btn`);n.forEach(e=>{e.addEventListener(`click`,()=>{n.forEach(e=>e.classList.remove(`selected`)),e.classList.add(`selected`),v=e.dataset.val,r.disabled=!1})}),r.addEventListener(`click`,()=>{if(v===null)return;let e=String(v)===String(t.answer);if(n.forEach(n=>{n.disabled=!0,String(n.dataset.val)===String(t.answer)&&n.classList.add(`correct`),n.classList.contains(`selected`)&&!e&&n.classList.add(`incorrect`)}),r.disabled=!0,e){_++,y=Math.max(0,y-b);let e=c.querySelector(`#boss-hp`);e&&(e.style.width=`${y}%`)}m(()=>{g++,g<h.length?S():C()},1300)})}function C(){let e=_,n=h.length,i=Math.ceil(n*.6),s=Math.ceil(n*.9),l=e>=i,p=o(u+1).length>0;l&&p&&a(u+1),l&&t();let m;m=e>=s?`excellent`:l?`good`:`try`,r(u,d||5,`boss`,m);let g=p?`Đã đánh bại ${f.bossName}! Tuần ${u+1} đã mở khóa!`:`Đã đánh bại ${f.bossName}! Bạn đã hoàn thành xuất sắc Tuần ${u}!`;c.innerHTML=`
      <div class="reward-screen" style="position:relative"><div class="reward-content">
        <div class="reward-emoji">${l?`🏆`:`💪`}</div>
        <div class="reward-title">${l?`Chiến thắng! 🎉`:`Cố gắng thêm nào!`}</div>
        <div class="score-display">${e}/${n}</div>
        <div class="reward-stars">${l?`⭐⭐⭐`:`⭐`}</div>
        <div class="reward-subtitle">${l?g:`Hãy ôn lại bài và thử lại nhé!`}</div>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:8px">
          <button class="btn btn-primary" onclick="navigateTo('#dashboard')">🏠 Về trang chủ</button>
          ${l?``:`<button class="btn btn-secondary" onclick="navigateTo('#boss/${u}/${d||5}')">🔄 Thử lại</button>`}
        </div>
      </div></div>`}x()}export{c as renderBossFight};