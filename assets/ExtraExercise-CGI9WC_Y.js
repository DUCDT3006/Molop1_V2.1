import{t as e}from"./index-BEsP4iej.js";import{r as t}from"./lessons-ClRy_RxX.js";import{f as n,m as r,s as i,x as a}from"./state-Bmz0-fhI.js";import{t as o}from"./lifecycle-tNuMOIG-.js";import{i as s,n as c,r as l,t as u}from"./sfx-EDdN1PJ0.js";import{n as d,t as f}from"./keyboard-DXxqzEeo.js";import{t as p}from"./ttsTextRegistry-1tOQuBp5.js";function m(m,h){let{week:g,day:_}=h,v=t(g,_),y=i();if(!v){m.innerHTML=`<div style="padding:40px;text-align:center"><h2>Không tìm thấy bài học</h2></div>`;return}let b=null,{safeTimeout:x}=o(()=>{b&&=(b(),null)}),S=null;function C(){v.extraExercises,m.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#daily/${g}/${_}')">←</button>
        <div class="title">📝 Bài tập Bổ sung</div>
        <div class="star-counter">⭐ ${y.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge parent">👨‍👩‍👧 Phụ huynh hướng dẫn</div>
        <div class="instruction-box">
          💡 <strong>Dành cho phụ huynh:</strong> Chọn mức độ phù hợp để bé luyện thêm. Các bài tập được tạo từ nội dung đã học trong ngày.
         <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(p.EXTRA_PARENT_NOTE)}">🔊</button></div>
        <div class="level-select-grid">
          <div class="level-card unlocked" role="button" tabindex="0" data-mode="review">
            <div class="level-emoji">📖</div>
            <div class="level-name">Ôn tập cơ bản</div>
            <div class="level-stars">⭐</div>
            <div class="level-desc">Ôn lại kiến thức Toán + Tiếng Việt</div>
          </div>
          <div class="level-card unlocked" role="button" tabindex="0" data-mode="practice">
            <div class="level-emoji">✏️</div>
            <div class="level-name">Luyện thêm</div>
            <div class="level-stars">⭐⭐</div>
            <div class="level-desc">Bài tập nâng cao hơn một chút</div>
          </div>
          <div class="level-card unlocked" role="button" tabindex="0" data-mode="challenge">
            <div class="level-emoji">🏆</div>
            <div class="level-name">Thử thách</div>
            <div class="level-stars">⭐⭐⭐</div>
            <div class="level-desc">Bài tập tổng hợp khó hơn</div>
          </div>
        </div>
      </div>`,m.querySelectorAll(`.level-card.unlocked`).forEach(e=>{e.addEventListener(`click`,()=>{u(),S=e.dataset.mode,O(S)})}),f(m,`.level-card.unlocked`)}function w(e){let t=v.extraExercises||{};return e===`review`?t.review||T():e===`practice`?t.practice||E():e===`challenge`?t.challenge||D():T()}function T(){let e=[];if(v.basicMath&&v.basicMath.questions){let t=v.basicMath.questions[0];t&&e.push({text:t.text,answer:String(t.answer),options:t.options.map(String)})}if(v.basicVietnamese&&v.basicVietnamese.questions){let t=v.basicVietnamese.questions[0];t&&e.push({text:t.text,answer:t.answer,options:t.options})}return e.length<3&&e.push({text:p.FALLBACK_QUESTION,answer:`2`,options:[`1`,`2`,`3`,`4`]}),e}function E(){let e=[];return v.basicMath&&v.basicMath.questions&&v.basicMath.questions.forEach(t=>{e.push({text:t.text,answer:String(t.answer),options:t.options.map(String)})}),e.length>=2?e:T()}function D(){let e=[];return v.advanced&&v.advanced.forEach(t=>{e.push({text:t.text,answer:t.answer,options:t.options})}),v.basicVietnamese&&v.basicVietnamese.questions&&v.basicVietnamese.questions.forEach(t=>{e.push({text:t.text,answer:t.answer,options:t.options})}),e.length>=2?e:T()}function O(t){let i=w(t),o=0,f=0,p=null;function h(){b&&=(b(),null);let n=i[o];p=null,m.innerHTML=`
        <div class="header-bar">
          <button class="back-btn" id="back-to-select">←</button>
          <div class="title">📝 ${t===`review`?`Ôn tập`:t===`practice`?`Luyện thêm`:`Thử thách`}</div>
          <div class="star-counter">⭐ ${y.stars}</div>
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
        </div>`,m.querySelector(`#back-to-select`).addEventListener(`click`,()=>{u(),C()});let a=m.querySelectorAll(`.quiz-option`),l=m.querySelector(`#confirm-btn`),S=e=>{u(),a.forEach(e=>e.classList.remove(`selected`)),e.classList.add(`selected`),p=e.dataset.val,l.disabled=!1},w=()=>{if(p===null)return;let e=String(p)===String(n.answer);a.forEach(t=>{t.disabled=!0,String(t.dataset.val)===String(n.answer)&&t.classList.add(`correct`),t.classList.contains(`selected`)&&!e&&t.classList.add(`incorrect`)}),l.disabled=!0,e?(f++,c()):(s(),r({text:n.text,answer:n.answer,options:n.options,source:`Bổ sung T${g}-N${_}`,week:g,day:_})),x(()=>{o++,o<i.length?h():v()},1300)};a.forEach(e=>e.addEventListener(`click`,()=>S(e))),l.addEventListener(`click`,w),b=d(m,(e,t)=>S(t),w)}function v(){b&&=(b(),null);let e=f,r=i.length,o;o=e>=r*.9?`excellent`:e>=r*.7?`good`:`try`,n(g,_,`extra-${t}`,o),o===`excellent`&&a(),l(),m.innerHTML=`
        <div class="reward-screen" style="position:relative"><div class="reward-content">
          <div class="reward-emoji">${o===`excellent`?`🏆`:o===`good`?`👍`:`💪`}</div>
          <div class="reward-title">${o===`excellent`?`Xuất sắc!`:o===`good`?`Tốt lắm!`:`Cố gắng thêm nào!`}</div>
          <div class="score-display">${e}/${r}</div>
          <div class="reward-stars">${o===`excellent`?`⭐⭐⭐`:o===`good`?`⭐⭐`:`⭐`}</div>
          <div class="reward-subtitle">${o===`excellent`?`Bé học rất tốt!`:o===`good`?`Bé đã làm tốt!`:`Hãy ôn lại bài nhé!`}</div>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:8px">
            <button class="btn btn-primary" onclick="navigateTo('#daily/${g}/${_}')">🏠 Về bài học</button>
            <button class="btn btn-secondary" id="retry-btn">🔄 Thử lại</button>
          </div>
        </div></div>`,m.querySelector(`#retry-btn`).addEventListener(`click`,()=>O(t))}h()}C()}export{m as renderExtraExercise};