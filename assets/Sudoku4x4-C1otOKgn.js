import{t as e}from"./index-Dk5ECIc7.js";import{a as t,c as n,i as r,n as i}from"./state-DJ1ESoyh.js";import{t as a}from"./lifecycle-tNuMOIG-.js";import{t as o}from"./ttsTextRegistry-1tOQuBp5.js";function s(s,c){let{week:l,day:u}=c,d=n(l,u),f=i();if(!d){s.innerHTML=`<div style="padding:40px;text-align:center"><h2>Không tìm thấy bài học</h2></div>`;return}let{safeTimeout:p}=a(),m=null,h=null;function g(){s.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#daily/${l}/${u}')">←</button>
        <div class="title">🧩 Sudoku Hoa Quả</div>
        <div class="star-counter">⭐ ${f.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge practice">🎮 Thực hành - Sudoku</div>
        <div class="instruction-box">${o.SUDOKU_CHOOSE_SIZE} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(o.SUDOKU_CHOOSE_SIZE)}">🔊</button></div>
        <div class="level-select-grid">
          ${[{id:`3x3`,size:3,name:`Lưới 3×3`,emoji:`🌱`,desc:`3 ký hiệu, lưới nhỏ`,unlocked:!0},{id:`4x4`,size:4,name:`Lưới 4×4`,emoji:`🌿`,desc:`4 ký hiệu, lưới vừa`,unlocked:!0},{id:`6x6`,size:6,name:`Lưới 6×6`,emoji:`🌳`,desc:`6 ký hiệu, lưới lớn`,unlocked:!0}].map(e=>`
            <div class="level-card ${e.unlocked?`unlocked`:`locked`}" data-size="${e.id}">
              <div class="level-emoji">${e.unlocked?e.emoji:`🔒`}</div>
              <div class="level-name">${e.name}</div>
              <div class="level-desc">${e.unlocked?e.desc:`Chưa mở khóa!`}</div>
            </div>
          `).join(``)}
        </div>
      </div>`,s.querySelectorAll(`.level-card.unlocked`).forEach(e=>{e.addEventListener(`click`,()=>{m=e.dataset.size,_()})})}function _(){s.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" id="back-to-size">←</button>
        <div class="title">🧩 Sudoku - ${m.toUpperCase()}</div>
        <div class="star-counter">⭐ ${f.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge practice">🎮 Chọn Kiểu Chơi</div>
        <div class="instruction-box">${o.SUDOKU_CHOOSE_MODE} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(o.SUDOKU_CHOOSE_MODE)}">🔊</button></div>
        <div class="level-select-grid">
          ${[{id:`number`,name:`Chơi với Số`,emoji:`🔢`,desc:`Dùng các con số`},{id:`shape`,name:`Chơi với Hình`,emoji:`🍎`,desc:`Dùng các emoji hoa quả`}].map(e=>`
            <div class="level-card unlocked" data-mode="${e.id}">
              <div class="level-emoji">${e.emoji}</div>
              <div class="level-name">${e.name}</div>
              <div class="level-desc">${e.desc}</div>
            </div>
          `).join(``)}
        </div>
      </div>`,s.querySelector(`#back-to-size`).addEventListener(`click`,g),s.querySelectorAll(`.level-card[data-mode]`).forEach(e=>{e.addEventListener(`click`,()=>{h=e.dataset.mode,x()})})}function v(e,t){if(t===`number`){if(e===3)return[`1`,`2`,`3`];if(e===4)return[`1`,`2`,`3`,`4`];if(e===6)return[`1`,`2`,`3`,`4`,`5`,`6`]}else{if(e===3)return[`🍎`,`🍉`,`🍋`];if(e===4)return[`🍎`,`🍉`,`🍋`,`🍇`];if(e===6)return[`🍎`,`🍉`,`🍋`,`🍇`,`🍓`,`🍊`]}return[`1`,`2`,`3`]}function y(e,t,n){let r=e;for(let e=0;e<r;e++){let t=new Set;for(let i=0;i<r;i++){let a=n[e][i];if(a<0||a>=r)throw Error(`Invalid value ${a} at [${e}][${i}]`);if(t.has(a))throw Error(`Duplicate ${a} in row ${e}`);t.add(a)}}for(let e=0;e<r;e++){let t=new Set;for(let i=0;i<r;i++){let r=n[i][e];if(t.has(r))throw Error(`Duplicate ${r} in column ${e}`);t.add(r)}}if(e!==3){if(e===4)for(let e=0;e<2;e++)for(let t=0;t<2;t++){let r=new Set;for(let i=0;i<2;i++)for(let a=0;a<2;a++){let o=e*2+i,s=t*2+a,c=n[o][s];if(r.has(c))throw Error(`Duplicate ${c} in block [${e}][${t}]`);r.add(c)}}else if(e===6)for(let e=0;e<3;e++)for(let t=0;t<2;t++){let r=new Set;for(let i=0;i<2;i++)for(let a=0;a<3;a++){let o=e*2+i,s=t*3+a,c=n[o][s];if(r.has(c))throw Error(`Duplicate ${c} in block [${e}][${t}]`);r.add(c)}}}for(let e=0;e<r;e++)for(let i=0;i<r;i++){let r=t[e][i];if(r!==-1&&r!==n[e][i])throw Error(`Initial value mismatch at [${e}][${i}]: ${r} != ${n[e][i]}`)}}function b(e,t){let n=parseInt(e.split(`x`)[0],10);if(n===3){let e=d.sudoku3x3,r=e?.solution||[[0,1,2],[1,2,0],[2,0,1]],i=e?.initial||[[0,-1,2],[-1,2,-1],[2,-1,1]],a=t===`shape`&&e?.symbols?.length===3?e.symbols:v(3,t);return y(n,i,r),{size:3,symbols:a,initial:i,solution:r}}if(n===4){let e=d.sudoku,r=e?.solution||[[0,3,2,1],[1,2,3,0],[2,1,0,3],[3,0,1,2]],i=e?.initial||[[0,-1,2,-1],[-1,2,-1,0],[2,-1,0,-1],[-1,0,-1,2]],a=t===`shape`&&e?.symbols?.length===4?e.symbols:v(4,t);return y(n,i,r),{size:4,symbols:a,initial:i,solution:r}}if(n===6){let e=v(6,t),r=[[0,1,2,3,4,5],[3,4,5,0,1,2],[1,2,0,4,5,3],[4,5,3,1,2,0],[2,0,1,5,3,4],[5,3,4,2,0,1]],i=[[0,-1,2,3,-1,5],[-1,4,-1,0,1,-1],[1,2,0,-1,5,3],[-1,-1,3,1,2,0],[2,0,-1,5,-1,4],[5,-1,4,-1,0,1]];return y(n,i,r),{size:6,symbols:e,initial:i,solution:r}}return{size:3,symbols:v(3,t),initial:[[0,-1,2],[-1,2,-1],[2,-1,1]],solution:[[0,1,2],[1,2,0],[2,0,1]]}}function x(){let n=b(m,h),i=n.size,a=n.symbols,c=n.initial.map(e=>[...e]),d=null;function v(){let t=i===3?o.SUDOKU_INSTRUCTION_3x3:i===6?o.SUDOKU_INSTRUCTION_6x6:o.SUDOKU_INSTRUCTION_4x4,r=h===`number`?`Điền số sao cho mỗi hàng và mỗi cột đều có đủ ${i} số khác nhau!`:t,l=h===`number`?`Số`:`Hình`;s.innerHTML=`
        <div class="header-bar">
          <button class="back-btn" id="back-to-mode">←</button>
          <div class="title">🧩 Sudoku ${i}×${i} (${l})</div>
          <div class="star-counter">⭐ ${f.stars}</div>
        </div>
        <div class="game-container">
          <div class="section-badge practice">🎮 ${i}×${i} - ${l}</div>
          <div class="instruction-box">${r} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(t)}">🔊</button></div>
          <div style="text-align:center">
            <div class="sudoku-grid sudoku-${i}x${i}" id="sudoku-grid">
              ${c.map((e,t)=>e.map((e,r)=>{let o=n.initial[t][r]!==-1,s=e===-1,c=d&&d[0]===t&&d[1]===r,l=`sudoku-cell`;o?l+=` filled`:s&&(l+=` empty`),c&&(l+=` selected`),i===6&&(r===2&&(l+=` border-right-thick`),(t===1||t===3)&&(l+=` border-bottom-thick`));let u=e===-1?``:a[e];return`<div class="${l}" data-r="${t}" data-c="${r}">${u}</div>`}).join(``)).join(``)}
            </div>
          </div>
          <div style="text-align:center;margin:16px 0">
            <h4 style="margin-bottom:10px">Chọn ${h===`number`?`số`:`emoji`} để điền:</h4>
            <div class="symbol-picker">
              ${a.map((e,t)=>`<button class="symbol-btn" data-idx="${t}">${e}</button>`).join(``)}
              <button class="symbol-btn" data-idx="-1" style="font-size:1.2rem">❌</button>
            </div>
          </div>
          <div style="display:flex;gap:10px;justify-content:center;margin-top:16px">
            <button class="btn btn-success" id="check-btn">✅ Kiểm tra</button>
            <button class="btn btn-ghost" id="reset-btn">🔄 Làm lại</button>
          </div>
          <div id="result-msg" style="text-align:center;margin-top:16px;font-size:1.05rem;font-weight:700;min-height:24px"></div>
        </div>`,s.querySelector(`#back-to-mode`).addEventListener(`click`,_),s.querySelectorAll(`.sudoku-cell:not(.filled)`).forEach(e=>{e.addEventListener(`click`,()=>{d=[parseInt(e.dataset.r),parseInt(e.dataset.c)],v()})}),s.querySelectorAll(`.symbol-btn`).forEach(e=>{e.addEventListener(`click`,()=>{if(!d){y(`Hãy chọn một ô trống trước!`,`var(--warning)`);return}let[t,r]=d;n.initial[t][r]===-1&&(c[t][r]=parseInt(e.dataset.idx),v())})}),s.querySelector(`#check-btn`).addEventListener(`click`,()=>x(n,c,i)),s.querySelector(`#reset-btn`).addEventListener(`click`,()=>{c=n.initial.map(e=>[...e]),d=null,v()})}function y(e,t){let n=s.querySelector(`#result-msg`);n&&(n.textContent=e,n.style.color=t)}function x(e,n,i){let a=!0,o=!0,c=s.querySelectorAll(`.sudoku-cell`);c.forEach(e=>{e.classList.remove(`error`,`success-cell`)});for(let e=0;e<i;e++)for(let t=0;t<i;t++){let r=c[e*i+t];n[e][t]===-1&&(a=!1,r.classList.add(`error`))}if(!a){y(`Vẫn còn ô trống! 📝`,`var(--warning)`);return}for(let t=0;t<i;t++)for(let r=0;r<i;r++){let a=n[t][r],s=!0;for(let e=0;e<i;e++)e!==r&&n[t][e]===a&&(s=!1);for(let e=0;e<i;e++)e!==t&&n[e][r]===a&&(s=!1);if(i===4){let e=Math.floor(t/2)*2,i=Math.floor(r/2)*2;for(let o=0;o<2;o++)for(let c=0;c<2;c++)(e+o!==t||i+c!==r)&&n[e+o][i+c]===a&&(s=!1)}else if(i===6){let e=Math.floor(t/2)*2,i=Math.floor(r/3)*3;for(let o=0;o<2;o++)for(let c=0;c<3;c++)(e+o!==t||i+c!==r)&&n[e+o][i+c]===a&&(s=!1)}let l=c[t*i+r];s?l.classList.add(`success-cell`):(o=!1,e.initial[t][r]===-1&&l.classList.add(`error`))}o?(r(l,u,`sudoku`,i>=6?`excellent`:i>=4?`good`:`ok`),t(),p(()=>{s.innerHTML=`
            <div class="reward-screen" style="position:relative"><div class="reward-content">
              <div class="reward-emoji">🧩</div>
              <div class="reward-title">Giải Sudoku ${i}×${i} thành công!</div>
              <div class="reward-stars">${`⭐`.repeat(i===6?3:i>=4?2:1)}</div>
              <div class="reward-subtitle">Xuất sắc! Bạn đã hoàn thành!</div>
              <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
                <button class="btn btn-primary" onclick="navigateTo('#daily/${l}/${u}')">📋 Quay lại</button>
                <button class="btn btn-accent" id="play-again-btn">🔄 Chơi lại</button>
              </div>
            </div></div>`;let e=s.querySelector(`#play-again-btn`);e&&e.addEventListener(`click`,()=>g())},800)):y(`Có ô sai rồi! Thử sửa lại nhé! 🔧`,`var(--danger)`)}v()}g()}export{s as renderSudoku};