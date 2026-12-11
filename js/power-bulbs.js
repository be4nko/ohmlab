/* ==========================================================================
   电功与电功率 · 模块二：铭牌与串并联灯泡亮暗实验室（额定 vs 实际功率）
   ========================================================================== */
window.OhmLab = window.OhmLab || {};

(function (app) {
  const PAIRS = {
    lab6v: {
      name: '实验组：L₁(6V 3W) 与 L₂(6V 6W)',
      uRated: 6, p1Rated: 3, p2Rated: 6,
      r1: 12, r2: 6,
      minU: 2, maxU: 10, stepU: 0.5, defaultU: 6
    },
    home220v: {
      name: '家庭组：L₁(220V 40W) 与 L₂(220V 100W)',
      uRated: 220, p1Rated: 40, p2Rated: 100,
      r1: 1210, r2: 484,
      minU: 110, maxU: 240, stepU: 10, defaultU: 220
    }
  };

  const state = {
    pairKey: 'lab6v',
    conn: 'series', // 'series' | 'parallel'
    U: 6
  };

  function calc() {
    const p = PAIRS[state.pairKey];
    let u1, u2, i1, i2, p1, p2;
    if (state.conn === 'series') {
      const I = state.U / (p.r1 + p.r2);
      i1 = I; i2 = I;
      u1 = I * p.r1;
      u2 = I * p.r2;
      p1 = u1 * i1;
      p2 = u2 * i2;
    } else {
      u1 = state.U; u2 = state.U;
      i1 = u1 / p.r1;
      i2 = u2 / p.r2;
      p1 = u1 * i1;
      p2 = u2 * i2;
    }
    return {
      u1: u1, u2: u2, i1: i1, i2: i2, p1: p1, p2: p2,
      burn1: u1 > p.uRated * 1.05,
      burn2: u2 > p.uRated * 1.05
    };
  }

  function renderBulbSvg(res) {
    const p = PAIRS[state.pairKey];
    const g1 = Math.max(0.1, Math.min(1, res.p1 / p.p2Rated));
    const g2 = Math.max(0.1, Math.min(1, res.p2 / p.p2Rated));
    const isSeries = state.conn === 'series';

    const dur1 = app.currentToDuration(state.pairKey === 'lab6v' ? res.i1 : res.i1 * 2.5);
    const dur2 = app.currentToDuration(state.pairKey === 'lab6v' ? res.i2 : res.i2 * 2.5);

    if (isSeries) {
      return `
        <svg viewBox="0 0 540 265" aria-label="两灯泡串联亮暗对比图">
          <path d="M 65 105 L 65 65 L 475 65 L 475 215 L 65 215 L 65 170" fill="none" stroke="#334155" stroke-width="4" stroke-linejoin="round"/>
          <path d="M 65 105 L 65 65 L 475 65 L 475 215 L 65 215 L 65 170" class="current-particles" style="--flow-dur:${dur1}"/>

          <!-- 电源 -->
          <rect x="40" y="105" width="50" height="65" rx="8" fill="#fff7ed" stroke="#fed7aa" stroke-width="2"/>
          <text x="65" y="142" text-anchor="middle" font-size="12" font-weight="800" fill="#ea580c">${state.U}V</text>

          <!-- 灯泡 L1 -->
          <circle cx="195" cy="65" r="${(26 + g1 * 26).toFixed(0)}" fill="#fde047" opacity="${(g1 * 0.65).toFixed(2)}"/>
          <circle cx="195" cy="65" r="24" fill="${res.burn1 ? '#fee2e2' : '#fef08a'}" stroke="${res.burn1 ? '#dc2626' : '#ca8a04'}" stroke-width="3"/>
          <text x="195" y="70" text-anchor="middle" font-size="13" font-weight="800">L₁</text>
          <text x="195" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#5b21b6">${p.uRated}V ${p.p1Rated}W (R₁=${p.r1}Ω)</text>
          <rect x="135" y="124" width="120" height="24" rx="6" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
          <text x="195" y="140" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">实际 P₁ = ${app.fmt(res.p1, 2)} W</text>

          <!-- 灯泡 L2 -->
          <circle cx="375" cy="65" r="${(26 + g2 * 26).toFixed(0)}" fill="#fde047" opacity="${(g2 * 0.65).toFixed(2)}"/>
          <circle cx="375" cy="65" r="24" fill="${res.burn2 ? '#fee2e2' : '#fef08a'}" stroke="${res.burn2 ? '#dc2626' : '#ca8a04'}" stroke-width="3"/>
          <text x="375" y="70" text-anchor="middle" font-size="13" font-weight="800">L₂</text>
          <text x="375" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#5b21b6">${p.uRated}V ${p.p2Rated}W (R₂=${p.r2}Ω)</text>
          <rect x="315" y="124" width="120" height="24" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>
          <text x="375" y="140" text-anchor="middle" font-size="11" font-weight="800" fill="#475569">实际 P₂ = ${app.fmt(res.p2, 2)} W</text>

          <!-- 胜出徽章 -->
          <rect x="150" y="186" width="240" height="30" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
          <text x="270" y="206" text-anchor="middle" font-size="12.5" font-weight="800" fill="#92400e">
            串联结果：L₁（额定小、电阻大）反而更亮！
          </text>
        </svg>
      `;
    }

    return `
      <svg viewBox="0 0 540 265" aria-label="两灯泡并联亮暗对比图">
        <path d="M 65 105 L 65 56 L 475 56 L 475 215 L 65 215 L 65 170" fill="none" stroke="#334155" stroke-width="4" stroke-linejoin="round"/>
        <path d="M 145 56 L 145 156 L 415 156 L 415 56" fill="none" stroke="#334155" stroke-width="3.5"/>
        <path d="M 145 56 L 415 56" class="current-particles" style="--flow-dur:${dur1}"/>
        <path d="M 145 156 L 415 156" class="current-particles" style="--flow-dur:${dur2}"/>

        <!-- 电源 -->
        <rect x="40" y="105" width="50" height="65" rx="8" fill="#fff7ed" stroke="#fed7aa" stroke-width="2"/>
        <text x="65" y="142" text-anchor="middle" font-size="12" font-weight="800" fill="#ea580c">${state.U}V</text>

        <!-- 上支路 L1 -->
        <circle cx="280" cy="56" r="${(24 + g1 * 24).toFixed(0)}" fill="#fde047" opacity="${(g1 * 0.65).toFixed(2)}"/>
        <circle cx="280" cy="56" r="22" fill="${res.burn1 ? '#fee2e2' : '#fef08a'}" stroke="${res.burn1 ? '#dc2626' : '#ca8a04'}" stroke-width="3"/>
        <text x="280" y="61" text-anchor="middle" font-size="13" font-weight="800">L₁</text>
        <text x="280" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#475569">${p.uRated}V ${p.p1Rated}W · 实际 P₁ = ${app.fmt(res.p1, 2)} W</text>

        <!-- 下支路 L2 -->
        <circle cx="280" cy="156" r="${(24 + g2 * 26).toFixed(0)}" fill="#fde047" opacity="${(g2 * 0.72).toFixed(2)}"/>
        <circle cx="280" cy="156" r="22" fill="${res.burn2 ? '#fee2e2' : '#fde047'}" stroke="${res.burn2 ? '#dc2626' : '#ca8a04'}" stroke-width="3"/>
        <text x="280" y="161" text-anchor="middle" font-size="13" font-weight="800">L₂</text>
        <text x="280" y="198" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">${p.uRated}V ${p.p2Rated}W · 实际 P₂ = ${app.fmt(res.p2, 2)} W</text>

        <!-- 胜出徽章 -->
        <rect x="145" y="226" width="250" height="28" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>
        <text x="270" y="244" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">
          并联结果：L₂（额定大、电阻小）更亮！
        </text>
      </svg>
    `;
  }

  function render() {
    const container = document.getElementById('view-p-bulbs');
    if (!container) return;

    const p = PAIRS[state.pairKey];
    const res = calc();

    container.innerHTML = `
      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">串并联灯泡亮暗对比实验室</h2>
            <div class="segmented">
              <button class="seg-btn ${state.conn === 'series' ? 'active' : ''}" data-pbulb-conn="series">串联接入</button>
              <button class="seg-btn ${state.conn === 'parallel' ? 'active' : ''}" data-pbulb-conn="parallel">并联接入</button>
            </div>
          </div>

          <div class="svg-stage">
            ${renderBulbSvg(res)}
          </div>

          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;">
            <button class="btn btn-sm ${state.pairKey === 'lab6v' ? 'btn-primary' : ''}" data-pbulb-pair="lab6v">实验组：6V 3W & 6V 6W</button>
            <button class="btn btn-sm ${state.pairKey === 'home220v' ? 'btn-primary' : ''}" data-pbulb-pair="home220v">家庭组：220V 40W & 220V 100W</button>
          </div>

          <div class="control-group" style="margin-top:12px;">
            <div class="control-header">
              <span>调节电源电压 U（试试调成额定电压的一半！）</span>
              <span class="val-badge val-voltage">${state.U} V</span>
            </div>
            <input id="pbulb-slider-u" type="range" class="slider-voltage" min="${p.minU}" max="${p.maxU}" step="${p.stepU}" value="${state.U}">
            <div class="slider-ticks"><span>${p.minU} V</span><span>额定 ${p.uRated} V</span><span>${p.maxU} V</span></div>
          </div>

          ${res.burn1 || res.burn2 ? `
            <div class="callout callout-warn">
              <strong>过压警告！</strong> 实际电压已超过额定电压 ${p.uRated}V，灯泡容易烧毁！
            </div>
          ` : ''}
        </div>

        <div class="card">
          <div class="card-header">
            <h2 class="card-title">实时参数对比与迷思破解</h2>
          </div>

          <table class="data-table">
            <thead>
              <tr><th>物理量</th><th>L₁ (${p.uRated}V ${p.p1Rated}W)</th><th>L₂ (${p.uRated}V ${p.p2Rated}W)</th></tr>
            </thead>
            <tbody>
              <tr><td>电阻 R = U额²/P额</td><td style="color:var(--color-resistance); font-weight:800;">${p.r1} Ω（较大）</td><td style="color:var(--color-resistance); font-weight:800;">${p.r2} Ω（较小）</td></tr>
              <tr><td>实际电压 U实</td><td style="color:var(--color-voltage); font-weight:800;">${app.fmt(res.u1, 2)} V</td><td style="color:var(--color-voltage); font-weight:800;">${app.fmt(res.u2, 2)} V</td></tr>
              <tr><td>实际电流 I实</td><td style="color:var(--color-current); font-weight:800;">${app.fmt(res.i1, 2)} A</td><td style="color:var(--color-current); font-weight:800;">${app.fmt(res.i2, 2)} A</td></tr>
              <tr><td><strong>实际功率 P实</strong></td><td style="color:var(--color-success); font-weight:800;">${app.fmt(res.p1, 2)} W</td><td style="color:var(--color-success); font-weight:800;">${app.fmt(res.p2, 2)} W</td></tr>
            </tbody>
          </table>

          <div class="callout callout-warn" style="margin-top:14px;">
            <strong>破除头号迷思：</strong>“6V 6W 的灯一定比 6V 3W 的灯更亮吗？”<br>
            <strong>错！</strong>灯泡亮暗只取决于<strong>实际功率 P<sub>实</sub></strong>！<br>
            • 先由 <strong>R = U<sub>额</sub>² / P<sub>额</sub></strong> 算出电阻：额定功率小的 L₁ 反而<strong>电阻更大</strong>（12Ω > 6Ω）。<br>
            • <strong>串联时</strong>电流相等，用 <strong>P = I²R</strong> → 电阻大的 L₁ 实际功率更大，所以 <strong>“6V 3W”反而更亮</strong>！<br>
            • <strong>并联时</strong>电压相等，用 <strong>P = U² / R</strong> → 电阻小的 L₂ 实际功率更大，所以 <strong>“6V 6W”更亮</strong>！
          </div>

          <div class="callout">
            <strong>“电压减半，功率变 1/4”口诀：</strong><br>
            试试把实验组并联电压从 <strong>6V 调到 3V</strong>：因为 <strong>P = U² / R</strong>，电压变为原来的 1/2，实际功率会变为原来的 <strong>1/4</strong>（3W → 0.75W，6W → 1.5W）！
          </div>
        </div>
      </div>
    `;

    const uSlider = container.querySelector('#pbulb-slider-u');
    if (uSlider) uSlider.addEventListener('input', function (e) { state.U = parseFloat(e.target.value); render(); });

    container.querySelectorAll('[data-pbulb-conn]').forEach(function (btn) {
      btn.addEventListener('click', function () { state.conn = btn.getAttribute('data-pbulb-conn'); render(); });
    });

    container.querySelectorAll('[data-pbulb-pair]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.pairKey = btn.getAttribute('data-pbulb-pair');
        state.U = PAIRS[state.pairKey].defaultU;
        render();
      });
    });
  }

  app.initPowerBulbs = function () { render(); };
  app.openPowerBulbs = function (conn) { if (conn) state.conn = conn; render(); };
})(window.OhmLab);
