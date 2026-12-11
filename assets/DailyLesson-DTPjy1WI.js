import{t as e}from"./index-BEsP4iej.js";import{r as t}from"./lessons-ClRy_RxX.js";import{a as n,s as r,u as i}from"./state-Bmz0-fhI.js";import{t as a}from"./keyboard-DXxqzEeo.js";function o(o,s){let{week:c,day:l}=s,u=t(c,l),d=r();if(!u){o.innerHTML=`<div style="padding:40px;text-align:center"><h2>Không tìm thấy bài học</h2><button class="btn btn-primary" onclick="navigateTo('#dashboard')">Về trang chủ</button></div>`;return}if(u.isBossDay){o.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#dashboard')">←</button>
        <div class="title">${u.emoji} ${u.dayName} - ${u.title}</div>
        <div class="star-counter">⭐ ${d.stars}</div>
      </div>
      <div class="boss-fight-container">
        <div style="animation: bossEntrance 1s ease">
          <div class="boss-display">${u.bossEmoji||`🐉`}</div>
          <h2 style="margin:16px 0;color:var(--secondary)">${u.title}</h2>
          <p style="color:var(--text-muted);margin-bottom:24px">${u.theme}</p>
          <button class="btn btn-secondary btn-lg" onclick="navigateTo('#boss/${c}/${l}')">⚔️ Vào Boss Fight!</button>
        </div>
      </div>`;return}let f=n(c,l),p=[{key:`basic-math`,icon:`🔢`,title:`Toán Nâng cao`,desc:u.basicMath.title,route:`basic-math/${c}/${l}`,section:`advanced-sgk`},{key:`basic-viet`,icon:`📖`,title:`Tiếng Việt Nâng cao`,desc:u.basicVietnamese.title,route:`basic-viet/${c}/${l}`,section:`advanced-sgk`},{key:`coding`,icon:`🤖`,title:`Lập trình Ghép vần`,desc:`Ghép từ "${u.coding.targetWord}"`,route:`coding/${c}/${l}`,section:`practice`},{key:`sudoku`,icon:`🧩`,title:`Sudoku (3 cấp độ)`,desc:`Logic điền emoji`,route:`sudoku/${c}/${l}`,section:`practice`},{key:`memory`,icon:`🃏`,title:`Ghép cặp Trí nhớ`,desc:`Lật thẻ tìm cặp liên quan`,route:`memory/${c}/${l}`,section:`practice`},{key:`supermarket`,icon:`🛒`,title:`Siêu thị Tính toán`,desc:`Ngân sách: ${u.supermarket.budget} xu`,route:`supermarket/${c}/${l}`,section:`practice`},{key:`pattern`,icon:`🔢`,title:`Tìm Quy luật`,desc:`Dãy số & dãy hình`,route:`pattern/${c}/${l}`,section:`practice`},{key:`math-puzzle`,icon:`🧮`,title:`Toán Đố Vui`,desc:`Toán ngược, cân bằng, logic`,route:`math-puzzle/${c}/${l}`,section:`practice`},{key:`advanced`,icon:`🧠`,title:`Toán Tư duy HSG`,desc:`5 dạng bài nâng cao (45 giây)`,route:`advanced/${c}/${l}`,section:`hsg`}],m=p.filter(e=>e.section===`advanced-sgk`),h=p.filter(e=>e.section===`practice`),g=p.filter(e=>e.section===`hsg`);function _(e){return e.map(e=>{let t=i(c,l,e.key);return`
        <div class="activity-item ${t?`done`:``}" role="button" tabindex="0" onclick="navigateTo('#${e.route}')">
          <div class="activity-icon">${e.icon}</div>
          <div class="activity-info">
            <div class="activity-title">${e.title}</div>
            <div class="activity-desc">${e.desc}</div>
          </div>
          <div class="activity-status">${t?`✅`:`▶️`}</div>
        </div>`}).join(``)}let v=i(c,l,`extra`)||[`review`,`practice`,`challenge`].some(e=>i(c,l,`extra-${e}`));o.innerHTML=`
    <div class="header-bar">
      <button class="back-btn" onclick="navigateTo('#dashboard')">←</button>
      <div class="title">${u.emoji} ${u.dayName} - ${u.title}</div>
      <div class="star-counter">⭐ ${d.stars}</div>
    </div>
    <div class="daily-container">
      <div class="instruction-box">${u.theme} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(u.theme)}">🔊</button></div>

      ${u.curriculumRef?`<div class="curriculum-ref">📋 Theo CT GDPT 2018: ${u.curriculumRef}</div>`:``}

      <div class="daily-section">
        <div class="section-badge basic">📚 Nâng cao theo SGK (30%)</div>
        <div class="daily-activities">${_(m)}</div>
      </div>

      <div class="daily-section">
        <div class="section-badge practice">🎮 Thực hành Tư duy (40%)</div>
        <div class="daily-activities">${_(h)}</div>
      </div>

      <div class="daily-section">
        <div class="section-badge advanced">🧠 Toán Tư duy HSG (30%)</div>
        <div class="daily-activities">${_(g)}</div>
      </div>

      <div class="daily-section extra-section">
        <div class="section-badge parent">📝 Bài tập bổ sung (Phụ huynh)</div>
        <div class="extra-info">
          <p>💡 Phần này dành cho phụ huynh cho bé luyện thêm tại nhà. Có 3 mức độ: Ôn tập, Luyện thêm, Thử thách.</p>
        </div>
        <div class="daily-activities">
          <div class="activity-item ${v?`done`:``}" role="button" tabindex="0" onclick="navigateTo('#extra/${c}/${l}')">
            <div class="activity-icon">📝</div>
            <div class="activity-info">
              <div class="activity-title">Bài tập bổ sung</div>
              <div class="activity-desc">Chọn mức: Ôn tập / Luyện thêm / Thử thách</div>
            </div>
            <div class="activity-status">${v?`✅`:`➕`}</div>
          </div>
        </div>
      </div>

      <div style="margin-top:24px">
        <div style="display:flex;justify-content:space-between;margin-bottom:6px;font-size:0.9rem;color:var(--text-muted)">
          <span>Tiến độ ngày</span>
          <span>${f.done}/${f.total} (${f.percent}%)</span>
        </div>
        <div class="progress-bar" style="height:12px">
          <div class="progress-bar-fill" style="width:${f.percent}%"></div>
        </div>
      </div>
    </div>
  `,a(o,`.activity-item`)}export{o as renderDailyLesson};