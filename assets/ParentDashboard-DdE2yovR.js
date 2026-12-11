import{i as e,t}from"./lessons-ClRy_RxX.js";import{b as n,c as r,h as i,i as a,o,s,y as c}from"./state-Bmz0-fhI.js";import{i as l,n as u,t as d}from"./sfx-EDdN1PJ0.js";var f={2:`Hai`,3:`Ba`,4:`Bốn`,5:`Năm`,6:`Sáu`,7:`Bảy`,8:`Tám`,9:`Chín`};function p(p){let m=!1,h=Math.floor(Math.random()*7)+3,g=Math.floor(Math.random()*7)+3,_=h*g,v=``,y=``,b=!1;function x(){p.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#dashboard')">←</button>
        <div class="title">👨‍👩‍👧 Góc Phụ Huynh</div>
        <div class="star-counter">⭐ ${s().stars}</div>
      </div>
      <div class="game-container">
        <div class="game-card parent-gate">
          <div style="font-size:3rem;margin-bottom:8px">🔐</div>
          <h2 style="margin-bottom:8px">Xác nhận dành cho Phụ huynh</h2>
          <p style="color:var(--text-muted);margin-bottom:20px">
            Để tránh bé bấm nhầm vào phần cài đặt, phụ huynh vui lòng giải phép tính sau:
          </p>
          <div class="gate-question" id="parent-gate-question">${f[h]} nhân ${f[g].toLowerCase()} bằng bao nhiêu?</div>
          <form id="parent-gate-form" class="gate-form">
            <input type="number" id="parent-gate-input" class="gate-input" placeholder="Nhập kết quả..." inputmode="numeric" required />
            <button type="submit" id="parent-gate-submit" class="btn btn-primary">Mở khóa</button>
          </form>
          ${v?`<div id="parent-gate-error" style="color:var(--danger);font-weight:700;margin-top:12px">${v}</div>`:``}
        </div>
      </div>`;let e=p.querySelector(`#parent-gate-input`);e&&e.focus(),p.querySelector(`#parent-gate-form`).addEventListener(`submit`,t=>{t.preventDefault(),parseInt(e.value,10)===_?(u(),m=!0,v=``,S()):(l(),v=`Kết quả chưa đúng, phụ huynh thử lại nhé!`,x())})}function S(){let f=s(),m=o(e),h=t.filter(e=>f.completed[`w${e.week}d5-boss`]).length,g=[...m].sort((e,t)=>t.percent-e.percent),_=g[0],v=g[g.length-1];p.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#dashboard')">←</button>
        <div class="title">👨‍👩‍👧 Bảng điều khiển Phụ huynh</div>
        <div class="star-counter">⭐ ${f.stars}</div>
      </div>
      <div class="game-container">
        ${y?`<div class="hint-box" style="display:block;text-align:center;margin-bottom:16px">${y}</div>`:``}

        <div class="parent-summary-grid">
          <div class="memory-stat">
            <div class="stat-val">⭐ ${f.stars}</div>
            <div class="stat-label">Tổng số sao</div>
          </div>
          <div class="memory-stat">
            <div class="stat-val">🔥 ${f.streak?.count||0}</div>
            <div class="stat-label">Chuỗi ngày học</div>
          </div>
          <div class="memory-stat">
            <div class="stat-val">${h}/${t.length}</div>
            <div class="stat-label">Tuần đã xong</div>
          </div>
          <div class="memory-stat">
            <div class="stat-val">${f.mistakes.length}</div>
            <div class="stat-label">Câu cần ôn lại</div>
          </div>
        </div>

        <div class="game-card">
          <h3 style="margin-bottom:14px">📊 Tiến độ theo 4 nhóm kỹ năng</h3>
          <div class="skill-bars">
            ${m.map(e=>`
              <div class="skill-bar-row">
                <div class="skill-bar-head">
                  <span>${e.icon} ${e.label}</span>
                  <span>${e.done}/${e.total} (${e.percent}%)</span>
                </div>
                <div class="progress-bar">
                  <div class="progress-bar-fill" style="width:${e.percent}%"></div>
                </div>
              </div>
            `).join(``)}
          </div>
          <div class="curriculum-ref" style="margin-top:16px;margin-bottom:0">
            <strong>💡 Nhận xét & Gợi ý thực hành ngoài đời:</strong><br>
            • Điểm nổi bật: <strong>${_.label}</strong> (${_.percent}%). Cần khích lệ thêm: <strong>${v.label}</strong> (${v.percent}%).<br>
            • Gợi ý 1: Khi đi chợ hoặc dọn bàn ăn, hãy nhờ bé đếm số bát/đũa và so sánh "nhiều hơn – ít hơn".<br>
            • Gợi ý 2: Mỗi tối cùng bé đọc 1 đoạn ngắn trong mục Tiếng Việt và hỏi lại "Vì sao?" để rèn suy luận.
          </div>
        </div>

        <div class="game-card">
          <h3 style="margin-bottom:14px">⚙️ Cài đặt học tập</h3>
          <div class="parent-setting-row">
            <div>
              <div style="font-weight:700">Mở khóa tự do cả ${t.length} tuần</div>
              <div style="font-size:0.85rem;color:var(--text-muted)">Cho phép bé học nhảy cóc sang Tuần 2, 3, 4 không cần thắng Boss tuần trước</div>
            </div>
            <button id="toggle-unlock-all" type="button" class="btn btn-sm ${f.unlockAllWeeks?`btn-success`:`btn-ghost`}">
              ${f.unlockAllWeeks?`✅ Đang mở hết`:`🔒 Theo tiến độ`}
            </button>
          </div>
          <div class="parent-setting-row" style="border-bottom:none;padding-bottom:0">
            <div>
              <div style="font-weight:700">Hiệu ứng âm thanh tương tác (SFX)</div>
              <div style="font-size:0.85rem;color:var(--text-muted)">Tiếng click, chuông trả lời đúng và nhạc chiến thắng</div>
            </div>
            <button id="toggle-sfx" type="button" class="btn btn-sm ${f.sfxEnabled===!1?`btn-ghost`:`btn-success`}">
              ${f.sfxEnabled===!1?`🔇 Đang tắt`:`🔊 Đang bật`}
            </button>
          </div>
        </div>

        <div class="game-card">
          <h3 style="margin-bottom:14px">💾 Sao lưu & Quản lý dữ liệu</h3>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button id="export-json-btn" type="button" class="btn btn-primary btn-sm">⬇️ Xuất file sao lưu (JSON)</button>
            <label class="btn btn-ghost btn-sm" style="cursor:pointer">
              ⬆️ Khôi phục từ JSON
              <input type="file" id="import-json-input" accept="application/json,.json" style="display:none" />
            </label>
            <button id="reset-progress-btn" type="button" class="btn btn-sm ${b?`btn-secondary`:`btn-ghost`}" style="${b?`background:var(--danger);color:#fff`:``}">
              ${b?`⚠️ Bấm lại lần nữa để XÓA HẾT`:`🗑️ Đặt lại tiến độ`}
            </button>
          </div>
        </div>
      </div>`,p.querySelector(`#toggle-unlock-all`).addEventListener(`click`,()=>{d();let e=!s().unlockAllWeeks;n(e),y=e?`🔓 Đã mở khóa tất cả các tuần!`:`🔒 Đã bật lại chế độ mở khóa dần theo tiến độ.`,S()}),p.querySelector(`#toggle-sfx`).addEventListener(`click`,()=>{let e=s().sfxEnabled===!1;c(e),e&&d(),y=e?`🔊 Đã bật hiệu ứng âm thanh.`:`🔇 Đã tắt hiệu ứng âm thanh.`,S()}),p.querySelector(`#export-json-btn`).addEventListener(`click`,()=>{d();let e=new Blob([a()],{type:`application/json`}),t=URL.createObjectURL(e),n=document.createElement(`a`);n.href=t,n.download=`molop1-progress-${new Date().toISOString().slice(0,10)}.json`,n.click(),URL.revokeObjectURL(t),y=`✅ Đã tải xuống file sao lưu tiến độ của bé!`,S()}),p.querySelector(`#import-json-input`).addEventListener(`change`,e=>{let t=e.target.files?.[0];if(!t)return;let n=new FileReader;n.onload=()=>{try{r(String(n.result||``)),u(),y=`✅ Khôi phục dữ liệu thành công!`}catch{l(),y=`❌ File JSON không hợp lệ, vui lòng kiểm tra lại.`}S()},n.readAsText(t)}),p.querySelector(`#reset-progress-btn`).addEventListener(`click`,()=>{if(!b){d(),b=!0,S();return}i(),b=!1,d(),y=`🔄 Đã đặt lại toàn bộ tiến độ về ban đầu.`,S()})}m?S():x()}export{p as renderParentDashboard};