import{t as e}from"./index-C5MmFDvj.js";import{r as t}from"./lessons-ClRy_RxX.js";import{f as n,s as r,x as i}from"./state-Bmz0-fhI.js";import{t as a}from"./lifecycle-tNuMOIG-.js";import{i as o,r as s,t as c}from"./sfx-EDdN1PJ0.js";import{t as l}from"./ttsTextRegistry-1tOQuBp5.js";function u(u,d){let{week:f,day:p}=d,m=t(f,p),h=r();if(!m){u.innerHTML=`<div style="padding:40px;text-align:center"><h2>Không tìm thấy bài học</h2></div>`;return}let{safeTimeout:g}=a(),_=null,v=null;function y(){u.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#daily/${f}/${p}')">←</button>
        <div class="title">🧩 Sudoku Hoa Quả</div>
        <div class="star-counter">⭐ ${h.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge practice">🎮 Thực hành - Sudoku</div>
        <div class="instruction-box">${l.SUDOKU_CHOOSE_SIZE} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(l.SUDOKU_CHOOSE_SIZE)}">🔊</button></div>
        <div class="level-select-grid">
          ${[{id:`3x3`,size:3,name:`Lưới 3×3`,emoji:`🌱`,desc:`3 ký hiệu, lưới nhỏ`,unlocked:!0},{id:`4x4`,size:4,name:`Lưới 4×4`,emoji:`🌿`,desc:`4 ký hiệu, lưới vừa`,unlocked:!0},{id:`6x6`,size:6,name:`Lưới 6×6`,emoji:`🌳`,desc:`6 ký hiệu, lưới lớn`,unlocked:!0}].map(e=>`
            <div class="level-card ${e.unlocked?`unlocked`:`locked`}" data-size="${e.id}">
              <div class="level-emoji">${e.unlocked?e.emoji:`🔒`}</div>
              <div class="level-name">${e.name}</div>
              <div class="level-desc">${e.unlocked?e.desc:`Chưa mở khóa!`}</div>
            </div>
          `).join(``)}
        </div>
      </div>`,u.querySelectorAll(`.level-card.unlocked`).forEach(e=>{e.addEventListener(`click`,()=>{_=e.dataset.size,b()})})}function b(){u.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" id="back-to-size">←</button>
        <div class="title">🧩 Sudoku - ${_.toUpperCase()}</div>
        <div class="star-counter">⭐ ${h.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge practice">🎮 Chọn Kiểu Chơi</div>
        <div class="instruction-box">${l.SUDOKU_CHOOSE_MODE} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(l.SUDOKU_CHOOSE_MODE)}">🔊</button></div>
        <div class="level-select-grid">
          ${[{id:`number`,name:`Chơi với Số`,emoji:`🔢`,desc:`Dùng các con số`},{id:`shape`,name:`Chơi với Hình`,emoji:`🍎`,desc:`Dùng các emoji hoa quả`}].map(e=>`
            <div class="level-card unlocked" data-mode="${e.id}">
              <div class="level-emoji">${e.emoji}</div>
              <div class="level-name">${e.name}</div>
              <div class="level-desc">${e.desc}</div>
            </div>
          `).join(``)}
        </div>
      </div>`,u.querySelector(`#back-to-size`).addEventListener(`click`,y),u.querySelectorAll(`.level-card[data-mode]`).forEach(e=>{e.addEventListener(`click`,()=>{v=e.dataset.mode,w()})})}function x(e,t){if(t===`number`){if(e===3)return[`1`,`2`,`3`];if(e===4)return[`1`,`2`,`3`,`4`];if(e===6)return[`1`,`2`,`3`,`4`,`5`,`6`]}else{if(e===3)return[`🍎`,`🍉`,`🍋`];if(e===4)return[`🍎`,`🍉`,`🍋`,`🍇`];if(e===6)return[`🍎`,`🍉`,`🍋`,`🍇`,`🍓`,`🍊`]}return[`1`,`2`,`3`]}function S(e,t,n){let r=e;for(let e=0;e<r;e++){let t=new Set;for(let i=0;i<r;i++){let a=n[e][i];if(a<0||a>=r)throw Error(`Invalid value ${a} at [${e}][${i}]`);if(t.has(a))throw Error(`Duplicate ${a} in row ${e}`);t.add(a)}}for(let e=0;e<r;e++){let t=new Set;for(let i=0;i<r;i++){let r=n[i][e];if(t.has(r))throw Error(`Duplicate ${r} in column ${e}`);t.add(r)}}if(e!==3){if(e===4)for(let e=0;e<2;e++)for(let t=0;t<2;t++){let r=new Set;for(let i=0;i<2;i++)for(let a=0;a<2;a++){let o=e*2+i,s=t*2+a,c=n[o][s];if(r.has(c))throw Error(`Duplicate ${c} in block [${e}][${t}]`);r.add(c)}}else if(e===6)for(let e=0;e<3;e++)for(let t=0;t<2;t++){let r=new Set;for(let i=0;i<2;i++)for(let a=0;a<3;a++){let o=e*2+i,s=t*3+a,c=n[o][s];if(r.has(c))throw Error(`Duplicate ${c} in block [${e}][${t}]`);r.add(c)}}}for(let e=0;e<r;e++)for(let i=0;i<r;i++){let r=t[e][i];if(r!==-1&&r!==n[e][i])throw Error(`Initial value mismatch at [${e}][${i}]: ${r} != ${n[e][i]}`)}}function C(e,t){let n=parseInt(e.split(`x`)[0],10);if(n===3){let e=m.sudoku3x3,r=e?.solution||[[0,1,2],[1,2,0],[2,0,1]],i=e?.initial||[[0,-1,2],[-1,2,-1],[2,-1,1]],a=t===`shape`&&e?.symbols?.length===3?e.symbols:x(3,t);return S(n,i,r),{size:3,symbols:a,initial:i,solution:r}}if(n===4){let e=m.sudoku,r=e?.solution||[[0,3,2,1],[1,2,3,0],[2,1,0,3],[3,0,1,2]],i=e?.initial||[[0,-1,2,-1],[-1,2,-1,0],[2,-1,0,-1],[-1,0,-1,2]],a=t===`shape`&&e?.symbols?.length===4?e.symbols:x(4,t);return S(n,i,r),{size:4,symbols:a,initial:i,solution:r}}if(n===6){let e=x(6,t),r=[[0,1,2,3,4,5],[3,4,5,0,1,2],[1,2,0,4,5,3],[4,5,3,1,2,0],[2,0,1,5,3,4],[5,3,4,2,0,1]],i=[[0,-1,2,3,-1,5],[-1,4,-1,0,1,-1],[1,2,0,-1,5,3],[-1,-1,3,1,2,0],[2,0,-1,5,-1,4],[5,-1,4,-1,0,1]];return S(n,i,r),{size:6,symbols:e,initial:i,solution:r}}return{size:3,symbols:x(3,t),initial:[[0,-1,2],[-1,2,-1],[2,-1,1]],solution:[[0,1,2],[1,2,0],[2,0,1]]}}function w(){let t=C(_,v),r=t.size,a=t.symbols,d=t.initial.map(e=>[...e]),m=null;function x(){let n=r===3?l.SUDOKU_INSTRUCTION_3x3:r===6?l.SUDOKU_INSTRUCTION_6x6:l.SUDOKU_INSTRUCTION_4x4,i=v===`number`?`Điền số sao cho mỗi hàng và mỗi cột đều có đủ ${r} số khác nhau!`:n,s=v===`number`?`Số`:`Hình`;u.innerHTML=`
        <div class="header-bar">
          <button class="back-btn" id="back-to-mode">←</button>
          <div class="title">🧩 Sudoku ${r}×${r} (${s})</div>
          <div class="star-counter">⭐ ${h.stars}</div>
        </div>
        <div class="game-container">
          <div class="section-badge practice">🎮 ${r}×${r} - ${s}</div>
          <div class="instruction-box">${i} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(n)}">🔊</button></div>
          <div style="text-align:center">
            <div class="sudoku-grid sudoku-${r}x${r}" id="sudoku-grid">
              ${d.map((e,n)=>e.map((e,i)=>{let o=t.initial[n][i]!==-1,s=e===-1,c=m&&m[0]===n&&m[1]===i,l=`sudoku-cell`;o?l+=` filled`:s&&(l+=` empty`),c&&(l+=` selected`),r===6&&(i===2&&(l+=` border-right-thick`),(n===1||n===3)&&(l+=` border-bottom-thick`));let u=e===-1?``:a[e];return`<div class="${l}" data-r="${n}" data-c="${i}">${u}</div>`}).join(``)).join(``)}
            </div>
          </div>
          <div style="text-align:center;margin:16px 0">
            <h4 style="margin-bottom:10px">Chọn ${v===`number`?`số`:`emoji`} để điền:</h4>
            <div class="symbol-picker">
              ${a.map((e,t)=>`<button class="symbol-btn" data-idx="${t}">${e}</button>`).join(``)}
              <button class="symbol-btn" data-idx="-1" style="font-size:1.2rem">❌</button>
            </div>
          </div>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:16px">
            <button class="btn btn-success" id="check-btn">✅ Kiểm tra</button>
            <button class="btn btn-ghost" id="hint-cell-btn">💡 Gợi ý 1 ô</button>
            <button class="btn btn-ghost" id="reset-btn">🔄 Làm lại</button>
          </div>
          <div id="result-msg" style="text-align:center;margin-top:16px;font-size:1.05rem;font-weight:700;min-height:24px"></div>
        </div>`,u.querySelector(`#back-to-mode`).addEventListener(`click`,()=>{c(),b()}),u.querySelectorAll(`.sudoku-cell:not(.filled)`).forEach(e=>{e.addEventListener(`click`,()=>{c(),m=[parseInt(e.dataset.r),parseInt(e.dataset.c)],x()})}),u.querySelectorAll(`.symbol-btn`).forEach(e=>{e.addEventListener(`click`,()=>{if(!m){o(),S(`Hãy chọn một ô trống trước!`,`var(--warning)`);return}let[n,r]=m;t.initial[n][r]===-1&&(c(),d[n][r]=parseInt(e.dataset.idx),x())})}),u.querySelector(`#hint-cell-btn`).addEventListener(`click`,()=>{let e=[];for(let n=0;n<r;n++)for(let i=0;i<r;i++)t.initial[n][i]===-1&&d[n][i]!==t.solution[n][i]&&e.push([n,i]);if(e.length===0){S(`Tất cả các ô đã điền khớp đáp án rồi! 🌟`,`var(--success)`);return}let[n,i]=e[0];d[n][i]=t.solution[n][i],m=[n,i],c(),x(),S(`💡 Đã gợi ý 1 ô giúp bé!`,`var(--warning)`)}),u.querySelector(`#check-btn`).addEventListener(`click`,()=>w(t,d,r)),u.querySelector(`#reset-btn`).addEventListener(`click`,()=>{c(),d=t.initial.map(e=>[...e]),m=null,x()})}function S(e,t){let n=u.querySelector(`#result-msg`);n&&(n.textContent=e,n.style.color=t)}function w(e,t,r){let a=!0,c=!0,l=u.querySelectorAll(`.sudoku-cell`);l.forEach(e=>{e.classList.remove(`error`,`success-cell`)});for(let e=0;e<r;e++)for(let n=0;n<r;n++){let i=l[e*r+n];t[e][n]===-1&&(a=!1,i.classList.add(`error`))}if(!a){o(),S(`Vẫn còn ô trống! 📝`,`var(--warning)`);return}for(let n=0;n<r;n++)for(let i=0;i<r;i++){let a=t[n][i],o=!0;for(let e=0;e<r;e++)e!==i&&t[n][e]===a&&(o=!1);for(let e=0;e<r;e++)e!==n&&t[e][i]===a&&(o=!1);if(r===4){let e=Math.floor(n/2)*2,r=Math.floor(i/2)*2;for(let s=0;s<2;s++)for(let c=0;c<2;c++)(e+s!==n||r+c!==i)&&t[e+s][r+c]===a&&(o=!1)}else if(r===6){let e=Math.floor(n/2)*2,r=Math.floor(i/3)*3;for(let s=0;s<2;s++)for(let c=0;c<3;c++)(e+s!==n||r+c!==i)&&t[e+s][r+c]===a&&(o=!1)}let s=l[n*r+i];o?s.classList.add(`success-cell`):(c=!1,e.initial[n][i]===-1&&s.classList.add(`error`))}c?(n(f,p,`sudoku`,r>=6?`excellent`:r>=4?`good`:`ok`),i(),s(),g(()=>{u.innerHTML=`
            <div class="reward-screen" style="position:relative"><div class="reward-content">
              <div class="reward-emoji">🧩</div>
              <div class="reward-title">Giải Sudoku ${r}×${r} thành công!</div>
              <div class="reward-stars">${`⭐`.repeat(r===6?3:r>=4?2:1)}</div>
              <div class="reward-subtitle">Xuất sắc! Bạn đã hoàn thành!</div>
              <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
                <button class="btn btn-primary" onclick="navigateTo('#daily/${f}/${p}')">📋 Quay lại</button>
                <button class="btn btn-accent" id="play-again-btn">🔄 Chơi lại</button>
              </div>
            </div></div>`;let e=u.querySelector(`#play-again-btn`);e&&e.addEventListener(`click`,()=>y())},800)):(o(),S(`Có ô sai rồi! Thử sửa lại nhé! 🔧`,`var(--danger)`))}x()}y()}export{u as renderSudoku};