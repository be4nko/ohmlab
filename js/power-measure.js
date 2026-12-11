/* ==========================================================================
   电功与电功率 · 模块四：伏安法测小灯泡电功率 & 动态功率极值抛物线
   ========================================================================== */
window.OhmLab = window.OhmLab || {};

(function (app) {
  const state = {
    scene: 'measure', // 'measure' | 'maxcurve'
    // 1. 伏安法测 2.5V 小灯泡电功率
    mU: 2.5,
    mRecords: [],
    // 2. 动态功率极值：U=6V, R0=6Ω, 拖动 Rp (1..20Ω)
    cRp: 6
  };

  // 模拟真实灯丝非线性特性：温度越高电阻越大 (2.0V->0.26A, 2.5V->0.30A, 3.0V->0.33A)
  function bulbCurrent(u) {
    return 0.30 * Math.pow(u / 2.5, 0.62);
  }

  function renderMeasure() {
    const u = state.mU;
    const i = bulbCurrent(u);
    const p = u * i;
    const r = u / i;
    const status = u < 2.35 ? '偏暗（U实 < U额）' : (u <= 2.65 ? '正常发光（P额 = 0.75W）' : '过亮易烧！（U实 > U额）');
    const glow = Math.min(1, Math.pow(u / 2.8, 1.5));

    return `
      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">伏安法测小灯泡电功率（额定 2.5V）</h2>
            <div style="display:flex; gap:6px;">
              <button class="btn btn-primary btn-sm" data-pm-act="record">+ 记录当前数据</button>
              <button class="btn btn-sm" data-pm-act="clear">清空</button>
            </div>
          </div>

          <div class="svg-stage">
            <svg viewBox="0 0 540 245" aria-label="伏安法测小灯泡功率实验图">
              <path d="M 60 100 L 60 56 L 475 56 L 475 205 L 60 205 L 60 165" fill="none" stroke="#334155" stroke-width="4"/>
              <path d="M 60 100 L 60 56 L 475 56 L 475 205 L 60 205 L 60 165" class="current-particles" style="--flow-dur:${app.currentToDuration(i * 2.5)}"/>
              <!-- 电源 4.5V -->
              <rect x="35" y="100" width="50" height="65" rx="8" fill="#fff7ed" stroke="#fed7aa" stroke-width="2"/>
              <text x="60" y="137" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ea580c">4.5V</text>
              <!-- 灯泡 -->
              <circle cx="190" cy="56" r="${(24 + glow * 26).toFixed(0)}" fill="#fde047" opacity="${(glow * 0.65).toFixed(2)}"/>
              <circle cx="190" cy="56" r="22" fill="${u > 2.75 ? '#fee2e2' : '#fef08a'}" stroke="${u > 2.75 ? '#dc2626' : '#ca8a04'}" stroke-width="3"/>
              <text x="190" y="61" text-anchor="middle" font-size="12" font-weight="800">L</text>
              <!-- 电压表 V 测 L -->
              <path d="M 140 56 L 140 135 L 240 135 L 240 56" fill="none" stroke="#ea580c" stroke-width="2.2" stroke-dasharray="5 4"/>
              <circle cx="190" cy="135" r="24" fill="#fff7ed" stroke="#ea580c" stroke-width="2.5"/>
              <text x="190" y="133" text-anchor="middle" font-size="13" font-weight="800" fill="#ea580c">V</text>
              <text x="190" y="148" text-anchor="middle" font-size="10" font-weight="800" fill="#c2410c">${app.fmt(u, 1)}V</text>
              <!-- 滑动变阻器 -->
              <rect x="310" y="40" width="110" height="32" rx="6" fill="#ddd6fe" stroke="#7c3aed" stroke-width="2.5"/>
              <text x="365" y="61" text-anchor="middle" font-size="12" font-weight="800" fill="#5b21b6">滑动变阻器</text>
              <!-- 电流表 A -->
              <circle cx="475" cy="130" r="25" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>
              <text x="475" y="128" text-anchor="middle" font-size="13" font-weight="800" fill="#2563eb">A</text>
              <text x="475" y="143" text-anchor="middle" font-size="10" font-weight="800" fill="#1d4ed8">${app.fmt(i, 2)}A</text>
              <text x="270" y="232" text-anchor="middle" font-size="12.5" font-weight="800" fill="${u > 2.75 ? '#dc2626' : '#059669'}">${status}</text>
            </svg>
          </div>

          <div class="control-group" style="margin-top:12px;">
            <div class="control-header">
              <span>移动滑片改变小灯泡两端电压 U（眼睛盯着电压表！）</span>
              <span class="val-badge val-voltage">${app.fmt(u, 1)} V</span>
            </div>
            <input id="pm-slider-u" type="range" class="slider-voltage" min="1.5" max="3.0" step="0.1" value="${u}">
            <div class="slider-ticks"><span>1.5 V (偏暗)</span><span>2.5 V (额定电压)</span><span>3.0 V (超压)</span></div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h2 class="card-title">实时测量与中考高频坑点</h2></div>
          <div class="meter-grid">
            <div class="meter-box voltage"><div class="meter-label">灯泡电压 U</div><div class="meter-value">${app.fmt(u, 1)} V</div></div>
            <div class="meter-box current"><div class="meter-label">灯泡电流 I</div><div class="meter-value">${app.fmt(i, 2)} A</div></div>
            <div class="meter-box power"><div class="meter-label">实际功率 P=UI</div><div class="meter-value">${app.fmt(p, 2)} W</div></div>
            <div class="meter-box resistance"><div class="meter-label">灯丝电阻 R=U/I</div><div class="meter-value">${app.fmt(r, 1)} Ω</div></div>
          </div>

          <div class="callout callout-warn">
            <strong>必考两大铁律：</strong><br>
            1. <strong>绝不能求电功率的平均值！</strong>因为小灯泡在不同电压下的实际功率本来就不同，求平均毫无物理意义！<br>
            2. <strong>灯丝电阻随温度升高而增大</strong>（记录 2.0V、2.5V、3.0V 三组数据看看最后一列 R 怎么变！）。
          </div>

          ${state.mRecords.length > 0 ? `
            <table class="data-table">
              <thead><tr><th>次</th><th>U (V)</th><th>I (A)</th><th>P = UI (W)</th><th>R = U/I (Ω)</th></tr></thead>
              <tbody>
                ${state.mRecords.map(function (rec, idx) {
                  return `<tr><td>${idx + 1}</td><td>${app.fmt(rec.u, 1)}</td><td>${app.fmt(rec.i, 2)}</td><td style="color:var(--color-success);font-weight:800;">${app.fmt(rec.p, 2)}</td><td style="color:var(--color-resistance);font-weight:800;">${app.fmt(rec.r, 1)}</td></tr>`;
                }).join('')}
              </tbody>
            </table>
          ` : '<p style="font-size:0.82rem; color:var(--text-soft); margin-top:10px;">试试分别在 2.0V、2.5V、3.0V 点击「+ 记录当前数据」，观察灯丝电阻的变化！</p>'}
        </div>
      </div>
    `;
  }

  /* -------------------- 2. 动态功率极值与滑变最大功率抛物线 -------------------- */
  function renderMaxCurve() {
    const U = 6;
    const R0 = 6;
    const Rp = state.cRp;
    const I = U / (R0 + Rp);
    const Ptot = U * I;
    const Pp = I * I * Rp;

    // 坐标系：Rp (0..20Ω) -> x (45..305, 13px/Ω), P (0..6W) -> y (190..22, 28px/W)
    const toX = function (r) { return 45 + r * 13; };
    const toY = function (p) { return 190 - Math.min(6, p) * 28; };

    // 生成总功率曲线与滑变自身功率抛物线路径
    let pathTot = '';
    let pathPp = '';
    for (let r = 1; r <= 20; r += 0.5) {
      const iv = U / (R0 + r);
      const pt = U * iv;
      const pp = iv * iv * r;
      pathTot += (r === 1 ? 'M ' : ' L ') + toX(r).toFixed(1) + ' ' + toY(pt).toFixed(1);
      pathPp += (r === 1 ? 'M ' : ' L ') + toX(r).toFixed(1) + ' ' + toY(pp).toFixed(1);
    }

    return `
      <div class="grid-2">
        <div class="card">
          <div class="card-header"><h2 class="card-title">总功率 & 滑变自身最大功率实时曲线（U=6V, R₀=6Ω）</h2></div>
          <div class="svg-stage">
            <svg viewBox="0 0 330 225" aria-label="滑变阻值与功率关系曲线图">
              ${[0, 4, 6, 10, 15, 20].map(function (r) {
                const x = toX(r);
                return `<line x1="${x}" y1="22" x2="${x}" y2="190" stroke="${r === 6 ? '#fca5a5' : '#e2e8f0'}" stroke-width="${r === 6 ? '1.5' : '1'}" stroke-dasharray="${r === 6 ? '4 3' : 'none'}"/>
                        <text x="${x}" y="206" text-anchor="middle" font-size="10" font-weight="${r === 6 ? '800' : '400'}" fill="${r === 6 ? '#dc2626' : '#64748b'}">${r}</text>`;
              }).join('')}
              ${[1, 2, 3, 4, 5].map(function (pv) {
                const y = toY(pv);
                return `<line x1="45" y1="${y}" x2="305" y2="${y}" stroke="#e2e8f0" stroke-width="1"/>
                        <text x="38" y="${y + 3}" text-anchor="end" font-size="10" fill="#64748b">${pv}</text>`;
              }).join('')}
              <line x1="45" y1="190" x2="312" y2="190" stroke="#334155" stroke-width="2"/>
              <line x1="45" y1="190" x2="45" y2="14" stroke="#334155" stroke-width="2"/>
              <text x="308" y="220" text-anchor="end" font-size="10.5" font-weight="800" fill="#7c3aed">Rₚ / Ω</text>
              <text x="45" y="11" text-anchor="middle" font-size="10.5" font-weight="800" fill="#059669">P / W</text>

              <!-- 总功率曲线 (蓝色单调降) -->
              <path d="${pathTot}" fill="none" stroke="#2563eb" stroke-width="2.5"/>
              <text x="190" y="96" font-size="10" font-weight="800" fill="#2563eb">总功率 P总（单调减小）</text>

              <!-- 滑变自身功率曲线 (绿色先增后减，峰值在 Rp=R0=6Ω) -->
              <path d="${pathPp}" fill="none" stroke="#059669" stroke-width="3"/>
              <text x="155" y="138" font-size="10" font-weight="800" fill="#059669">滑变功率 Pₚ（Rₚ=R₀=6Ω 最大！）</text>

              <!-- 当前工作点 -->
              <circle cx="${toX(Rp)}" cy="${toY(Ptot)}" r="5.5" fill="#2563eb" stroke="#fff" stroke-width="1.5"/>
              <circle cx="${toX(Rp)}" cy="${toY(Pp)}" r="6" fill="#dc2626" stroke="#fff" stroke-width="2"/>
            </svg>
          </div>

          <div class="control-group" style="margin-top:12px;">
            <div class="control-header">
              <span>拖动滑变 Rₚ，亲眼看红点爬上最高峰！</span>
              <span class="val-badge val-resistance">Rₚ = ${Rp} Ω ${Rp === 6 ? '（峰值点 Rₚ=R₀！）' : ''}</span>
            </div>
            <input id="pm-curve-rp" type="range" class="slider-resistance" min="1" max="20" step="1" value="${Rp}">
            <div class="slider-ticks"><span>1 Ω</span><span style="color:#dc2626;font-weight:800;">6 Ω (Pₚ最大=1.5W)</span><span>20 Ω</span></div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h2 class="card-title">中考功率极值两大压轴结论</h2></div>
          <div class="meter-grid">
            <div class="meter-box current"><div class="meter-label">电路电流 I</div><div class="meter-value">${app.fmt(I, 2)} A</div></div>
            <div class="meter-box power"><div class="meter-label">电路总功率 P总</div><div class="meter-value">${app.fmt(Ptot, 2)} W</div></div>
            <div class="meter-box ${Rp === 6 ? 'danger' : 'voltage'}"><div class="meter-label">滑变自身功率 Pₚ</div><div class="meter-value">${app.fmt(Pp, 2)} W</div></div>
          </div>

          <div class="callout">
            <strong>1. 电路总功率 P<sub>总</sub> = U² / (R₀ + Rₚ)：</strong><br>
            总电阻越小，总功率越大；总电阻越大，总功率越小（呈<strong>单调下降</strong>曲线）。
          </div>

          <div class="callout callout-success">
            <strong>2. 滑动变阻器自身最大功率（中考压轴绝招）：</strong><br>
            拖动滑片可以看到绿色曲线<strong>先变大、后变小</strong>！<br>
            当且仅当 <strong>Rₚ = R₀（本题 6Ω）</strong> 时，滑动变阻器自身功率达到最大值：<br>
            <strong>P<sub>p max</sub> = U² / (4 R₀) = 36 / 24 = 1.50 W</strong>！
          </div>
        </div>
      </div>
    `;
  }

  function render() {
    const container = document.getElementById('view-p-measure');
    if (!container) return;

    container.innerHTML = `
      <div class="sub-tabs" role="tablist">
        <button class="sub-tab ${state.scene === 'measure' ? 'active' : ''}" data-pm-tab="measure">1. 伏安法测小灯泡功率</button>
        <button class="sub-tab ${state.scene === 'maxcurve' ? 'active' : ''}" data-pm-tab="maxcurve">2. 动态功率极值与滑变最大功率曲线</button>
      </div>
      ${state.scene === 'measure' ? renderMeasure() : renderMaxCurve()}
    `;

    container.querySelectorAll('[data-pm-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () { state.scene = btn.getAttribute('data-pm-tab'); render(); });
    });
    const mu = container.querySelector('#pm-slider-u');
    if (mu) mu.addEventListener('input', function (e) { state.mU = parseFloat(e.target.value); render(); });
    const crp = container.querySelector('#pm-curve-rp');
    if (crp) crp.addEventListener('input', function (e) { state.cRp = parseInt(e.target.value, 10); render(); });

    container.querySelectorAll('[data-pm-act]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const act = btn.getAttribute('data-pm-act');
        if (act === 'record') {
          const u = state.mU;
          const i = bulbCurrent(u);
          state.mRecords.push({ u: u, i: i, p: u * i, r: u / i });
          if (state.mRecords.length > 5) state.mRecords.shift();
          render();
        } else if (act === 'clear') {
          state.mRecords = [];
          render();
        }
      });
    });
  }

  app.initPowerMeasure = function () { render(); };
  app.openPowerMeasure = function (scene) { if (scene) state.scene = scene; render(); };
})(window.OhmLab);
