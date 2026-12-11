import{t as e}from"./index-BEsP4iej.js";import{r as t}from"./lessons-ClRy_RxX.js";import{f as n,m as r,s as i,x as a}from"./state-Bmz0-fhI.js";import{t as o}from"./lifecycle-tNuMOIG-.js";import{i as s,n as c,r as l,t as u}from"./sfx-EDdN1PJ0.js";import{n as d}from"./keyboard-DXxqzEeo.js";function f(f,p){let{week:m,day:h}=p,g=t(m,h),_=i();if(!g||!g.patterns){f.innerHTML=`<div style="padding:40px;text-align:center"><h2>Không tìm thấy bài học</h2><button class="btn btn-primary" onclick="navigateTo('#daily/`+m+`/`+h+`')">Quay lại</button></div>`;return}let v=null,{safeTimeout:y}=o(()=>{v&&=(v(),null)}),b=g.patterns,x=0,S=0,C=null,w=!1;function T(){v&&=(v(),null);let t=b[x];C=null,w=!1;let n=``;t.type===`number`?n=`<div class="pattern-sequence number-seq">
        ${t.sequence.map((e,t)=>e===`?`?`<div class="pattern-item pattern-blank">❓</div>`:`<div class="pattern-item">${e}</div>`).join(`<div class="pattern-arrow">→</div>`)}
      </div>`:(t.type===`shape`||t.type===`color`)&&(n=`<div class="pattern-sequence shape-seq">
        ${t.sequence.map((e,t)=>e===`?`?`<div class="pattern-item pattern-blank">❓</div>`:`<div class="pattern-item pattern-emoji">${e}</div>`).join(``)}
      </div>`);let i=`⭐`.repeat(Math.min(x+1,5));f.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#daily/${m}/${h}')">←</button>
        <div class="title">🔢 Tìm Quy luật</div>
        <div class="star-counter">⭐ ${_.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge practice">🎮 Thực hành - Tìm Quy luật</div>
        <div class="game-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <div class="question-counter">Câu ${x+1} / ${b.length}</div>
            <div style="font-size:0.8rem;color:var(--warning)">${i}</div>
          </div>
          <div class="progress-bar" style="margin-bottom:16px">
            <div class="progress-bar-fill" style="width:${x/b.length*100}%"></div>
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
      </div>`;let a=f.querySelectorAll(`.quiz-option`),o=f.querySelector(`#confirm-btn`),l=f.querySelector(`#hint-btn`),p=e=>{u(),a.forEach(e=>e.classList.remove(`selected`)),e.classList.add(`selected`),C=e.dataset.val,o.disabled=!1},g=()=>{if(C===null)return;let e=String(C)===String(t.answer);a.forEach(n=>{n.disabled=!0,String(n.dataset.val)===String(t.answer)&&n.classList.add(`correct`),n.classList.contains(`selected`)&&!e&&n.classList.add(`incorrect`)}),o.disabled=!0,e?(S++,c()):(s(),r({text:t.text,answer:t.answer,options:t.options,explanation:t.hint||``,source:`Quy luật T${m}-N${h}`,week:m,day:h})),y(()=>{x++,x<b.length?T():E()},1200)};a.forEach(e=>e.addEventListener(`click`,()=>p(e))),o.addEventListener(`click`,g),v=d(f,(e,t)=>p(t),g),l.addEventListener(`click`,()=>{if(w)return;u(),w=!0;let e=f.querySelector(`#hint-area`);e&&t.hint&&(e.innerHTML=`<div class="hint-box">💡 ${t.hint}</div>`),l.disabled=!0,l.style.opacity=`0.4`})}function E(){v&&=(v(),null);let e=Math.round(S/b.length*100),t,r,i,o;e>=80?(t=`excellent`,r=`🌟`,i=`Siêu tìm quy luật!`,o=`⭐⭐⭐`):e>=50?(t=`good`,r=`👍`,i=`Tốt lắm!`,o=`⭐⭐`):(t=`try`,r=`💪`,i=`Cần luyện thêm!`,o=`⭐`),n(m,h,`pattern`,t),t===`excellent`&&a(),l(),f.innerHTML=`
      <div class="reward-screen" style="position:relative"><div class="reward-content">
        <div class="reward-emoji">${r}</div><div class="reward-title">${i}</div>
        <div class="score-display">${S}/${b.length}</div>
        <div class="reward-stars">${o}</div>
        <div class="reward-subtitle">Đúng ${e}% bài tìm quy luật</div>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <button class="btn btn-primary" onclick="navigateTo('#daily/${m}/${h}')">📋 Quay lại</button>
          ${e<100?`<button class="btn btn-secondary" onclick="navigateTo('#pattern/${m}/${h}')">🔄 Làm lại</button>`:``}
        </div>
      </div></div>`}T()}export{f as renderPatternGame};