import{t as e}from"./index-Dk5ECIc7.js";import{a as t,c as n,i as r,n as i}from"./state-DJ1ESoyh.js";import{t as a}from"./lifecycle-tNuMOIG-.js";function o(o,s){let{week:c,day:l}=s,u=n(c,l),d=i();if(!u||!u.mathPuzzles){o.innerHTML=`<div style="padding:40px;text-align:center"><h2>Không tìm thấy bài học</h2><button class="btn btn-primary" onclick="navigateTo('#daily/`+c+`/`+l+`')">Quay lại</button></div>`;return}let{safeTimeout:f}=a(),p=u.mathPuzzles,m=0,h=0,g=null;function _(){let t=p[m];g=null;let n={reverse:{icon:`🔄`,label:`Toán ngược`},balance:{icon:`⚖️`,label:`Cân bằng`},spatial:{icon:`🔲`,label:`Không gian`},word:{icon:`📝`,label:`Toán đố`},logic:{icon:`🧩`,label:`Logic`},compare:{icon:`📊`,label:`So sánh`}}[t.category]||{icon:`🧮`,label:`Toán đố`};o.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#daily/${c}/${l}')">←</button>
        <div class="title">🧮 Toán Đố Vui</div>
        <div class="star-counter">⭐ ${d.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge practice">🎮 Thực hành - Toán Đố</div>
        <div class="game-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <div class="question-counter">Câu ${m+1} / ${p.length}</div>
            <div class="puzzle-category">${n.icon} ${n.label}</div>
          </div>
          <div class="progress-bar" style="margin-bottom:16px">
            <div class="progress-bar-fill" style="width:${m/p.length*100}%"></div>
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
      </div>`;let r=o.querySelectorAll(`.quiz-option`),i=o.querySelector(`#confirm-btn`);r.forEach(e=>{e.addEventListener(`click`,()=>{r.forEach(e=>e.classList.remove(`selected`)),e.classList.add(`selected`),g=e.dataset.val,i.disabled=!1})}),i.addEventListener(`click`,()=>{if(g===null)return;let e=String(g)===String(t.answer);if(r.forEach(n=>{n.disabled=!0,String(n.dataset.val)===String(t.answer)&&n.classList.add(`correct`),n.classList.contains(`selected`)&&!e&&n.classList.add(`incorrect`)}),i.disabled=!0,e&&h++,t.explanation){let n=o.querySelector(`#explanation`);n&&(n.style.display=`block`,n.innerHTML=`<div class="explanation-icon">${e?`✅`:`📖`}</div><div>${t.explanation}</div>`)}f(()=>{m++,m<p.length?_():v()},1800)})}function v(){let e=Math.round(h/p.length*100),n,i,a,s;e>=80?(n=`excellent`,i=`🏆`,a=`Nhà Toán học nhí!`,s=`⭐⭐⭐`):e>=50?(n=`good`,i=`👍`,a=`Giỏi lắm!`,s=`⭐⭐`):(n=`try`,i=`💪`,a=`Cần luyện thêm!`,s=`⭐`),r(c,l,`math-puzzle`,n),n===`excellent`&&t(),o.innerHTML=`
      <div class="reward-screen" style="position:relative"><div class="reward-content">
        <div class="reward-emoji">${i}</div><div class="reward-title">${a}</div>
        <div class="score-display">${h}/${p.length}</div>
        <div class="reward-stars">${s}</div>
        <div class="reward-subtitle">Đúng ${e}% bài toán đố</div>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <button class="btn btn-primary" onclick="navigateTo('#daily/${c}/${l}')">📋 Quay lại</button>
          ${e<100?`<button class="btn btn-secondary" onclick="navigateTo('#math-puzzle/${c}/${l}')">🔄 Làm lại</button>`:``}
        </div>
      </div></div>`}_()}export{o as renderMathPuzzle};