import{t as e}from"./index-Dk5ECIc7.js";import{a as t,c as n,i as r,n as i}from"./state-DJ1ESoyh.js";import{t as a}from"./lifecycle-tNuMOIG-.js";function o(o,s){let{week:c,day:l}=s,u=n(c,l),d=i();if(!u){o.innerHTML=`<div style="padding:40px;text-align:center"><h2>Không tìm thấy bài học</h2></div>`;return}let{safeTimeout:f,isDisposed:p}=a(),m=u.coding,h=[],g=[...m.startPos],_=``,v=!1,y=new Set;function b(){let t=m.maze,n=t[0].length;o.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#daily/${c}/${l}')">←</button>
        <div class="title">🤖 Lập trình ghép vần</div>
        <div class="star-counter">⭐ ${d.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge practice">🎮 Thực hành - Coding</div>
        <div class="instruction-box">${m.instruction} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(m.instruction)}">🔊</button></div>
        
        <div class="target-word">
          Từ cần ghép: <span>"${m.targetWord}"</span>
          ${_?`<br>Đã nhặt: <span style="color:var(--success)">"${_}"</span>`:``}
        </div>

        <div style="text-align:center">
          <div class="maze-grid" style="grid-template-columns:repeat(${n}, 1fr)" id="maze">
            ${t.map((e,t)=>e.map((e,n)=>{let r=`maze-cell`,i=``,a=t===g[0]&&n===g[1],o=t===m.goalPos[0]&&n===m.goalPos[1],s=`${t}-${n}`,c=y.has(s);return a?(r+=` robot`,i=e!==` `&&e!==`🌀`&&!c?`🤖<span style="font-size:0.7rem;display:block;margin-top:-4px">`+e+`</span>`:`🤖`):o&&!a?(r+=` goal`,i=`🌀`):e!==` `&&e!==`🌀`&&!c?(r+=` letter`,i=e):(c&&(r+=` collected`),i=`·`),`<div class="${r}" data-r="${t}" data-c="${n}">${i}</div>`}).join(``)).join(``)}
          </div>
        </div>

        <div class="game-card" style="margin-top:16px">
          <h4 style="margin-bottom:10px">📝 Chuỗi lệnh:</h4>
          <div class="command-queue" id="cmd-queue">
            ${h.length===0?`<span style="color:var(--text-dim);font-size:0.9rem">Chưa có lệnh nào. Hãy bấm mũi tên để thêm lệnh!</span>`:h.map(e=>`<span class="command-tag">${x(e)}</span>`).join(``)}
          </div>
          <div class="command-bar">
            <button class="btn btn-ghost" id="cmd-up">⬆️ Lên</button>
            <button class="btn btn-ghost" id="cmd-down">⬇️ Xuống</button>
            <button class="btn btn-ghost" id="cmd-left">⬅️ Trái</button>
            <button class="btn btn-ghost" id="cmd-right">➡️ Phải</button>
          </div>
          <div style="display:flex;gap:10px;justify-content:center;margin-top:12px">
            <button class="btn btn-secondary btn-sm" id="cmd-clear">🗑️ Xóa hết</button>
            <button class="btn btn-ghost btn-sm" id="cmd-undo">↩️ Xóa lệnh cuối</button>
            <button class="btn btn-success" id="cmd-run" ${v?`disabled`:``}>▶️ Chạy!</button>
          </div>
        </div>

        <div id="result-msg" style="text-align:center;margin-top:16px;font-size:1.1rem;font-weight:700;min-height:30px"></div>
      </div>
    `,o.querySelector(`#cmd-up`)?.addEventListener(`click`,()=>S(`UP`)),o.querySelector(`#cmd-down`)?.addEventListener(`click`,()=>S(`DOWN`)),o.querySelector(`#cmd-left`)?.addEventListener(`click`,()=>S(`LEFT`)),o.querySelector(`#cmd-right`)?.addEventListener(`click`,()=>S(`RIGHT`)),o.querySelector(`#cmd-clear`)?.addEventListener(`click`,w),o.querySelector(`#cmd-undo`)?.addEventListener(`click`,C),o.querySelector(`#cmd-run`)?.addEventListener(`click`,T)}function x(e){return{UP:`⬆️`,DOWN:`⬇️`,LEFT:`⬅️`,RIGHT:`➡️`}[e]||e}function S(e){v||(h.push(e),b())}function C(){v||h.length===0||(h.pop(),b())}function w(){v||(h=[],g=[...m.startPos],_=``,y=new Set,b())}async function T(){if(v||h.length===0)return;v=!0,g=[...m.startPos],_=``,y=new Set;let e=m.maze,t=e[g[0]][g[1]];if(t!==` `&&t!==`🌀`&&(_+=t,y.add(`${g[0]}-${g[1]}`)),b(),await O(300),p())return;for(let t=0;t<h.length;t++){if(p())return;let n=h[t],r=[...g];if(n===`UP`?r[0]--:n===`DOWN`?r[0]++:n===`LEFT`?r[1]--:n===`RIGHT`&&r[1]++,r[0]<0||r[0]>=e.length||r[1]<0||r[1]>=e[0].length){E(`🚧 Đâm vào tường vũ trụ rồi! Hãy thử lại.`,`var(--danger)`),v=!1;return}g=r;let i=`${g[0]}-${g[1]}`,a=e[g[0]][g[1]];a!==` `&&a!==`🌀`&&!y.has(i)&&(_+=a,y.add(i)),b();let s=o.querySelectorAll(`.command-tag`);if(s[t]&&(s[t].style.background=`var(--success)`),await O(400),p())return}let n=g[0]===m.goalPos[0]&&g[1]===m.goalPos[1],r=_===m.targetWord;n&&r?(v=!1,D()):n?(E(`Đến đích nhưng ghép sai: "${_}". Từ đúng: "${m.targetWord}". Thử đường đi khác!`,`var(--warning)`),v=!1):(E(`Chưa đến đích 🌀! Cần thêm lệnh di chuyển.`,`var(--warning)`),v=!1)}function E(e,t){let n=o.querySelector(`#result-msg`);n&&(n.textContent=e,n.style.color=t)}function D(){r(c,l,`coding`,`excellent`),t(),o.innerHTML=`
      <div class="reward-screen" style="position:relative">
        <div class="reward-content">
          <div class="reward-emoji">🎉</div>
          <div class="reward-title">Tuyệt vời! Ghép đúng từ "${m.targetWord}"!</div>
          <div class="reward-stars">⭐⭐⭐</div>
          <div class="reward-subtitle">Astro rất tự hào về bạn!</div>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
            <button class="btn btn-primary" onclick="navigateTo('#daily/${c}/${l}')">📋 Quay lại</button>
          </div>
        </div>
      </div>
    `}function O(e){return new Promise(t=>f(t,e))}b()}export{o as renderCodingGame};