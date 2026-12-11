import{n as e,s as t,t as n}from"./state-DJ1ESoyh.js";function r(r){let i=e(),a=i.currentWeek||1,o=t(a),s=[`🚀`,`🪐`,`🌟`,`🛸`,`🛡️`];r.innerHTML=`
    <div class="header-bar">
      <div style="width:44px"></div>
      <div class="title">Molop1 V2.1 🚀</div>
      <div class="star-counter">⭐ ${i.stars}</div>
    </div>
    <div class="dashboard-container">
      <div class="week-header">
        <h1>🌌 Tuần ${a}: Khám phá Thiên hà Chữ & Số</h1>
        <p>Chào mừng nhà thám hiểm! Hãy hoàn thành từng chặng để chinh phục vũ trụ kiến thức!</p>
      </div>
      <div class="dashboard-grid">
        ${o.map((e,t)=>{let r=e.isBossDay,i=n(a,e.day,r),c=t>0?n(a,o[t-1].day,o[t-1].isBossDay):{percent:100},l=t===0||c.percent>=50,u=i.percent===100,d=l&&!u,f=`day-card`;return l?u?f+=` completed`:d&&(f+=` active`):f+=` locked`,r&&(f+=` boss-card`),`
            <div class="${f}" data-day="${e.day}" ${l?`onclick="window.navigateTo('#${r?`boss`:`daily`}/${a}/${e.day}')"`:``}>
              <span class="day-emoji">${s[t]||`📚`}</span>
              <div class="day-name">${e.dayName}</div>
              <div class="day-theme">${e.theme}</div>
              <div class="progress-bar">
                <div class="progress-bar-fill" style="width:${i.percent}%"></div>
              </div>
              <div style="margin-top:8px;font-size:0.8rem;color:var(--text-muted)">${i.done}/${i.total} ${r?`trận Boss`:`hoạt động`}</div>
            </div>
          `}).join(``)}
      </div>
      <div style="text-align:center;padding:20px 0;color:var(--text-muted);">
        <p style="font-size:1.1rem;">🧑‍🚀 Astro nói: "Mỗi ngày một chặng, em sẽ chinh phục cả vũ trụ!"</p>
      </div>
    </div>
  `}export{r as renderDashboard};