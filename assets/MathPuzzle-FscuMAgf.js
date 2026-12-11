import{t as e}from"./index-BEsP4iej.js";import{r as t}from"./lessons-ClRy_RxX.js";import{f as n,m as r,s as i,x as a}from"./state-Bmz0-fhI.js";import{t as o}from"./lifecycle-tNuMOIG-.js";import{i as s,n as c,r as l,t as u}from"./sfx-EDdN1PJ0.js";import{n as d}from"./keyboard-DXxqzEeo.js";function f(f,p){let{week:m,day:h}=p,g=t(m,h),_=i();if(!g||!g.mathPuzzles){f.innerHTML=`<div style="padding:40px;text-align:center"><h2>Không tìm thấy bài học</h2><button class="btn btn-primary" onclick="navigateTo('#daily/`+m+`/`+h+`')">Quay lại</button></div>`;return}let v=null,{safeTimeout:y}=o(()=>{v&&=(v(),null)}),b=g.mathPuzzles,x=0,S=0,C=null;function w(){v&&=(v(),null);let t=b[x];C=null;let n={reverse:{icon:`🔄`,label:`Toán ngược`},balance:{icon:`⚖️`,label:`Cân bằng`},spatial:{icon:`🔲`,label:`Không gian`},word:{icon:`📝`,label:`Toán đố`},logic:{icon:`🧩`,label:`Logic`},compare:{icon:`📊`,label:`So sánh`}}[t.category]||{icon:`🧮`,label:`Toán đố`};f.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#daily/${m}/${h}')">←</button>
        <div class="title">🧮 Toán Đố Vui</div>
        <div class="star-counter">⭐ ${_.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge practice">🎮 Thực hành - Toán Đố</div>
        <div class="game-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <div class="question-counter">Câu ${x+1} / ${b.length}</div>
            <div class="puzzle-category">${n.icon} ${n.label}</div>
          </div>
          <div class="progress-bar" style="margin-bottom:16px">
            <div class="progress-bar-fill" style="width:${x/b.length*100}%"></div>
          </div>

          <div class="question-text">${t.text} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(t.text)}">🔊</button></div>

          ${t.image?`<div class="puzzle-visual">${t.image}</div>`:``}
          ${t.illustration?`<div class="puzzle-illustration">${t.illustration}</div>`:``}

          <div class="quiz-options">
            ${t.options.map(e=>`<button class="quiz-option" data-val="${e}">${e}</button>`).join(``)}
          </div>

          <div style="text-align:center;margin-top:16px">
            <button class="btn btn-success btn-lg" id="confirm-btn" disabled>✅ Xác nhận</button>
          </div>

          ${t.explanation?`<div id="explanation" style="display:none" class="explanation-box"></div>`:``}
        </div>
      </div>`;let i=f.querySelectorAll(`.quiz-option`),a=f.querySelector(`#confirm-btn`),o=e=>{u(),i.forEach(e=>e.classList.remove(`selected`)),e.classList.add(`selected`),C=e.dataset.val,a.disabled=!1},l=()=>{if(C===null)return;let e=String(C)===String(t.answer);if(i.forEach(n=>{n.disabled=!0,String(n.dataset.val)===String(t.answer)&&n.classList.add(`correct`),n.classList.contains(`selected`)&&!e&&n.classList.add(`incorrect`)}),a.disabled=!0,e?(S++,c()):(s(),r({text:t.text,answer:t.answer,options:t.options,explanation:t.explanation||``,source:`Toán đố T${m}-N${h}`,week:m,day:h})),t.explanation){let n=f.querySelector(`#explanation`);n&&(n.style.display=`block`,n.innerHTML=`<div class="explanation-icon">${e?`✅`:`📖`}</div><div>${t.explanation}</div>`)}y(()=>{x++,x<b.length?w():T()},1800)};i.forEach(e=>e.addEventListener(`click`,()=>o(e))),a.addEventListener(`click`,l),v=d(f,(e,t)=>o(t),l)}function T(){v&&=(v(),null);let e=Math.round(S/b.length*100),t,r,i,o;e>=80?(t=`excellent`,r=`🏆`,i=`Nhà Toán học nhí!`,o=`⭐⭐⭐`):e>=50?(t=`good`,r=`👍`,i=`Giỏi lắm!`,o=`⭐⭐`):(t=`try`,r=`💪`,i=`Cần luyện thêm!`,o=`⭐`),n(m,h,`math-puzzle`,t),t===`excellent`&&a(),l(),f.innerHTML=`
      <div class="reward-screen" style="position:relative"><div class="reward-content">
        <div class="reward-emoji">${r}</div><div class="reward-title">${i}</div>
        <div class="score-display">${S}/${b.length}</div>
        <div class="reward-stars">${o}</div>
        <div class="reward-subtitle">Đúng ${e}% bài toán đố</div>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <button class="btn btn-primary" onclick="navigateTo('#daily/${m}/${h}')">📋 Quay lại</button>
          ${e<100?`<button class="btn btn-secondary" onclick="navigateTo('#math-puzzle/${m}/${h}')">🔄 Làm lại</button>`:``}
        </div>
      </div></div>`}w()}export{f as renderMathPuzzle};