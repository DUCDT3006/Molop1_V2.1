import{t as e}from"./index-C5MmFDvj.js";import{i as t}from"./lessons-ClRy_RxX.js";import{S as n,_ as r,m as i,p as a,s as o,t as s,x as c}from"./state-Bmz0-fhI.js";import{t as l}from"./lifecycle-tNuMOIG-.js";import{i as u,n as d,r as f,t as p}from"./sfx-EDdN1PJ0.js";import{t as m}from"./keyboard-CDmwKm0v.js";function h(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}function g(e,t){return Math.floor(Math.random()*(t-e+1))+e}function _(e,t=0,n=20){let r=new Set([String(e)]),i=0;for(;r.size<4&&i<40;){i++;let a=e+g(-3,3);a>=t&&a<=n&&a!==e&&r.add(String(a))}return h([...r])}function v(e=8){let t=[];for(let n=0;n<e;n++){let e=n%5;if(e===0){let e=g(2,12),n=g(1,20-e),r=e+n;t.push({text:`${e} + ${n} = ?`,answer:String(r),options:_(r,0,20),explanation:`${e} + ${n} = ${r}`})}else if(e===1){let e=g(5,18),n=g(1,e-1),r=e-n;t.push({text:`${e} - ${n} = ?`,answer:String(r),options:_(r,0,20),explanation:`${e} - ${n} = ${r}`})}else if(e===2){let e=g(6,16),n=g(1,e-1),r=e-n;t.push({text:`? + ${n} = ${e}. Tìm số ?`,answer:String(r),options:_(r,0,18),explanation:`${r} + ${n} = ${e}`})}else if(e===3){let e=g(3,14),n=g(1,5),r=e+n;t.push({text:`${r} - ? = ${e}. Tìm số ?`,answer:String(n),options:_(n,0,15),explanation:`${r} - ${n} = ${e}`})}else{let e=g(2,9),n=g(1,9),r=e+n,i=Math.max(1,r+g(-2,2)),a=r>i?`>`:r<i?`<`:`=`;t.push({text:`Điền dấu thích hợp: ${e} + ${n} ? ${i}`,answer:a,options:[`>`,`<`,`=`],explanation:`${e} + ${n} = ${r}, so với ${i} điền dấu ${a}`})}}return t}function y(e=6){let n=[],r=[[`🍎`,`🍋`,`🍇`],[`🚀`,`🪐`,`⭐`],[`🐶`,`🐱`,`🐰`],[`🔺`,`🟦`,`⭕`]],i=t.flatMap(e=>e.mathPuzzles||[]);for(let t=0;t<e;t++)if(t%2==0){let e=g(0,2);if(e===0){let e=g(1,3),t=g(0,6),r=[t,t+e,t+2*e,t+3*e],i=t+4*e;n.push({text:`Tìm số tiếp theo: ${r.join(`, `)}, ?`,answer:String(i),options:_(i,0,25),explanation:`Mỗi số tăng thêm ${e}`})}else if(e===1){let e=g(1,2),t=g(8,14),r=[t,t-e,t-2*e],i=t-3*e;n.push({text:`Đếm lùi: ${r.join(`, `)}, ?`,answer:String(i),options:_(i,0,20),explanation:`Mỗi bước giảm ${e}`})}else{let[e,t,i]=r[g(0,r.length-1)],a=g(0,1)===0?[e,t,e,t,e]:[e,e,t,e,e];a[a.length-1]===e&&a[1]===t||a[1];let o=(a[0]===e&&a[1],t);n.push({text:`Hình nào tiếp theo: ${a.join(` `)} ❓`,answer:o,options:h([e,t,i]),explanation:`Quy luật lặp lại với ${e} và ${t}`})}}else if(i.length>0){let e=i[g(0,i.length-1)];n.push({text:e.text,answer:String(e.answer),options:e.options.map(String),explanation:e.explanation||``})}return n}function b(e=10){let n=[];for(let e of t)(e.basicMath?.questions||[]).forEach(e=>n.push({text:e.text,answer:String(e.answer),options:e.options.map(String),explanation:``})),(e.basicVietnamese?.questions||[]).forEach(e=>n.push({text:e.text,answer:String(e.answer),options:e.options.map(String),explanation:``})),(e.mathPuzzles||[]).forEach(e=>n.push({text:e.text,answer:String(e.answer),options:e.options.map(String),explanation:e.explanation||``})),(e.advanced||[]).forEach(e=>n.push({text:e.text,answer:String(e.answer),options:e.options.map(String),explanation:``})),(e.bossFight||[]).forEach(e=>n.push({text:e.text,answer:String(e.answer),options:e.options.map(String),explanation:``}));return h(n).slice(0,e)}function x(){let e=[[0,1,2,3],[2,3,0,1],[1,0,3,2],[3,2,1,0]].map(e=>[...e]);Math.random()<.5&&([e[0],e[1]]=[e[1],e[0]]),Math.random()<.5&&([e[2],e[3]]=[e[3],e[2]]),Math.random()<.5&&(e=[e[2],e[3],e[0],e[1]]);let t=(t,n)=>e.forEach(e=>{[e[t],e[n]]=[e[n],e[t]]});Math.random()<.5&&t(0,1),Math.random()<.5&&t(2,3),Math.random()<.5&&(t(0,2),t(1,3));let n=h([0,1,2,3]),r=e.map(e=>e.map(e=>n[e]));return{initial:r.map(e=>{let t=[...e];return h([0,1,2,3]).slice(0,2).forEach(e=>{t[e]=-1}),t}),solution:r}}function S(t){let h=null,{safeTimeout:g,isDisposed:_}=l(()=>{h&&=(h(),null)});function S(){h&&=(h(),null);let e=o();t.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#dashboard')">←</button>
        <div class="title">♾️ Luyện tập Vô hạn</div>
        <div class="star-counter">⭐ ${e.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge practice">♾️ Chế độ Không giới hạn</div>
        <div class="instruction-box">
          Đề bài được tạo mới ngẫu nhiên mỗi lượt chơi! Hoàn thành để tích thêm sao và rèn phản xạ thật nhanh nhé!
          <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="Đề bài được tạo mới ngẫu nhiên mỗi lượt chơi! Hoàn thành để tích thêm sao nhé!">🔊</button>
        </div>

        <div class="endless-stats">
          <div class="memory-stat">
            <div class="stat-val">${e.endlessPlayed||0}</div>
            <div class="stat-label">Lượt đã luyện</div>
          </div>
          <div class="memory-stat">
            <div class="stat-val">${e.endlessBest||0}</div>
            <div class="stat-label">Điểm cao nhất</div>
          </div>
        </div>

        <div class="level-select-grid">
          <div class="level-card unlocked" data-endless-mode="math">
            <div class="level-emoji">🔢</div>
            <div class="level-name">Toán Siêu Tốc</div>
            <div class="level-desc">8 câu cộng trừ, tìm x, so sánh (PV 0–20)</div>
          </div>
          <div class="level-card unlocked" data-endless-mode="sudoku">
            <div class="level-emoji">🧩</div>
            <div class="level-name">Sudoku Vô Hạn</div>
            <div class="level-desc">Bảng 4×4 ngẫu nhiên mới mỗi ván + Gợi ý</div>
          </div>
          <div class="level-card unlocked" data-endless-mode="logic">
            <div class="level-emoji">🔎</div>
            <div class="level-name">Quy luật & Tư duy</div>
            <div class="level-desc">6 câu dãy số, hình ảnh & toán đố TIMO</div>
          </div>
          <div class="level-card unlocked" data-endless-mode="mixed">
            <div class="level-emoji">🎲</div>
            <div class="level-name">Tổng hợp 4 Tuần</div>
            <div class="level-desc">10 câu chọn ngẫu nhiên Toán, TV & HSG</div>
          </div>
        </div>
      </div>`,t.querySelectorAll(`[data-endless-mode]`).forEach(e=>{e.addEventListener(`click`,()=>{p();let t=e.dataset.endlessMode;t===`math`?C(`🔢 Toán Siêu Tốc`,v(8)):t===`logic`?C(`🔎 Quy luật & Tư duy`,y(6)):t===`mixed`?C(`🎲 Tổng hợp 4 Tuần`,b(10)):t===`sudoku`&&T()})})}function C(n,r){let a=0,s=0,c=null;function l(){if(_())return;h&&=(h(),null);let f=o(),v=r[a];c=null,t.innerHTML=`
        <div class="header-bar">
          <button class="back-btn" id="back-endless-menu">←</button>
          <div class="title">${n}</div>
          <div class="star-counter">⭐ ${f.stars}</div>
        </div>
        <div class="game-container">
          <div class="game-card">
            <div class="question-counter">Câu ${a+1} / ${r.length}</div>
            <div class="progress-bar" style="margin-bottom:18px">
              <div class="progress-bar-fill" style="width:${a/r.length*100}%"></div>
            </div>
            <div class="question-text">${v.text} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(v.text)}">🔊</button></div>
            <div class="quiz-options">
              ${v.options.map(t=>`<button class="quiz-option" data-val="${e(String(t))}">${t}</button>`).join(``)}
            </div>
            <div style="text-align:center;margin-top:16px">
              <button class="btn btn-success btn-lg" id="confirm-btn" disabled>✅ Xác nhận</button>
            </div>
            <div id="explanation" style="display:none" class="explanation-box"></div>
          </div>
        </div>`,t.querySelector(`#back-endless-menu`).addEventListener(`click`,()=>{p(),S()});let y=t.querySelectorAll(`.quiz-option`),b=t.querySelector(`#confirm-btn`),x=e=>{p(),y.forEach(e=>e.classList.remove(`selected`)),e.classList.add(`selected`),c=e.dataset.val,b.disabled=!1},C=()=>{if(c===null)return;let e=String(c)===String(v.answer);if(y.forEach(t=>{t.disabled=!0,String(t.dataset.val)===String(v.answer)&&t.classList.add(`correct`),t.classList.contains(`selected`)&&!e&&t.classList.add(`incorrect`)}),b.disabled=!0,e?(s++,d()):(u(),i({text:v.text,answer:v.answer,options:v.options,explanation:v.explanation||``,source:n,week:0,day:0})),v.explanation){let n=t.querySelector(`#explanation`);n&&(n.style.display=`block`,n.innerHTML=`<div class="explanation-icon">${e?`✅`:`📖`}</div><div>${v.explanation}</div>`)}g(()=>{a++,a<r.length?l():w(n,s,r)},v.explanation?1500:1100)};y.forEach(e=>e.addEventListener(`click`,()=>x(e))),b.addEventListener(`click`,C),h=m(t,(e,t)=>x(t),C)}l()}function w(e,n,r){h&&=(h(),null);let i=r.length,{reward:o}=a(n,i),s=Math.round(n/i*100);s>=80&&c(),f(),t.innerHTML=`
      <div class="reward-screen" style="position:relative">
        <div class="reward-content">
          <div class="reward-emoji">${s>=80?`🏆`:s>=50?`🌟`:`💪`}</div>
          <div class="reward-title">Hoàn thành ${e}!</div>
          <div class="score-display">${n}/${i}</div>
          <div class="reward-stars">+${o} ⭐</div>
          <div class="reward-subtitle">Đúng ${s}% — Trí tuệ ngày càng sắc bén!</div>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
            <button class="btn btn-primary" id="endless-again">🔄 Chơi lượt mới</button>
            <button class="btn btn-ghost" onclick="navigateTo('#dashboard')">🏠 Về trang chủ</button>
          </div>
        </div>
      </div>`,t.querySelector(`#endless-again`).addEventListener(`click`,()=>{p(),S()})}function T(){let{initial:e,solution:i}=x(),a=Math.random()<.5,l=a?[`🍎`,`🍉`,`🍋`,`🍇`]:[`1`,`2`,`3`,`4`],d=e.map(e=>[...e]),m=null;function h(){let _=o();t.innerHTML=`
        <div class="header-bar">
          <button class="back-btn" id="back-endless-menu">←</button>
          <div class="title">🧩 Sudoku Vô Hạn (${a?`Hình`:`Số`})</div>
          <div class="star-counter">⭐ ${_.stars}</div>
        </div>
        <div class="game-container">
          <div class="instruction-box">
            Mỗi hàng, mỗi cột và mỗi ô vuông 2×2 đều có đủ 4 ${a?`hình`:`số`} khác nhau!
            <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="Điền sao cho mỗi hàng và mỗi cột đều có đủ 4 loại khác nhau!">🔊</button>
          </div>
          <div style="text-align:center">
            <div class="sudoku-grid sudoku-4x4">
              ${d.map((t,n)=>t.map((t,r)=>{let i=e[n][r]!==-1,a=m&&m[0]===n&&m[1]===r,o=`sudoku-cell`;return i?o+=` filled`:t===-1&&(o+=` empty`),a&&(o+=` selected`),r===1&&(o+=` border-right-thick`),n===1&&(o+=` border-bottom-thick`),`<div class="${o}" data-r="${n}" data-c="${r}">${t===-1?``:l[t]}</div>`}).join(``)).join(``)}
            </div>
          </div>
          <div style="text-align:center;margin:16px 0">
            <div class="symbol-picker">
              ${l.map((e,t)=>`<button class="symbol-btn" data-idx="${t}">${e}</button>`).join(``)}
              <button class="symbol-btn" data-idx="-1">❌</button>
            </div>
          </div>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:16px">
            <button class="btn btn-success" id="check-btn">✅ Kiểm tra</button>
            <button class="btn btn-ghost" id="hint-cell-btn">💡 Gợi ý 1 ô</button>
            <button class="btn btn-ghost" id="new-board-btn">🎲 Bảng mới</button>
          </div>
          <div id="result-msg" style="text-align:center;margin-top:14px;font-weight:700;min-height:24px"></div>
        </div>`,t.querySelector(`#back-endless-menu`).addEventListener(`click`,()=>{p(),S()}),t.querySelector(`#new-board-btn`).addEventListener(`click`,()=>{p(),T()}),t.querySelectorAll(`.sudoku-cell:not(.filled)`).forEach(e=>{e.addEventListener(`click`,()=>{p(),m=[parseInt(e.dataset.r,10),parseInt(e.dataset.c,10)],h()})}),t.querySelectorAll(`.symbol-btn`).forEach(e=>{e.addEventListener(`click`,()=>{if(!m)return;p();let[t,n]=m;d[t][n]=parseInt(e.dataset.idx,10),h()})}),t.querySelector(`#hint-cell-btn`).addEventListener(`click`,()=>{let n=[];for(let t=0;t<4;t++)for(let r=0;r<4;r++)e[t][r]===-1&&d[t][r]!==i[t][r]&&n.push([t,r]);if(n.length===0)return;let[r,a]=n[0];d[r][a]=i[r][a],m=[r,a],p(),h();let o=t.querySelector(`#result-msg`);o&&(o.textContent=`💡 Đã gợi ý 1 ô giúp bé!`,o.style.color=`var(--warning)`)}),t.querySelector(`#check-btn`).addEventListener(`click`,()=>{let e=!0,a=!0;for(let t=0;t<4;t++)for(let n=0;n<4;n++)d[t][n]===-1?e=!1:d[t][n]!==i[t][n]&&(a=!1);let o=t.querySelector(`#result-msg`);if(!e){u(),o&&(o.textContent=`Vẫn còn ô trống! 📝`,o.style.color=`var(--warning)`);return}if(!a){u(),o&&(o.textContent=`Có ô chưa khớp, bé thử kiểm tra lại hàng và cột nhé! 🔧`,o.style.color=`var(--danger)`);return}let l=s(2);n(l),r(l),c(),f(),g(()=>{t.innerHTML=`
            <div class="reward-screen" style="position:relative">
              <div class="reward-content">
                <div class="reward-emoji">🧩</div>
                <div class="reward-title">Giải Sudoku Vô Hạn thành công!</div>
                <div class="reward-stars">+2 ⭐</div>
                <div class="reward-subtitle">Siêu logic! Làm thêm ván mới nhé?</div>
                <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
                  <button class="btn btn-primary" id="again-sudoku">🎲 Ván mới</button>
                  <button class="btn btn-ghost" id="back-menu-btn">📋 Chọn chế độ</button>
                </div>
              </div>
            </div>`,t.querySelector(`#again-sudoku`).addEventListener(`click`,()=>{p(),T()}),t.querySelector(`#back-menu-btn`).addEventListener(`click`,()=>{p(),S()})},400)})}h()}S()}export{S as renderEndlessPractice};