import{t as e}from"./index-Dk5ECIc7.js";import{a as t,c as n,i as r,n as i}from"./state-DJ1ESoyh.js";import{t as a}from"./lifecycle-tNuMOIG-.js";function o(o,s){let{week:c,day:l}=s,u=n(c,l),d=i();if(!u){o.innerHTML=`<div style="padding:40px;text-align:center"><h2>Không tìm thấy bài học</h2></div>`;return}let{safeTimeout:f}=a(),p=u.basicVietnamese,m=0,h=0,g=null;function _(){o.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#daily/${c}/${l}')">←</button>
        <div class="title">📖 ${p.title}</div>
        <div class="star-counter">⭐ ${d.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge basic">📚 Cơ bản - Tiếng Việt</div>
        <div class="instruction-box">${p.instruction} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(p.instruction)}">🔊</button></div>
        <div class="reading-card">
          <div class="passage-title">📄 ${p.passage.title}</div>
          <div class="passage-text">${p.passage.text}</div>
          <div class="reading-meta">
            <span>📝 ${p.passage.wordCount} từ</span>
            <span>⏱️ Đọc chậm, rõ ràng nhé!</span>
          </div>
        </div>
        <div style="text-align:center;margin-top:20px">
          <button class="btn btn-primary btn-lg" id="done-reading">✅ Đã đọc xong - Trả lời câu hỏi</button>
        </div>
      </div>`,o.querySelector(`#done-reading`).addEventListener(`click`,v)}function v(){let t=p.questions[m];g=null,o.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#daily/${c}/${l}')">←</button>
        <div class="title">📖 ${p.title} - Câu hỏi</div>
        <div class="star-counter">⭐ ${d.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge basic">📚 Cơ bản - Tiếng Việt</div>
        <div class="game-card">
          <div class="question-counter">Câu ${m+1} / ${p.questions.length}</div>
          <div class="progress-bar" style="margin-bottom:20px">
            <div class="progress-bar-fill" style="width:${m/p.questions.length*100}%"></div>
          </div>
          <div class="question-text">${t.text} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(t.text)}">🔊</button></div>
          <div class="quiz-options">
            ${t.options.map((e,t)=>`<button class="quiz-option" data-val="${e}">${e}</button>`).join(``)}
          </div>
          <div style="text-align:center;margin-top:16px">
            <button class="btn btn-success btn-lg" id="confirm-btn" disabled>✅ Xác nhận đáp án</button>
          </div>
        </div>
      </div>`;let n=o.querySelectorAll(`.quiz-option`),r=o.querySelector(`#confirm-btn`);n.forEach(e=>{e.addEventListener(`click`,()=>{n.forEach(e=>e.classList.remove(`selected`)),e.classList.add(`selected`),g=e.dataset.val,r.disabled=!1})}),r.addEventListener(`click`,()=>{if(g===null)return;let e=String(g)===String(t.answer);n.forEach(n=>{n.disabled=!0,String(n.dataset.val)===String(t.answer)&&n.classList.add(`correct`),n.classList.contains(`selected`)&&!e&&n.classList.add(`incorrect`)}),r.disabled=!0,e&&h++,f(()=>{m++,m<p.questions.length?v():y()},1200)})}function y(){let e=Math.round(h/p.questions.length*100),n,i,a,s;e>=80?(n=`excellent`,i=`🌟`,a=`Hoàn thành tốt!`,s=`⭐⭐⭐`):e>=50?(n=`good`,i=`👍`,a=`Hoàn thành!`,s=`⭐⭐`):(n=`try`,i=`💪`,a=`Cần cố gắng thêm!`,s=`⭐`),r(c,l,`basic-viet`,n),n===`excellent`&&t(),o.innerHTML=`
      <div class="reward-screen" style="position:relative"><div class="reward-content">
        <div class="reward-emoji">${i}</div><div class="reward-title">${a}</div>
        <div class="score-display">${h}/${p.questions.length}</div>
        <div class="reward-stars">${s}</div>
        <div class="reward-subtitle">Đúng ${e}% câu hỏi đọc hiểu</div>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <button class="btn btn-primary" onclick="navigateTo('#daily/${c}/${l}')">📋 Quay lại</button>
          ${e<100?`<button class="btn btn-secondary" onclick="navigateTo('#basic-viet/${c}/${l}')">🔄 Làm lại</button>`:``}
        </div>
      </div></div>`}_()}export{o as renderBasicVietnamese};