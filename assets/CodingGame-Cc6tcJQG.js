import{t as e}from"./index-BEsP4iej.js";import{r as t}from"./lessons-ClRy_RxX.js";import{f as n,s as r,x as i}from"./state-Bmz0-fhI.js";import{t as a}from"./lifecycle-tNuMOIG-.js";import{i as o,r as s,t as c}from"./sfx-EDdN1PJ0.js";function l(l,u){let{week:d,day:f}=u,p=t(d,f),m=r();if(!p){l.innerHTML=`<div style="padding:40px;text-align:center"><h2>Không tìm thấy bài học</h2></div>`;return}let{safeTimeout:h,isDisposed:g}=a(),_=p.coding,v=[],y=[..._.startPos],b=``,x=!1,S=new Set;function C(){let t=_.maze,n=t[0].length;l.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#daily/${d}/${f}')">←</button>
        <div class="title">🤖 Lập trình ghép vần</div>
        <div class="star-counter">⭐ ${m.stars}</div>
      </div>
      <div class="game-container">
        <div class="section-badge practice">🎮 Thực hành - Coding</div>
        <div class="instruction-box">${_.instruction} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(_.instruction)}">🔊</button></div>
        
        <div class="target-word">
          Từ cần ghép: <span>"${_.targetWord}"</span>
          ${b?`<br>Đã nhặt: <span style="color:var(--success)">"${b}"</span>`:``}
        </div>

        <div style="text-align:center">
          <div class="maze-grid" style="grid-template-columns:repeat(${n}, 1fr)" id="maze">
            ${t.map((e,t)=>e.map((e,n)=>{let r=`maze-cell`,i=``,a=t===y[0]&&n===y[1],o=t===_.goalPos[0]&&n===_.goalPos[1],s=`${t}-${n}`,c=S.has(s);return a?(r+=` robot`,i=e!==` `&&e!==`🌀`&&!c?`🤖<span style="font-size:0.7rem;display:block;margin-top:-4px">`+e+`</span>`:`🤖`):o&&!a?(r+=` goal`,i=`🌀`):e!==` `&&e!==`🌀`&&!c?(r+=` letter`,i=e):(c&&(r+=` collected`),i=`·`),`<div class="${r}" data-r="${t}" data-c="${n}">${i}</div>`}).join(``)).join(``)}
          </div>
        </div>

        <div class="game-card" style="margin-top:16px">
          <h4 style="margin-bottom:10px">📝 Chuỗi lệnh:</h4>
          <div class="command-queue" id="cmd-queue">
            ${v.length===0?`<span style="color:var(--text-dim);font-size:0.9rem">Chưa có lệnh nào. Hãy bấm mũi tên để thêm lệnh!</span>`:v.map(e=>`<span class="command-tag">${w(e)}</span>`).join(``)}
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
            <button class="btn btn-success" id="cmd-run" ${x?`disabled`:``}>▶️ Chạy!</button>
          </div>
        </div>

        <div id="result-msg" style="text-align:center;margin-top:16px;font-size:1.1rem;font-weight:700;min-height:30px"></div>
      </div>
    `,l.querySelector(`#cmd-up`)?.addEventListener(`click`,()=>T(`UP`)),l.querySelector(`#cmd-down`)?.addEventListener(`click`,()=>T(`DOWN`)),l.querySelector(`#cmd-left`)?.addEventListener(`click`,()=>T(`LEFT`)),l.querySelector(`#cmd-right`)?.addEventListener(`click`,()=>T(`RIGHT`)),l.querySelector(`#cmd-clear`)?.addEventListener(`click`,D),l.querySelector(`#cmd-undo`)?.addEventListener(`click`,E),l.querySelector(`#cmd-run`)?.addEventListener(`click`,O)}function w(e){return{UP:`⬆️`,DOWN:`⬇️`,LEFT:`⬅️`,RIGHT:`➡️`}[e]||e}function T(e){x||(c(),v.push(e),C())}function E(){x||v.length===0||(c(),v.pop(),C())}function D(){x||(c(),v=[],y=[..._.startPos],b=``,S=new Set,C())}async function O(){if(x||v.length===0)return;x=!0,y=[..._.startPos],b=``,S=new Set;let e=_.maze,t=e[y[0]][y[1]];if(t!==` `&&t!==`🌀`&&(b+=t,S.add(`${y[0]}-${y[1]}`)),C(),await j(300),g())return;for(let t=0;t<v.length;t++){if(g())return;let n=v[t],r=[...y];if(n===`UP`?r[0]--:n===`DOWN`?r[0]++:n===`LEFT`?r[1]--:n===`RIGHT`&&r[1]++,r[0]<0||r[0]>=e.length||r[1]<0||r[1]>=e[0].length){o(),k(`🚧 Đâm vào tường vũ trụ rồi! Hãy thử lại.`,`var(--danger)`),x=!1;return}y=r;let i=`${y[0]}-${y[1]}`,a=e[y[0]][y[1]];a!==` `&&a!==`🌀`&&!S.has(i)&&(b+=a,S.add(i)),C();let s=l.querySelectorAll(`.command-tag`);if(s[t]&&(s[t].style.background=`var(--success)`),await j(400),g())return}let n=y[0]===_.goalPos[0]&&y[1]===_.goalPos[1],r=b===_.targetWord;n&&r?(x=!1,s(),A()):n?(o(),k(`Đến đích nhưng ghép sai: "${b}". Từ đúng: "${_.targetWord}". Thử đường đi khác!`,`var(--warning)`),x=!1):(o(),k(`Chưa đến đích 🌀! Cần thêm lệnh di chuyển.`,`var(--warning)`),x=!1)}function k(e,t){let n=l.querySelector(`#result-msg`);n&&(n.textContent=e,n.style.color=t)}function A(){n(d,f,`coding`,`excellent`),i(),l.innerHTML=`
      <div class="reward-screen" style="position:relative">
        <div class="reward-content">
          <div class="reward-emoji">🎉</div>
          <div class="reward-title">Tuyệt vời! Ghép đúng từ "${_.targetWord}"!</div>
          <div class="reward-stars">⭐⭐⭐</div>
          <div class="reward-subtitle">Astro rất tự hào về bạn!</div>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
            <button class="btn btn-primary" onclick="navigateTo('#daily/${d}/${f}')">📋 Quay lại</button>
          </div>
        </div>
      </div>
    `}function j(e){return new Promise(t=>h(t,e))}C()}export{l as renderCodingGame};