import{t as e}from"./index-Dk5ECIc7.js";import{a as t,c as n,i as r,n as i}from"./state-DJ1ESoyh.js";import{t as a}from"./lifecycle-tNuMOIG-.js";import{t as o}from"./ttsTextRegistry-1tOQuBp5.js";function s(s,c){let{week:l,day:u}=c,d=n(l,u),f=i();if(!d){s.innerHTML=`<div style="padding:40px;text-align:center"><h2>Không tìm thấy bài học</h2></div>`;return}let{safeTimeout:p}=a(),m=null;function h(){d.extraExercises,s.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#daily/${l}/${u}')">←</button>
        <div class="title">📝 Bài tập Bổ sung</div>
        <div class="star-counter">⭐ ${f.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge" style="background:linear-gradient(135deg,#9B59B6,#8E44AD)">👨‍👩‍👧 Phụ huynh hướng dẫn</div>
        <div class="instruction-box">
          💡 <strong>Dành cho phụ huynh:</strong> Chọn mức độ phù hợp để bé luyện thêm. Các bài tập được tạo từ nội dung đã học trong ngày.
         <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(o.EXTRA_PARENT_NOTE)}">🔊</button></div>
        <div class="level-select-grid">
          <div class="level-card unlocked" data-mode="review">
            <div class="level-emoji">📖</div>
            <div class="level-name">Ôn tập cơ bản</div>
            <div class="level-stars">⭐</div>
            <div class="level-desc">Ôn lại kiến thức Toán + Tiếng Việt</div>
          </div>
          <div class="level-card unlocked" data-mode="practice">
            <div class="level-emoji">✏️</div>
            <div class="level-name">Luyện thêm</div>
            <div class="level-stars">⭐⭐</div>
            <div class="level-desc">Bài tập nâng cao hơn một chút</div>
          </div>
          <div class="level-card unlocked" data-mode="challenge">
            <div class="level-emoji">🏆</div>
            <div class="level-name">Thử thách</div>
            <div class="level-stars">⭐⭐⭐</div>
            <div class="level-desc">Bài tập tổng hợp khó hơn</div>
          </div>
        </div>
      </div>`,s.querySelectorAll(`.level-card.unlocked`).forEach(e=>{e.addEventListener(`click`,()=>{m=e.dataset.mode,b(m)})})}function g(e){let t=d.extraExercises||{};return e===`review`?t.review||_():e===`practice`?t.practice||v():e===`challenge`?t.challenge||y():_()}function _(){let e=[];if(d.basicMath&&d.basicMath.questions){let t=d.basicMath.questions[0];t&&e.push({text:t.text,answer:String(t.answer),options:t.options.map(String)})}if(d.basicVietnamese&&d.basicVietnamese.questions){let t=d.basicVietnamese.questions[0];t&&e.push({text:t.text,answer:t.answer,options:t.options})}return e.length<3&&e.push({text:o.FALLBACK_QUESTION,answer:`2`,options:[`1`,`2`,`3`,`4`]}),e}function v(){let e=[];return d.basicMath&&d.basicMath.questions&&d.basicMath.questions.forEach(t=>{e.push({text:t.text,answer:String(t.answer),options:t.options.map(String)})}),e.length>=2?e:_()}function y(){let e=[];return d.advanced&&d.advanced.forEach(t=>{e.push({text:t.text,answer:t.answer,options:t.options})}),d.basicVietnamese&&d.basicVietnamese.questions&&d.basicVietnamese.questions.forEach(t=>{e.push({text:t.text,answer:t.answer,options:t.options})}),e.length>=2?e:_()}function b(n){let i=g(n),a=0,o=0,c=null;function d(){let t=i[a];c=null,s.innerHTML=`
        <div class="header-bar">
          <button class="back-btn" id="back-to-select">←</button>
          <div class="title">📝 ${n===`review`?`Ôn tập`:n===`practice`?`Luyện thêm`:`Thử thách`}</div>
          <div class="star-counter">⭐ ${f.stars}</div>
        </div>
        <div class="game-container">
          <div class="game-card">
            <div class="question-counter">Câu ${a+1} / ${i.length}</div>
            <div class="progress-bar" style="margin-bottom:16px">
              <div class="progress-bar-fill" style="width:${a/i.length*100}%"></div>
            </div>
            <div class="question-text">${t.text} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(t.text)}">🔊</button></div>
            <div class="quiz-options">
              ${t.options.map(e=>`<button class="quiz-option" data-val="${e}">${e}</button>`).join(``)}
            </div>
            <div style="text-align:center;margin-top:16px">
              <button class="btn btn-success btn-lg" id="confirm-btn" disabled>✅ Xác nhận</button>
            </div>
          </div>
        </div>`,s.querySelector(`#back-to-select`).addEventListener(`click`,h);let r=s.querySelectorAll(`.quiz-option`),l=s.querySelector(`#confirm-btn`);r.forEach(e=>{e.addEventListener(`click`,()=>{r.forEach(e=>e.classList.remove(`selected`)),e.classList.add(`selected`),c=e.dataset.val,l.disabled=!1})}),l.addEventListener(`click`,()=>{if(c===null)return;let e=String(c)===String(t.answer);r.forEach(n=>{n.disabled=!0,String(n.dataset.val)===String(t.answer)&&n.classList.add(`correct`),n.classList.contains(`selected`)&&!e&&n.classList.add(`incorrect`)}),l.disabled=!0,e&&o++,p(()=>{a++,a<i.length?d():m()},1300)})}function m(){let e=o,a=i.length,c;c=e>=a*.9?`excellent`:e>=a*.7?`good`:`try`,r(l,u,`extra-${n}`,c),c===`excellent`&&t(),s.innerHTML=`
        <div class="reward-screen" style="position:relative"><div class="reward-content">
          <div class="reward-emoji">${c===`excellent`?`🏆`:c===`good`?`👍`:`💪`}</div>
          <div class="reward-title">${c===`excellent`?`Xuất sắc!`:c===`good`?`Tốt lắm!`:`Cố gắng thêm nào!`}</div>
          <div class="score-display">${e}/${a}</div>
          <div class="reward-stars">${c===`excellent`?`⭐⭐⭐`:c===`good`?`⭐⭐`:`⭐`}</div>
          <div class="reward-subtitle">${c===`excellent`?`Bé học rất tốt!`:c===`good`?`Bé đã làm tốt!`:`Hãy ôn lại bài nhé!`}</div>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:8px">
            <button class="btn btn-primary" onclick="navigateTo('#daily/${l}/${u}')">🏠 Về bài học</button>
            <button class="btn btn-secondary" id="retry-btn">🔄 Thử lại</button>
          </div>
        </div></div>`,s.querySelector(`#retry-btn`).addEventListener(`click`,()=>b(n))}d()}h()}export{s as renderExtraExercise};