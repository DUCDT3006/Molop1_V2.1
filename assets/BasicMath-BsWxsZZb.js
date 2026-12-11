import{t as e}from"./index-BEsP4iej.js";import{r as t}from"./lessons-ClRy_RxX.js";import{f as n,m as r,s as i,x as a}from"./state-Bmz0-fhI.js";import{t as o}from"./lifecycle-tNuMOIG-.js";import{i as s,n as c,r as l,t as u}from"./sfx-EDdN1PJ0.js";import{n as d}from"./keyboard-DXxqzEeo.js";function f(f,p){let{week:m,day:h}=p,g=t(m,h),_=i();if(!g){f.innerHTML=`<div style="padding:40px;text-align:center"><h2>Không tìm thấy bài học</h2></div>`;return}let v=null,{safeTimeout:y}=o(()=>{v&&=(v(),null)}),b=g.basicMath.questions,x=0,S=0,C=null;function w(){v&&=(v(),null);let t=b[x];C=null,f.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#daily/${m}/${h}')">←</button>
        <div class="title">🔢 ${g.basicMath.title}</div>
        <div class="star-counter">⭐ ${_.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge basic">📚 Cơ bản - Toán</div>
        <div class="instruction-box">${g.basicMath.instruction} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(g.basicMath.instruction)}">🔊</button></div>
        <div class="game-card">
          <div class="question-counter">Câu ${x+1} / ${b.length}</div>
          <div class="progress-bar" style="margin-bottom:20px">
            <div class="progress-bar-fill" style="width:${x/b.length*100}%"></div>
          </div>
          <div class="question-text">${t.text} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(t.text)}">🔊</button></div>
          <div class="quiz-options" id="options">
            ${t.options.map((e,t)=>`<button class="quiz-option" data-val="${e}" id="opt-${t}">${e}</button>`).join(``)}
          </div>
          <div style="text-align:center;margin-top:16px">
            <button class="btn btn-success btn-lg" id="confirm-btn" disabled>✅ Xác nhận đáp án</button>
          </div>
        </div>
      </div>
    `;let n=f.querySelectorAll(`.quiz-option`),i=f.querySelector(`#confirm-btn`),a=e=>{u(),n.forEach(e=>e.classList.remove(`selected`)),e.classList.add(`selected`),C=e.dataset.val,i.disabled=!1},o=()=>{if(C===null)return;let e=String(C)===String(t.answer);n.forEach(n=>{n.disabled=!0,String(n.dataset.val)===String(t.answer)&&n.classList.add(`correct`),n.classList.contains(`selected`)&&!e&&n.classList.add(`incorrect`)}),i.disabled=!0,e?(S++,c()):(s(),r({text:t.text,answer:t.answer,options:t.options,source:`Toán T${m}-N${h}`,week:m,day:h})),y(()=>{x++,x<b.length?w():T()},1200)};n.forEach(e=>e.addEventListener(`click`,()=>a(e))),i.addEventListener(`click`,o),v=d(f,(e,t)=>a(t),o)}function T(){v&&=(v(),null);let e=Math.round(S/b.length*100),t,r,i,o;e>=80?(t=`excellent`,r=`🌟`,i=`Hoàn thành tốt!`,o=`⭐⭐⭐`):e>=50?(t=`good`,r=`👍`,i=`Hoàn thành!`,o=`⭐⭐`):(t=`try`,r=`💪`,i=`Cần cố gắng thêm!`,o=`⭐`),n(m,h,`basic-math`,t),t===`excellent`&&a(),l(),f.innerHTML=`
      <div class="reward-screen" style="position:relative"><div class="reward-content">
        <div class="reward-emoji">${r}</div><div class="reward-title">${i}</div>
        <div class="score-display">${S}/${b.length}</div>
        <div class="reward-stars">${o}</div>
        <div class="reward-subtitle">Đúng ${e}% câu hỏi</div>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <button class="btn btn-primary" onclick="navigateTo('#daily/${m}/${h}')">📋 Quay lại</button>
          ${e<100?`<button class="btn btn-secondary" onclick="navigateTo('#basic-math/${m}/${h}')">🔄 Làm lại</button>`:``}
        </div>
      </div></div>`}w()}export{f as renderBasicMath};