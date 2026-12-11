import{t as e}from"./index-BEsP4iej.js";import{r as t}from"./lessons-ClRy_RxX.js";import{f as n,s as r,x as i}from"./state-Bmz0-fhI.js";import{t as a}from"./lifecycle-tNuMOIG-.js";import{i as o,n as s,r as c,t as l}from"./sfx-EDdN1PJ0.js";import{t as u}from"./ttsTextRegistry-1tOQuBp5.js";function d(d,f){let{week:p,day:m}=f,h=t(p,m),g=r();if(!h){d.innerHTML=`<div style="padding:40px;text-align:center"><h2>Không tìm thấy bài học</h2></div>`;return}let{safeTimeout:_}=a(),v=[...h.memory].sort(()=>Math.random()-.5),y=[],b=new Set,x=0,S=v.length/2,C=!1,w=[`#6C63FF`,`#FF6B6B`,`#4ECDC4`,`#F1C40F`,`#2ECC71`,`#E74C3C`,`#9B59B6`,`#1ABC9C`];function T(e){return w[Math.floor((e-1)/2)%w.length]}function E(){d.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#daily/${p}/${m}')">←</button>
        <div class="title">🃏 Ghép cặp Trí nhớ</div>
        <div class="star-counter">⭐ ${g.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge practice">🎮 Thực hành - Memory</div>
        <div class="instruction-box">${u.MEMORY_INSTRUCTION} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(u.MEMORY_INSTRUCTION)}">🔊</button></div>

        <div class="memory-stats">
          <div class="memory-stat">
            <div class="stat-val">${x}</div>
            <div class="stat-label">Lượt lật</div>
          </div>
          <div class="memory-stat">
            <div class="stat-val">${b.size/2}/${S}</div>
            <div class="stat-label">Cặp đúng</div>
          </div>
        </div>

        <div class="memory-grid" id="memory-grid">
          ${v.map((e,t)=>{let n=y.includes(t)||b.has(e.id),r=b.has(e.id),i=`memory-card`;n&&(i+=` flipped`),r&&(i+=` matched`);let a=r?`border-color:${T(e.id)};box-shadow:0 0 12px ${T(e.id)}40;`:``;return`
              <div class="${i}" data-index="${t}" style="${r?a:``}">
                <div class="memory-card-inner">
                  <div class="memory-card-front">❓</div>
                  <div class="memory-card-back" style="${r?a:``}">${e.val}</div>
                </div>
              </div>
            `}).join(``)}
        </div>
      </div>
    `,d.querySelectorAll(`.memory-card`).forEach(e=>{e.addEventListener(`click`,()=>D(parseInt(e.dataset.index)))})}function D(e){if(C)return;let t=v[e];if(b.has(t.id)||y.includes(e)||y.length>=2)return;if(y.push(e),l(),y.length===1){E();return}x++,C=!0,E();let n=v[y[0]],r=v[y[1]];n.matchId===r.id&&r.matchId===n.id?(s(),_(()=>{b.add(n.id),b.add(r.id),y=[],C=!1,E(),b.size===v.length&&_(()=>O(),600)},500)):(o(),_(()=>{y=[],C=!1,E()},1200))}function O(){let e,t,r,a;x<=S+2?(e=`excellent`,t=`🌟`,r=`Trí nhớ siêu phàm!`,a=`⭐⭐⭐`):x<=S*2?(e=`good`,t=`👍`,r=`Trí nhớ tốt!`,a=`⭐⭐`):(e=`try`,t=`💪`,r=`Hoàn thành!`,a=`⭐`),n(p,m,`memory`,e),e===`excellent`&&i(),c(),d.innerHTML=`
      <div class="reward-screen" style="position:relative">
        <div class="reward-content">
          <div class="reward-emoji">${t}</div>
          <div class="reward-title">${r}</div>
          <div class="score-display">${S}/${S} cặp</div>
          <div class="reward-stars">${a}</div>
          <div class="reward-subtitle">Hoàn thành trong ${x} lượt lật</div>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
            <button class="btn btn-primary" onclick="navigateTo('#daily/${p}/${m}')">📋 Quay lại</button>
            <button class="btn btn-secondary" onclick="navigateTo('#memory/${p}/${m}')">🔄 Chơi lại</button>
          </div>
        </div>
      </div>
    `}E()}export{d as renderMemoryMatch};