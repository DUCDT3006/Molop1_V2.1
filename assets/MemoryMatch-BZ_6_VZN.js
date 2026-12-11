import{t as e}from"./index-Dk5ECIc7.js";import{a as t,c as n,i as r,n as i}from"./state-DJ1ESoyh.js";import{t as a}from"./lifecycle-tNuMOIG-.js";import{t as o}from"./ttsTextRegistry-1tOQuBp5.js";function s(s,c){let{week:l,day:u}=c,d=n(l,u),f=i();if(!d){s.innerHTML=`<div style="padding:40px;text-align:center"><h2>Không tìm thấy bài học</h2></div>`;return}let{safeTimeout:p}=a(),m=[...d.memory].sort(()=>Math.random()-.5),h=[],g=new Set,_=0,v=m.length/2,y=!1,b=[`#6C63FF`,`#FF6B6B`,`#4ECDC4`,`#F1C40F`,`#2ECC71`,`#E74C3C`,`#9B59B6`,`#1ABC9C`];function x(e){return b[Math.floor((e-1)/2)%b.length]}function S(){s.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#daily/${l}/${u}')">←</button>
        <div class="title">🃏 Ghép cặp Trí nhớ</div>
        <div class="star-counter">⭐ ${f.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge practice">🎮 Thực hành - Memory</div>
        <div class="instruction-box">${o.MEMORY_INSTRUCTION} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(o.MEMORY_INSTRUCTION)}">🔊</button></div>

        <div class="memory-stats">
          <div class="memory-stat">
            <div class="stat-val">${_}</div>
            <div class="stat-label">Lượt lật</div>
          </div>
          <div class="memory-stat">
            <div class="stat-val">${g.size/2}/${v}</div>
            <div class="stat-label">Cặp đúng</div>
          </div>
        </div>

        <div class="memory-grid" id="memory-grid">
          ${m.map((e,t)=>{let n=h.includes(t)||g.has(e.id),r=g.has(e.id),i=`memory-card`;n&&(i+=` flipped`),r&&(i+=` matched`);let a=r?`border-color:${x(e.id)};box-shadow:0 0 12px ${x(e.id)}40;`:``;return`
              <div class="${i}" data-index="${t}" style="${r?a:``}">
                <div class="memory-card-inner">
                  <div class="memory-card-front">❓</div>
                  <div class="memory-card-back" style="${r?a:``}">${e.val}</div>
                </div>
              </div>
            `}).join(``)}
        </div>
      </div>
    `,s.querySelectorAll(`.memory-card`).forEach(e=>{e.addEventListener(`click`,()=>C(parseInt(e.dataset.index)))})}function C(e){if(y)return;let t=m[e];if(g.has(t.id)||h.includes(e)||h.length>=2)return;if(h.push(e),h.length===1){S();return}_++,y=!0,S();let n=m[h[0]],r=m[h[1]];n.matchId===r.id&&r.matchId===n.id?p(()=>{g.add(n.id),g.add(r.id),h=[],y=!1,S(),g.size===m.length&&p(()=>w(),600)},500):p(()=>{h=[],y=!1,S()},1200)}function w(){let e,n,i,a;_<=v+2?(e=`excellent`,n=`🌟`,i=`Trí nhớ siêu phàm!`,a=`⭐⭐⭐`):_<=v*2?(e=`good`,n=`👍`,i=`Trí nhớ tốt!`,a=`⭐⭐`):(e=`try`,n=`💪`,i=`Hoàn thành!`,a=`⭐`),r(l,u,`memory`,e),e===`excellent`&&t(),s.innerHTML=`
      <div class="reward-screen" style="position:relative">
        <div class="reward-content">
          <div class="reward-emoji">${n}</div>
          <div class="reward-title">${i}</div>
          <div class="score-display">${v}/${v} cặp</div>
          <div class="reward-stars">${a}</div>
          <div class="reward-subtitle">Hoàn thành trong ${_} lượt lật</div>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
            <button class="btn btn-primary" onclick="navigateTo('#daily/${l}/${u}')">📋 Quay lại</button>
            <button class="btn btn-secondary" onclick="navigateTo('#memory/${l}/${u}')">🔄 Chơi lại</button>
          </div>
        </div>
      </div>
    `}S()}export{s as renderMemoryMatch};