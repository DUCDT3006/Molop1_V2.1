import{t as e}from"./index-Dk5ECIc7.js";import{a as t,c as n,i as r,n as i}from"./state-DJ1ESoyh.js";import{t as a}from"./lifecycle-tNuMOIG-.js";function o(o,s){let{week:c,day:l}=s,u=n(c,l),d=i();if(!u){o.innerHTML=`<div style="padding:40px;text-align:center"><h2>Không tìm thấy bài học</h2></div>`;return}let f=u.advanced,p=0,m=0,h=null,g=null,_=45,{safeTimeout:v,isDisposed:y}=a(()=>{g&&=(clearInterval(g),null)});function b(){let t=f[p];_=45,h=null,g&&=(clearInterval(g),null);let n=`⭐`.repeat(Math.min(p+1,5)),r=p<2?`Dễ`:p<4?`Trung bình`:`Khó`;o.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#daily/${c}/${l}')">←</button>
        <div class="title">🧠 Thử thách Tư duy</div>
        <div class="star-counter">⭐ ${d.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge advanced">🧠 Nâng cao - HSG</div>
        <div class="game-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <div class="question-counter">Câu ${p+1} / ${f.length}</div>
            <div style="font-size:0.8rem;color:var(--warning)">${n} ${r}</div>
          </div>
          <div class="timer-bar">
            <div class="timer-fill" id="timer-fill" style="width:100%"></div>
          </div>
          <div style="text-align:right;font-size:0.85rem;color:var(--text-muted);margin-bottom:12px">
            ⏱️ <span id="timer-text">${_}s</span>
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
      </div>`;let i=o.querySelectorAll(`.quiz-option`),a=o.querySelector(`#confirm-btn`);i.forEach(e=>{e.addEventListener(`click`,()=>{i.forEach(e=>e.classList.remove(`selected`)),e.classList.add(`selected`),h=e.dataset.val,a.disabled=!1})}),a.addEventListener(`click`,()=>{h!==null&&(clearInterval(g),g=null,x(i,a))}),g=setInterval(()=>{if(y()){clearInterval(g),g=null;return}_--;let e=o.querySelector(`#timer-fill`),n=o.querySelector(`#timer-text`);e&&(e.style.width=`${_/45*100}%`),n&&(n.textContent=`${_}s`),_<=0&&(clearInterval(g),g=null,h===null?(i.forEach(e=>{e.disabled=!0,String(e.dataset.val)===String(t.answer)&&e.classList.add(`correct`)}),a.disabled=!0,v(()=>S(),1500)):x(i,a))},1e3)}function x(e,t){let n=f[p],r=String(h)===String(n.answer);e.forEach(e=>{e.disabled=!0,String(e.dataset.val)===String(n.answer)&&e.classList.add(`correct`),e.classList.contains(`selected`)&&!r&&e.classList.add(`incorrect`)}),t.disabled=!0,r&&m++,v(()=>S(),1200)}function S(){p++,p<f.length?b():(g&&=(clearInterval(g),null),C())}function C(){let e=Math.round(m/f.length*100),n,i,a,s;e>=80?(n=`excellent`,i=`🏆`,a=`Tư duy xuất sắc!`,s=`⭐⭐⭐`):e>=50?(n=`good`,i=`👍`,a=`Tốt lắm!`,s=`⭐⭐`):(n=`try`,i=`💪`,a=`Cần luyện thêm!`,s=`⭐`),r(c,l,`advanced`,n),n===`excellent`&&t(),o.innerHTML=`
      <div class="reward-screen" style="position:relative"><div class="reward-content">
        <div class="reward-emoji">${i}</div><div class="reward-title">${a}</div>
        <div class="score-display">${m}/${f.length}</div>
        <div class="reward-stars">${s}</div>
        <div class="reward-subtitle">Đúng ${e}% câu hỏi nâng cao</div>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <button class="btn btn-primary" onclick="navigateTo('#daily/${c}/${l}')">📋 Quay lại</button>
          ${e<100?`<button class="btn btn-secondary" onclick="navigateTo('#advanced/${c}/${l}')">🔄 Làm lại</button>`:``}
        </div>
      </div></div>`}b()}export{o as renderAdvancedQuiz};