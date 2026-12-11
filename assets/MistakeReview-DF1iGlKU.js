import{t as e}from"./index-BEsP4iej.js";import{g as t,s as n,x as r}from"./state-Bmz0-fhI.js";import{t as i}from"./lifecycle-tNuMOIG-.js";import{i as a,n as o,r as s,t as c}from"./sfx-EDdN1PJ0.js";import{n as l}from"./keyboard-DXxqzEeo.js";function u(u){let d=null,{safeTimeout:f,isDisposed:p}=i(()=>{d&&=(d(),null)}),m=[...n().mistakes||[]],h=0,g=0;function _(){u.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#dashboard')">←</button>
        <div class="title">🔁 Sổ Lỗi Sai</div>
        <div class="star-counter">⭐ ${n().stars}</div>
      </div>
      <div class="game-container">
        <div class="game-card" style="text-align:center;padding:40px 24px">
          <div style="font-size:4rem;margin-bottom:12px">🎉</div>
          <h2 style="margin-bottom:8px">Tuyệt vời! Bé không còn câu sai nào!</h2>
          <p style="color:var(--text-muted);margin-bottom:24px">
            Khi làm bài bị nhầm, câu đó sẽ tự động lưu vào đây để bé ôn lại cho nhớ thật lâu.
          </p>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
            <button class="btn btn-primary" onclick="navigateTo('#dashboard')">🏠 Về trang chủ</button>
            <button class="btn btn-ghost" onclick="navigateTo('#endless')">♾️ Luyện tập Vô hạn</button>
          </div>
        </div>
      </div>`}function v(){if(p())return;if(d&&=(d(),null),h>=m.length){y();return}let r=n(),i=m[h],s=null;u.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#dashboard')">←</button>
        <div class="title">🔁 Ôn lỗi sai (${h+1}/${m.length})</div>
        <div class="star-counter">⭐ ${r.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge advanced">🔁 Sửa lỗi cũ (+1 ⭐ mỗi câu đúng)</div>
        <div class="game-card">
          <div class="question-counter">Câu ${h+1} / ${m.length} ${i.source?`• ${i.source}`:``}</div>
          <div class="progress-bar" style="margin-bottom:18px">
            <div class="progress-bar-fill" style="width:${h/m.length*100}%"></div>
          </div>
          <div class="question-text">${i.text} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(i.text)}">🔊</button></div>
          <div class="quiz-options">
            ${i.options.map(t=>`<button class="quiz-option" data-val="${e(String(t))}">${t}</button>`).join(``)}
          </div>
          <div style="text-align:center;margin-top:16px">
            <button class="btn btn-success btn-lg" id="confirm-btn" disabled>✅ Xác nhận đáp án</button>
          </div>
          <div id="explanation" style="display:none" class="explanation-box"></div>
        </div>
      </div>`;let _=u.querySelectorAll(`.quiz-option`),b=u.querySelector(`#confirm-btn`),x=e=>{c(),_.forEach(e=>e.classList.remove(`selected`)),e.classList.add(`selected`),s=e.dataset.val,b.disabled=!1},S=()=>{if(s===null)return;let e=String(s)===String(i.answer);_.forEach(t=>{t.disabled=!0,String(t.dataset.val)===String(i.answer)&&t.classList.add(`correct`),t.classList.contains(`selected`)&&!e&&t.classList.add(`incorrect`)}),b.disabled=!0,e?(g++,t(i.text),o()):a();let n=u.querySelector(`#explanation`);n&&(i.explanation||!e)&&(n.style.display=`block`,n.innerHTML=`<div class="explanation-icon">${e?`✅`:`📖`}</div><div>${i.explanation||`Đáp án đúng là: ${i.answer}`}</div>`),f(()=>{h++,v()},1400)};_.forEach(e=>e.addEventListener(`click`,()=>x(e))),b.addEventListener(`click`,S),d=l(u,(e,t)=>x(t),S)}function y(){d&&=(d(),null),g>0&&(r(),s());let e=n().mistakes.length;u.innerHTML=`
      <div class="reward-screen" style="position:relative">
        <div class="reward-content">
          <div class="reward-emoji">${g===m.length?`🌟`:`👍`}</div>
          <div class="reward-title">Đã sửa ${g}/${m.length} câu!</div>
          <div class="reward-stars">+${g} ⭐</div>
          <div class="reward-subtitle">${e===0?`Sổ lỗi sai đã sạch bong!`:`Còn ${e} câu nữa để lần sau bé chinh phục tiếp nhé!`}</div>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
            <button class="btn btn-primary" onclick="navigateTo('#dashboard')">🏠 Về trang chủ</button>
            ${e>0?`<button class="btn btn-secondary" onclick="navigateTo('#review')">🔄 Ôn tiếp</button>`:``}
          </div>
        </div>
      </div>`}m.length===0?_():v()}export{u as renderMistakeReview};