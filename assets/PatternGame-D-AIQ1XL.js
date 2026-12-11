import{t as e}from"./index-Dk5ECIc7.js";import{a as t,c as n,i as r,n as i}from"./state-DJ1ESoyh.js";import{t as a}from"./lifecycle-tNuMOIG-.js";function o(o,s){let{week:c,day:l}=s,u=n(c,l),d=i();if(!u||!u.patterns){o.innerHTML=`<div style="padding:40px;text-align:center"><h2>Không tìm thấy bài học</h2><button class="btn btn-primary" onclick="navigateTo('#daily/`+c+`/`+l+`')">Quay lại</button></div>`;return}let{safeTimeout:f}=a(),p=u.patterns,m=0,h=0,g=null,_=!1;function v(){let t=p[m];g=null,_=!1;let n=``;t.type===`number`?n=`<div class="pattern-sequence number-seq">
        ${t.sequence.map((e,t)=>e===`?`?`<div class="pattern-item pattern-blank">❓</div>`:`<div class="pattern-item">${e}</div>`).join(`<div class="pattern-arrow">→</div>`)}
      </div>`:(t.type===`shape`||t.type===`color`)&&(n=`<div class="pattern-sequence shape-seq">
        ${t.sequence.map((e,t)=>e===`?`?`<div class="pattern-item pattern-blank">❓</div>`:`<div class="pattern-item pattern-emoji">${e}</div>`).join(``)}
      </div>`);let r=`⭐`.repeat(Math.min(m+1,5));o.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#daily/${c}/${l}')">←</button>
        <div class="title">🔢 Tìm Quy luật</div>
        <div class="star-counter">⭐ ${d.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge practice">🎮 Thực hành - Tìm Quy luật</div>
        <div class="game-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <div class="question-counter">Câu ${m+1} / ${p.length}</div>
            <div style="font-size:0.8rem;color:var(--warning)">${r}</div>
          </div>
          <div class="progress-bar" style="margin-bottom:16px">
            <div class="progress-bar-fill" style="width:${m/p.length*100}%"></div>
          </div>

          <div class="question-text">${t.text} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(t.text)}">🔊</button></div>
          ${n}

          <div id="hint-area" style="min-height:36px;text-align:center;margin:8px 0"></div>

          <div class="quiz-options">
            ${t.options.map(e=>`<button class="quiz-option" data-val="${e}">${e}</button>`).join(``)}
          </div>

          <div style="display:flex;gap:10px;justify-content:center;margin-top:16px;flex-wrap:wrap">
            <button class="btn btn-success btn-lg" id="confirm-btn" disabled>✅ Xác nhận</button>
            <button class="btn btn-ghost" id="hint-btn">💡 Gợi ý</button>
          </div>
        </div>
      </div>`;let i=o.querySelectorAll(`.quiz-option`),a=o.querySelector(`#confirm-btn`),s=o.querySelector(`#hint-btn`);i.forEach(e=>{e.addEventListener(`click`,()=>{i.forEach(e=>e.classList.remove(`selected`)),e.classList.add(`selected`),g=e.dataset.val,a.disabled=!1})}),a.addEventListener(`click`,()=>{if(g===null)return;let e=String(g)===String(t.answer);i.forEach(n=>{n.disabled=!0,String(n.dataset.val)===String(t.answer)&&n.classList.add(`correct`),n.classList.contains(`selected`)&&!e&&n.classList.add(`incorrect`)}),a.disabled=!0,e&&h++,f(()=>{m++,m<p.length?v():y()},1200)}),s.addEventListener(`click`,()=>{if(_)return;_=!0;let e=o.querySelector(`#hint-area`);e&&t.hint&&(e.innerHTML=`<div class="hint-box">💡 ${t.hint}</div>`),s.disabled=!0,s.style.opacity=`0.4`})}function y(){let e=Math.round(h/p.length*100),n,i,a,s;e>=80?(n=`excellent`,i=`🌟`,a=`Siêu tìm quy luật!`,s=`⭐⭐⭐`):e>=50?(n=`good`,i=`👍`,a=`Tốt lắm!`,s=`⭐⭐`):(n=`try`,i=`💪`,a=`Cần luyện thêm!`,s=`⭐`),r(c,l,`pattern`,n),n===`excellent`&&t(),o.innerHTML=`
      <div class="reward-screen" style="position:relative"><div class="reward-content">
        <div class="reward-emoji">${i}</div><div class="reward-title">${a}</div>
        <div class="score-display">${h}/${p.length}</div>
        <div class="reward-stars">${s}</div>
        <div class="reward-subtitle">Đúng ${e}% bài tìm quy luật</div>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <button class="btn btn-primary" onclick="navigateTo('#daily/${c}/${l}')">📋 Quay lại</button>
          ${e<100?`<button class="btn btn-secondary" onclick="navigateTo('#pattern/${c}/${l}')">🔄 Làm lại</button>`:``}
        </div>
      </div></div>`}v()}export{o as renderPatternGame};