import{t as e}from"./index-C5MmFDvj.js";import{r as t}from"./lessons-ClRy_RxX.js";import{a as n,s as r,u as i}from"./state-Bmz0-fhI.js";function a(a,o){let{week:s,day:c}=o,l=t(s,c),u=r();if(!l){a.innerHTML=`<div style="padding:40px;text-align:center"><h2>Không tìm thấy bài học</h2><button class="btn btn-primary" onclick="navigateTo('#dashboard')">Về trang chủ</button></div>`;return}if(l.isBossDay){a.innerHTML=`
      <div class="header-bar">
        <button class="back-btn" onclick="navigateTo('#dashboard')">←</button>
        <div class="title">${l.emoji} ${l.dayName} - ${l.title}</div>
        <div class="star-counter">⭐ ${u.stars}</div>
      </div>
      <div class="boss-fight-container">
        <div style="animation: bossEntrance 1s ease">
          <div class="boss-display">${l.bossEmoji||`🐉`}</div>
          <h2 style="margin:16px 0;color:var(--secondary)">${l.title}</h2>
          <p style="color:var(--text-muted);margin-bottom:24px">${l.theme}</p>
          <button class="btn btn-secondary btn-lg" onclick="navigateTo('#boss/${s}/${c}')">⚔️ Vào Boss Fight!</button>
        </div>
      </div>`;return}let d=n(s,c),f=[{key:`basic-math`,icon:`🔢`,title:`Toán Nâng cao`,desc:l.basicMath.title,route:`basic-math/${s}/${c}`,section:`advanced-sgk`},{key:`basic-viet`,icon:`📖`,title:`Tiếng Việt Nâng cao`,desc:l.basicVietnamese.title,route:`basic-viet/${s}/${c}`,section:`advanced-sgk`},{key:`coding`,icon:`🤖`,title:`Lập trình Ghép vần`,desc:`Ghép từ "${l.coding.targetWord}"`,route:`coding/${s}/${c}`,section:`practice`},{key:`sudoku`,icon:`🧩`,title:`Sudoku (3 cấp độ)`,desc:`Logic điền emoji`,route:`sudoku/${s}/${c}`,section:`practice`},{key:`memory`,icon:`🃏`,title:`Ghép cặp Trí nhớ`,desc:`Lật thẻ tìm cặp liên quan`,route:`memory/${s}/${c}`,section:`practice`},{key:`supermarket`,icon:`🛒`,title:`Siêu thị Tính toán`,desc:`Ngân sách: ${l.supermarket.budget} xu`,route:`supermarket/${s}/${c}`,section:`practice`},{key:`pattern`,icon:`🔢`,title:`Tìm Quy luật`,desc:`Dãy số & dãy hình`,route:`pattern/${s}/${c}`,section:`practice`},{key:`math-puzzle`,icon:`🧮`,title:`Toán Đố Vui`,desc:`Toán ngược, cân bằng, logic`,route:`math-puzzle/${s}/${c}`,section:`practice`},{key:`advanced`,icon:`🧠`,title:`Toán Tư duy HSG`,desc:`5 dạng bài nâng cao (45 giây)`,route:`advanced/${s}/${c}`,section:`hsg`}],p=f.filter(e=>e.section===`advanced-sgk`),m=f.filter(e=>e.section===`practice`),h=f.filter(e=>e.section===`hsg`);function g(e){return e.map(e=>{let t=i(s,c,e.key);return`
        <div class="activity-item ${t?`done`:``}" onclick="navigateTo('#${e.route}')">
          <div class="activity-icon">${e.icon}</div>
          <div class="activity-info">
            <div class="activity-title">${e.title}</div>
            <div class="activity-desc">${e.desc}</div>
          </div>
          <div class="activity-status">${t?`✅`:`▶️`}</div>
        </div>`}).join(``)}let _=i(s,c,`extra`)||[`review`,`practice`,`challenge`].some(e=>i(s,c,`extra-${e}`));a.innerHTML=`
    <div class="header-bar">
      <button class="back-btn" onclick="navigateTo('#dashboard')">←</button>
      <div class="title">${l.emoji} ${l.dayName} - ${l.title}</div>
      <div class="star-counter">⭐ ${u.stars}</div>
    </div>
    <div class="daily-container">
      <div class="instruction-box">${l.theme} <button class="tts-btn" onclick="playTTS(this.dataset.text, this)" data-text="${e(l.theme)}">🔊</button></div>

      ${l.curriculumRef?`<div class="curriculum-ref">📋 Theo CT GDPT 2018: ${l.curriculumRef}</div>`:``}

      <div class="daily-section">
        <div class="section-badge" style="background:linear-gradient(135deg,#6C63FF,#8B83FF)">📚 Nâng cao theo SGK (30%)</div>
        <div class="daily-activities">${g(p)}</div>
      </div>

      <div class="daily-section">
        <div class="section-badge practice">🎮 Thực hành Tư duy (40%)</div>
        <div class="daily-activities">${g(m)}</div>
      </div>

      <div class="daily-section">
        <div class="section-badge advanced">🧠 Toán Tư duy HSG (30%)</div>
        <div class="daily-activities">${g(h)}</div>
      </div>

      <div class="daily-section extra-section">
        <div class="section-badge" style="background:linear-gradient(135deg,#9B59B6,#8E44AD)">📝 Bài tập bổ sung (Phụ huynh)</div>
        <div class="extra-info">
          <p>💡 Phần này dành cho phụ huynh cho bé luyện thêm tại nhà. Có 3 mức độ: Ôn tập, Luyện thêm, Thử thách.</p>
        </div>
        <div class="daily-activities">
          <div class="activity-item ${_?`done`:``}" onclick="navigateTo('#extra/${s}/${c}')">
            <div class="activity-icon">📝</div>
            <div class="activity-info">
              <div class="activity-title">Bài tập bổ sung</div>
              <div class="activity-desc">Chọn mức: Ôn tập / Luyện thêm / Thử thách</div>
            </div>
            <div class="activity-status">${_?`✅`:`➕`}</div>
          </div>
        </div>
      </div>

      <div style="margin-top:24px">
        <div style="display:flex;justify-content:space-between;margin-bottom:6px;font-size:0.9rem;color:var(--text-muted)">
          <span>Tiến độ ngày</span>
          <span>${d.done}/${d.total} (${d.percent}%)</span>
        </div>
        <div class="progress-bar" style="height:12px">
          <div class="progress-bar-fill" style="width:${d.percent}%"></div>
        </div>
      </div>
    </div>
  `}export{a as renderDailyLesson};