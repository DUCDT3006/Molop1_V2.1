import{i as e,n as t,t as n}from"./lessons-ClRy_RxX.js";import{a as r,d as i,l as a,s as o,v as s}from"./state-Bmz0-fhI.js";import{t as c}from"./sfx-EDdN1PJ0.js";function l(u){let d=o(),f=i(d.currentWeek)?d.currentWeek:1,p=n.find(e=>e.week===f)||n[0],m=t(f),h=[`🚀`,`🪐`,`🌟`,`🛸`,`🛡️`],g=a(e),_=d.streak?.count||0,v=(d.mistakes||[]).length;u.innerHTML=`
    <div class="header-bar">
      <div class="streak-pill" title="Chuỗi ngày học liên tiếp">${_>0?`🔥 ${_} ngày`:`🌟 Sẵn sàng`}</div>
      <div class="title">Molop1 V3.0 🚀</div>
      <div class="star-counter">⭐ ${d.stars}</div>
    </div>
    <div class="dashboard-container">
      <div class="week-switcher" role="tablist" aria-label="Chọn tuần học">
        ${n.map(e=>{let t=i(e.week),n=e.week===f,r=!!d.completed[`w${e.week}d5-boss`];return`
            <button type="button"
              class="week-tab ${n?`active`:``} ${t?``:`locked`} ${r?`done`:``}"
              data-week="${e.week}"
              ${t?``:`disabled title="Đánh bại Boss tuần trước để mở khóa (hoặc mở trong Góc Phụ huynh)"`}>
              ${t?r?`✅ `:`${e.emoji} `:`🔒 `}Tuần ${e.week}
            </button>`}).join(``)}
      </div>

      ${g?`
        <div class="trophy-banner">
          <div>
            <strong>🏆 Chúc mừng Bé đã hoàn thành tất cả ${n.length} Tuần học!</strong>
            <div style="font-size:0.9rem;color:var(--text-muted)">Bé có thể vào chế độ Luyện tập Vô hạn để chinh phục đề mới không giới hạn mỗi ngày!</div>
          </div>
          <button type="button" class="btn btn-primary btn-sm" onclick="navigateTo('#endless')">♾️ Luyện Vô Hạn</button>
        </div>
      `:``}

      <div class="week-header">
        <h1>${p.emoji} Tuần ${f}: ${p.title}</h1>
        <p>${p.subtitle}</p>
      </div>

      <div class="quick-actions">
        <button type="button" class="quick-action-btn" onclick="navigateTo('#endless')">
          <span>♾️</span> Luyện Vô Hạn
        </button>
        <button type="button" class="quick-action-btn" onclick="navigateTo('#review')">
          <span>🔁</span> Sổ Lỗi Sai
          ${v>0?`<span class="badge-count">${v}</span>`:``}
        </button>
        <button type="button" class="quick-action-btn" onclick="navigateTo('#shop')">
          <span>🛍️</span> Tủ đồ Astro
        </button>
        <button type="button" class="quick-action-btn" onclick="navigateTo('#parent')">
          <span>👨‍👩‍👧</span> Phụ huynh
        </button>
      </div>

      <div class="dashboard-grid">
        ${m.map((e,t)=>{let n=e.isBossDay,i=r(f,e.day,n),a=t>0?r(f,m[t-1].day,m[t-1].isBossDay):{percent:100},o=t===0||a.percent>=50||!!d.unlockAllWeeks,s=i.percent===100,c=o&&!s,l=`day-card`;return o?s?l+=` completed`:c&&(l+=` active`):l+=` locked`,n&&(l+=` boss-card`),`
            <div class="${l}" data-day="${e.day}" ${o?`onclick="window.navigateTo('#${n?`boss`:`daily`}/${f}/${e.day}')"`:``}>
              <span class="day-emoji">${n?e.bossEmoji||`🛡️`:h[t]||`📚`}</span>
              <div class="day-name">${e.dayName}</div>
              <div class="day-theme">${e.theme}</div>
              <div class="progress-bar">
                <div class="progress-bar-fill" style="width:${i.percent}%"></div>
              </div>
              <div style="margin-top:8px;font-size:0.8rem;color:var(--text-muted)">${i.done}/${i.total} ${n?`trận Boss`:`hoạt động`}</div>
            </div>
          `}).join(``)}
      </div>

      <div style="text-align:center;padding:12px 0;color:var(--text-muted);">
        <p style="font-size:1.05rem;">🧑‍🚀 Astro nói: "Mỗi ngày một chặng, bé sẽ chinh phục cả vũ trụ kiến thức!"</p>
      </div>
    </div>
  `,u.querySelectorAll(`.week-tab:not(:disabled)`).forEach(e=>{e.addEventListener(`click`,()=>{let t=parseInt(e.dataset.week,10);t!==f&&(c(),s(t),l(u))})})}export{l as renderDashboard};