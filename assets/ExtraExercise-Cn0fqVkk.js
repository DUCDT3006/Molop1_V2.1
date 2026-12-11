import{t as e}from"./index-C5MmFDvj.js";import{r as t}from"./lessons-ClRy_RxX.js";import{f as n,m as r,s as i,x as a}from"./state-Bmz0-fhI.js";import{t as o}from"./lifecycle-tNuMOIG-.js";import{i as s,n as c,r as l,t as u}from"./sfx-EDdN1PJ0.js";import{t as d}from"./keyboard-CDmwKm0v.js";import{t as f}from"./ttsTextRegistry-1tOQuBp5.js";function p(p,m){let{week:h,day:g}=m,_=t(h,g),v=i();if(!_){p.innerHTML=`<div style="padding:40px;text-align:center"><h2>Không tìm thấy bài học</h2></div>`;return}let y=null,{safeTimeout:b}=o(()=>{y&&=(y(),null)}),x=null;function S(){_.extraExercises,p.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#daily/${h}/${g}')">←</button>
        <div class="title">📝 Bài tập Bổ sung</div>
        <div class="star-counter">⭐ ${v.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge" style="background:linear-gradient(135deg,#9B59B6,#8E44AD)">👨‍👩‍👧 Phụ huynh hướng dẫn</div>
        <div class="instruction-box">
          💡 <strong>Dành cho phụ huynh:</strong> Chọn mức độ phù hợp để bé luyện thêm. Các bài tập được tạo từ nội dung đã học trong ngày.
         <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(f.EXTRA_PARENT_NOTE)}">🔊</button></div>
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
      </div>`,p.querySelectorAll(`.level-card.unlocked`).forEach(e=>{e.addEventListener(`click`,()=>{x=e.dataset.mode,D(x)})})}function C(e){let t=_.extraExercises||{};return e===`review`?t.review||w():e===`practice`?t.practice||T():e===`challenge`?t.challenge||E():w()}function w(){let e=[];if(_.basicMath&&_.basicMath.questions){let t=_.basicMath.questions[0];t&&e.push({text:t.text,answer:String(t.answer),options:t.options.map(String)})}if(_.basicVietnamese&&_.basicVietnamese.questions){let t=_.basicVietnamese.questions[0];t&&e.push({text:t.text,answer:t.answer,options:t.options})}return e.length<3&&e.push({text:f.FALLBACK_QUESTION,answer:`2`,options:[`1`,`2`,`3`,`4`]}),e}function T(){let e=[];return _.basicMath&&_.basicMath.questions&&_.basicMath.questions.forEach(t=>{e.push({text:t.text,answer:String(t.answer),options:t.options.map(String)})}),e.length>=2?e:w()}function E(){let e=[];return _.advanced&&_.advanced.forEach(t=>{e.push({text:t.text,answer:t.answer,options:t.options})}),_.basicVietnamese&&_.basicVietnamese.questions&&_.basicVietnamese.questions.forEach(t=>{e.push({text:t.text,answer:t.answer,options:t.options})}),e.length>=2?e:w()}function D(t){let i=C(t),o=0,f=0,m=null;function _(){y&&=(y(),null);let n=i[o];m=null,p.innerHTML=`
        <div class="header-bar">
          <button class="back-btn" id="back-to-select">←</button>
          <div class="title">📝 ${t===`review`?`Ôn tập`:t===`practice`?`Luyện thêm`:`Thử thách`}</div>
          <div class="star-counter">⭐ ${v.stars}</div>
        </div>
        <div class="game-container">
          <div class="game-card">
            <div class="question-counter">Câu ${o+1} / ${i.length}</div>
            <div class="progress-bar" style="margin-bottom:16px">
              <div class="progress-bar-fill" style="width:${o/i.length*100}%"></div>
            </div>
            <div class="question-text">${n.text} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(n.text)}">🔊</button></div>
            <div class="quiz-options">
              ${n.options.map(e=>`<button class="quiz-option" data-val="${e}">${e}</button>`).join(``)}
            </div>
            <div style="text-align:center;margin-top:16px">
              <button class="btn btn-success btn-lg" id="confirm-btn" disabled>✅ Xác nhận</button>
            </div>
          </div>
        </div>`,p.querySelector(`#back-to-select`).addEventListener(`click`,()=>{u(),S()});let a=p.querySelectorAll(`.quiz-option`),l=p.querySelector(`#confirm-btn`),C=e=>{u(),a.forEach(e=>e.classList.remove(`selected`)),e.classList.add(`selected`),m=e.dataset.val,l.disabled=!1},w=()=>{if(m===null)return;let e=String(m)===String(n.answer);a.forEach(t=>{t.disabled=!0,String(t.dataset.val)===String(n.answer)&&t.classList.add(`correct`),t.classList.contains(`selected`)&&!e&&t.classList.add(`incorrect`)}),l.disabled=!0,e?(f++,c()):(s(),r({text:n.text,answer:n.answer,options:n.options,source:`Bổ sung T${h}-N${g}`,week:h,day:g})),b(()=>{o++,o<i.length?_():x()},1300)};a.forEach(e=>e.addEventListener(`click`,()=>C(e))),l.addEventListener(`click`,w),y=d(p,(e,t)=>C(t),w)}function x(){y&&=(y(),null);let e=f,r=i.length,o;o=e>=r*.9?`excellent`:e>=r*.7?`good`:`try`,n(h,g,`extra-${t}`,o),o===`excellent`&&a(),l(),p.innerHTML=`
        <div class="reward-screen" style="position:relative"><div class="reward-content">
          <div class="reward-emoji">${o===`excellent`?`🏆`:o===`good`?`👍`:`💪`}</div>
          <div class="reward-title">${o===`excellent`?`Xuất sắc!`:o===`good`?`Tốt lắm!`:`Cố gắng thêm nào!`}</div>
          <div class="score-display">${e}/${r}</div>
          <div class="reward-stars">${o===`excellent`?`⭐⭐⭐`:o===`good`?`⭐⭐`:`⭐`}</div>
          <div class="reward-subtitle">${o===`excellent`?`Bé học rất tốt!`:o===`good`?`Bé đã làm tốt!`:`Hãy ôn lại bài nhé!`}</div>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:8px">
            <button class="btn btn-primary" onclick="navigateTo('#daily/${h}/${g}')">🏠 Về bài học</button>
            <button class="btn btn-secondary" id="retry-btn">🔄 Thử lại</button>
          </div>
        </div></div>`,p.querySelector(`#retry-btn`).addEventListener(`click`,()=>D(t))}_()}S()}export{p as renderExtraExercise};