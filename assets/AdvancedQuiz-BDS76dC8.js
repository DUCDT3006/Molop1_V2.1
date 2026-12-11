import{t as e}from"./index-C5MmFDvj.js";import{r as t}from"./lessons-ClRy_RxX.js";import{f as n,m as r,s as i,x as a}from"./state-Bmz0-fhI.js";import{t as o}from"./lifecycle-tNuMOIG-.js";import{i as s,n as c,r as l,t as u}from"./sfx-EDdN1PJ0.js";import{t as d}from"./keyboard-CDmwKm0v.js";function f(f,p){let{week:m,day:h}=p,g=t(m,h),_=i();if(!g){f.innerHTML=`<div style="padding:40px;text-align:center"><h2>Không tìm thấy bài học</h2></div>`;return}let v=g.advanced,y=0,b=0,x=null,S=null,C=45,w=null,{safeTimeout:T,isDisposed:E}=o(()=>{S&&=(clearInterval(S),null),w&&=(w(),null)});function D(){w&&=(w(),null);let t=v[y];C=45,x=null,S&&=(clearInterval(S),null);let n=`⭐`.repeat(Math.min(y+1,5)),i=y<2?`Dễ`:y<4?`Trung bình`:`Khó`;f.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#daily/${m}/${h}')">←</button>
        <div class="title">🧠 Thử thách Tư duy</div>
        <div class="star-counter">⭐ ${_.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge advanced">🧠 Nâng cao - HSG</div>
        <div class="game-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <div class="question-counter">Câu ${y+1} / ${v.length}</div>
            <div style="font-size:0.8rem;color:var(--warning)">${n} ${i}</div>
          </div>
          <div class="timer-bar">
            <div class="timer-fill" id="timer-fill" style="width:100%"></div>
          </div>
          <div style="text-align:right;font-size:0.85rem;color:var(--text-muted);margin-bottom:12px">
            ⏱️ <span id="timer-text">${C}s</span>
          </div>
          <div class="question-text">${t.text} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(t.text)}">🔊</button></div>
          ${t.image?`<div style="text-align:center;font-size:2.5rem;margin:12px 0;letter-spacing:8px">${t.image}</div>`:``}
          <div class="quiz-options">
            ${t.options.map(e=>`<button class="quiz-option" data-val="${e}">${e}</button>`).join(``)}
          </div>
          <div style="text-align:center;margin-top:16px">
            <button class="btn btn-success btn-lg" id="confirm-btn" disabled>✅ Xác nhận đáp án</button>
          </div>
        </div>
      </div>`;let a=f.querySelectorAll(`.quiz-option`),o=f.querySelector(`#confirm-btn`),c=e=>{u(),a.forEach(e=>e.classList.remove(`selected`)),e.classList.add(`selected`),x=e.dataset.val,o.disabled=!1},l=()=>{x!==null&&(clearInterval(S),S=null,O(a,o))};a.forEach(e=>e.addEventListener(`click`,()=>c(e))),o.addEventListener(`click`,l),w=d(f,(e,t)=>c(t),l),S=setInterval(()=>{if(E()){clearInterval(S),S=null;return}C--;let e=f.querySelector(`#timer-fill`),n=f.querySelector(`#timer-text`);e&&(e.style.width=`${C/45*100}%`),n&&(n.textContent=`${C}s`),C<=0&&(clearInterval(S),S=null,x===null?(s(),r({text:t.text,answer:t.answer,options:t.options,source:`HSG T${m}-N${h}`,week:m,day:h}),a.forEach(e=>{e.disabled=!0,String(e.dataset.val)===String(t.answer)&&e.classList.add(`correct`)}),o.disabled=!0,T(()=>k(),1500)):O(a,o))},1e3)}function O(e,t){let n=v[y],i=String(x)===String(n.answer);e.forEach(e=>{e.disabled=!0,String(e.dataset.val)===String(n.answer)&&e.classList.add(`correct`),e.classList.contains(`selected`)&&!i&&e.classList.add(`incorrect`)}),t.disabled=!0,i?(b++,c()):(s(),r({text:n.text,answer:n.answer,options:n.options,source:`HSG T${m}-N${h}`,week:m,day:h})),T(()=>k(),1200)}function k(){y++,y<v.length?D():(S&&=(clearInterval(S),null),A())}function A(){w&&=(w(),null);let e=Math.round(b/v.length*100),t,r,i,o;e>=80?(t=`excellent`,r=`🏆`,i=`Tư duy xuất sắc!`,o=`⭐⭐⭐`):e>=50?(t=`good`,r=`👍`,i=`Tốt lắm!`,o=`⭐⭐`):(t=`try`,r=`💪`,i=`Cần luyện thêm!`,o=`⭐`),n(m,h,`advanced`,t),t===`excellent`&&a(),l(),f.innerHTML=`
      <div class="reward-screen" style="position:relative"><div class="reward-content">
        <div class="reward-emoji">${r}</div><div class="reward-title">${i}</div>
        <div class="score-display">${b}/${v.length}</div>
        <div class="reward-stars">${o}</div>
        <div class="reward-subtitle">Đúng ${e}% câu hỏi nâng cao</div>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <button class="btn btn-primary" onclick="navigateTo('#daily/${m}/${h}')">📋 Quay lại</button>
          ${e<100?`<button class="btn btn-secondary" onclick="navigateTo('#advanced/${m}/${h}')">🔄 Làm lại</button>`:``}
        </div>
      </div></div>`}D()}export{f as renderAdvancedQuiz};