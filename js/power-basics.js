/* ==========================================================================
   电功与电功率 · 模块一：电能表与 W/P 原理启蒙台
   ========================================================================== */
window.OhmLab = window.OhmLab || {};

(function (app) {
  const APPLIANCES = [
    { id: 'led', name: 'LED 护眼灯', P: 10, desc: '超省电，转盘慢悠悠' },
    { id: 'fan', name: '电风扇', P: 60, desc: '功率小，连吹几小时才几毛钱' },
    { id: 'rice', name: '电饭锅', P: 800, desc: '中大功率，转盘明显加速' },
    { id: 'kettle', name: '电热水壶', P: 1500, desc: '大功率烧水快，转盘飞转' },
    { id: 'ac', name: '客厅空调', P: 2000, desc: '家中耗电大户，1小时2度电' }
  ];

  const state = {
    P: 800,           // 功率 (W)
    minutes: 60,      // 通电时间 (min)
    U: 220,           // 家庭电路电压 (V)
    loadType: 'pure', // 'pure' (纯电阻) | 'motor' (非纯电阻电动机)
    selectedFormula: 'P_UI'
  };

  const FORMULAS = [
    /* 电功 W (4式) */
    {
      id: 'W_UIt', group: 'W', expr: 'W = UIt', universal: true,
      badge: '普适定义式', derive: '电功最基本公式：电压 × 电流 × 通电时间。',
      when: '任何电路（纯电阻、电动机、充电器）都适用！'
    },
    {
      id: 'W_Pt', group: 'W', expr: 'W = Pt', universal: true,
      badge: '普适通用式', derive: '由 P = W/t 变形直接得到：电功率 × 时间。',
      when: '算家庭耗电量（度 = kW·h）和电费时首选！'
    },
    {
      id: 'W_I2Rt', group: 'W', expr: 'W = I²Rt', universal: false,
      badge: '纯电阻 · 串联首选', derive: '把欧姆定律 U = IR 代入 W = UIt 推出。',
      when: '纯电阻电路，且串联电流 I 相等时首选！'
    },
    {
      id: 'W_U2tR', group: 'W', expr: 'W = U²t / R', universal: false,
      badge: '纯电阻 · 并联首选', derive: '把欧姆定律 I = U/R 代入 W = UIt 推出。',
      when: '纯电阻电路，且并联电压 U 相等（如 220V 家电）时首选！'
    },
    /* 电功率 P (4式) */
    {
      id: 'P_Wt', group: 'P', expr: 'P = W / t', universal: true,
      badge: '普适定义式', derive: '电功率的定义：单位时间内电流做的功。',
      when: '已知电能表转盘圈数和时间 t 求功率时首选！'
    },
    {
      id: 'P_UI', group: 'P', expr: 'P = UI', universal: true,
      badge: '普适核心式', derive: '由 W = UIt 除以时间 t 直接得到。',
      when: '伏安法测功率、任何电路求总功率时通用！'
    },
    {
      id: 'P_I2R', group: 'P', expr: 'P = I²R', universal: false,
      badge: '纯电阻 · 串联首选', derive: '把 U = IR 代入 P = UI 推出。',
      when: '串联电路（电流 I 相等）比灯泡亮暗、求功率时首选！'
    },
    {
      id: 'P_U2R', group: 'P', expr: 'P = U² / R', universal: false,
      badge: '纯电阻 · 并联首选', derive: '把 I = U/R 代入 P = UI 推出。',
      when: '并联电路、多档位家电（U 恒定）、由铭牌算电阻 R = U额²/P额 时首选！'
    },
    /* 焦耳定律 Q (1式) */
    {
      id: 'Q_I2Rt', group: 'Q', expr: 'Q = I²Rt', universal: true,
      badge: '产热永远普适', derive: '焦耳定律实验总结：电流通过导体产生的热量。',
      when: '算“产生多少热量”永远用它！纯电阻时 Q = W；电动机时 Q < W（其余变成机械能）！'
    }
  ];

  function renderFormulaLab() {
    const isMotor = state.loadType === 'motor';
    const tSec = state.minutes * 60;
    const U = state.U;

    // 纯电阻：跟随上方家电功率 P；电动机：固定典型 220V、I=2.0A、线圈 r=10Ω 演示
    const I = isMotor ? 2.0 : (state.P / U);
    const R = isMotor ? 10.0 : (U / I);
    const Ptot = U * I;
    const Wtot = Ptot * tSec;
    const Qheat = I * I * R * tSec;
    const Pheat = I * I * R;
    const Pmech = Math.max(0, Ptot - Pheat);

    function calcPreview(f) {
      if (isMotor && !f.universal) return '✕ 不可用';
      if (f.id === 'W_UIt' || f.id === 'W_Pt' || f.id === 'W_I2Rt' || f.id === 'W_U2tR') {
        return (Wtot / 1e6).toFixed(2) + '×10⁶ J';
      }
      if (f.id === 'P_Wt' || f.id === 'P_UI' || f.id === 'P_I2R' || f.id === 'P_U2R') {
        return Math.round(Ptot) + ' W';
      }
      return (Qheat / 1e6).toFixed(2) + '×10⁶ J';
    }

    function calcDetailLine(f) {
      if (isMotor && !f.universal) {
        const wrongP = (U * U) / R;
        return `<strong>为什么电动机禁用 ${f.expr}？</strong><br>
          因为电动机把大部分电能变成了机械能，欧姆定律 I = U / R <strong>不再成立</strong>！<br>
          若错用 U²/r 计算，会算出荒谬的 220² / 10 = <strong>${Math.round(wrongP)} W</strong>（实际总功率只有 440 W），若错用 I²r 算出的 40 W 只是发热功率而不是总功率！`;
      }
      if (f.id === 'W_UIt') return `代入验算：W = ${U}V × ${app.fmt(I, 2)}A × ${tSec}s = <strong>${(Wtot / 1e6).toFixed(2)}×10⁶ J</strong>（= ${app.fmt(Wtot / 3.6e6, 2)} 度）`;
      if (f.id === 'W_Pt') return `代入验算：W = ${Math.round(Ptot)}W × ${tSec}s = <strong>${(Wtot / 1e6).toFixed(2)}×10⁶ J</strong>（= ${app.fmt(Ptot / 1000, 2)}kW × ${app.fmt(state.minutes / 60, 2)}h）`;
      if (f.id === 'W_I2Rt') return `代入验算：W = (${app.fmt(I, 2)}A)² × ${app.fmt(R, 1)}Ω × ${tSec}s = <strong>${(Wtot / 1e6).toFixed(2)}×10⁶ J</strong>（与 W=UIt 完全一致！）`;
      if (f.id === 'W_U2tR') return `代入验算：W = (${U}V)² × ${tSec}s / ${app.fmt(R, 1)}Ω = <strong>${(Wtot / 1e6).toFixed(2)}×10⁶ J</strong>（与 W=UIt 完全一致！）`;
      if (f.id === 'P_Wt') return `代入验算：P = ${(Wtot / 1e6).toFixed(2)}×10⁶ J / ${tSec}s = <strong>${Math.round(Ptot)} W</strong>`;
      if (f.id === 'P_UI') return `代入验算：P = ${U}V × ${app.fmt(I, 2)}A = <strong>${Math.round(Ptot)} W</strong>${isMotor ? '（总功率 = 40W发热 + 400W机械输出）' : ''}`;
      if (f.id === 'P_I2R') return `代入验算：P = (${app.fmt(I, 2)}A)² × ${app.fmt(R, 1)}Ω = <strong>${Math.round(Ptot)} W</strong>（与 P=UI 完全一致！）`;
      if (f.id === 'P_U2R') return `代入验算：P = (${U}V)² / ${app.fmt(R, 1)}Ω = <strong>${Math.round(Ptot)} W</strong>（与 P=UI 完全一致！）`;
      return `代入验算：Q = (${app.fmt(I, 2)}A)² × ${app.fmt(R, 1)}Ω × ${tSec}s = <strong>${(Qheat / 1e6).toFixed(2)}×10⁶ J</strong>` +
        (isMotor ? `（只占总电功 ${(Wtot / 1e6).toFixed(2)}×10⁶ J 的 ${Math.round((Pheat / Ptot) * 100)}%，其余 ${Math.round(Pmech)}W 变为机械能！）` : '（纯电阻电能全变热，Q = W！）');
    }

    const activeF = FORMULAS.find(function (x) { return x.id === state.selectedFormula; }) || FORMULAS[5];
    const activeLocked = isMotor && !activeF.universal;

    function renderTile(f) {
      const locked = isMotor && !f.universal;
      const isAct = f.id === activeF.id;
      const tagCls = locked ? 'ft-tag-lock' : (f.universal ? 'ft-tag-univ' : 'ft-tag-pure');
      const tagText = locked ? '✕ 电动机禁用' : f.badge;
      return `
        <button class="formula-tile ${isAct ? 'active' : ''} ${locked ? 'locked' : ''}" data-pb-formula="${f.id}">
          <span class="ft-expr">${f.expr}</span>
          <span class="ft-tag ${tagCls}">${tagText}</span>
          <span class="ft-val">${calcPreview(f)}</span>
        </button>
      `;
    }

    const wList = FORMULAS.filter(function (f) { return f.group === 'W'; });
    const pList = FORMULAS.filter(function (f) { return f.group === 'P'; });
    const qList = FORMULAS.filter(function (f) { return f.group === 'Q'; });

    return `
      <div class="card formula-lab-card">
        <div class="card-header">
          <div>
            <h2 class="card-title">电功与电功率 · 4+4+1 公式全景台（点击任意公式看推导与实时验算）</h2>
            <p style="margin:3px 0 0; font-size:0.8rem; color:var(--text-soft);">
              ${isMotor
                ? '当前演示：220V 电动机（工作电流 I = 2.0A，线圈电阻 r = 10Ω，时间 ' + state.minutes + ' 分钟）→ 总功率 440W = 40W发热 + 400W机械功'
                : '当前联动上方纯电阻家电：U = 220V，P = ' + state.P + 'W，I = ' + app.fmt(I, 2) + 'A，R = ' + app.fmt(R, 1) + 'Ω，t = ' + tSec + 's'}
            </p>
          </div>
          <div class="segmented" role="tablist" aria-label="纯电阻与电动机切换">
            <button class="seg-btn ${!isMotor ? 'active' : ''}" data-pb-load="pure">纯电阻（电热器/灯泡）</button>
            <button class="seg-btn ${isMotor ? 'active' : ''}" data-pb-load="motor">非纯电阻（电动机）</button>
          </div>
        </div>

        <div class="formula-groups">
          <div class="formula-group-box">
            <div class="formula-group-title">
              <span>电功 W（4 式 · 做了多少功）</span>
              <span style="font-size:0.74rem; color:var(--color-voltage);">单位：J / kW·h</span>
            </div>
            <div class="formula-grid-2">${wList.map(renderTile).join('')}</div>
          </div>

          <div class="formula-group-box">
            <div class="formula-group-title">
              <span>电功率 P（4 式 · 做功有多快）</span>
              <span style="font-size:0.74rem; color:var(--color-success);">单位：W / kW</span>
            </div>
            <div class="formula-grid-2">${pList.map(renderTile).join('')}</div>
          </div>

          <div class="formula-group-box">
            <div class="formula-group-title">
              <span>焦耳定律 Q（1 式）</span>
              <span style="font-size:0.74rem; color:var(--color-danger);">产热专用</span>
            </div>
            <div style="display:flex; flex-direction:column; gap:8px;">
              ${qList.map(renderTile).join('')}
              <div style="font-size:0.76rem; color:var(--text-muted); line-height:1.45; padding:4px 2px;">
                <strong>选公式口诀：</strong><br>
                • 串联 I 同 → 首选 <strong>I²R</strong><br>
                • 并联 U 同 → 首选 <strong>U²/R</strong><br>
                • 电动机 → 只用 <strong>绿标普适式</strong>！
              </div>
            </div>
          </div>
        </div>

        <div class="formula-detail-box ${activeLocked ? 'locked' : ''}">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
            <span style="font-family:Consolas,monospace; font-size:1.08rem; font-weight:800; color:${activeLocked ? 'var(--color-danger)' : 'var(--color-current)'};">${activeF.expr}</span>
            <span class="ft-tag ${activeLocked ? 'ft-tag-lock' : (activeF.universal ? 'ft-tag-univ' : 'ft-tag-pure')}">${activeLocked ? '✕ 非纯电阻不可用' : activeF.badge}</span>
          </div>
          <div style="font-size:0.86rem; color:var(--text-main); line-height:1.6;">
            <div><strong>推导来源：</strong>${activeF.derive}</div>
            <div><strong>适用场景：</strong>${activeF.when}</div>
            <div style="margin-top:4px; color:${activeLocked ? '#991b1b' : '#065f46'};">${calcDetailLine(activeF)}</div>
          </div>
        </div>
      </div>
    `;
  }

  function renderMeterSvg(P, kwh, revs) {
    // 功率越大，转盘转速越快
    const dur = Math.max(0.25, Math.min(4.5, 450 / Math.max(10, P))).toFixed(2) + 's';
    const totalDisplay = (12.0 + kwh).toFixed(2);
    const digits = totalDisplay.replace('.', '').padStart(5, '0').split('');

    return `
      <svg viewBox="0 0 460 280" aria-label="单相电能表实时转盘动画">
        <!-- 电能表外壳 -->
        <rect x="40" y="14" width="380" height="252" rx="18" fill="#ffffff" stroke="#94a3b8" stroke-width="3"/>
        <rect x="58" y="30" width="344" height="220" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>

        <!-- 顶部标题 -->
        <text x="230" y="54" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">单相交流电能表 · kW·h（度）</text>

        <!-- 机械数字滚轮窗（前4位黑底，最后一位红底小数位） -->
        <rect x="108" y="68" width="244" height="44" rx="8" fill="#0f172a"/>
        ${digits.map(function (d, idx) {
          const x = 118 + idx * 45;
          const isFrac = idx >= 3;
          return `
            <rect x="${x}" y="74" width="38" height="32" rx="4" fill="${isFrac ? '#dc2626' : '#1e293b'}" stroke="#475569" stroke-width="1"/>
            <text x="${x + 19}" y="96" text-anchor="middle" font-size="18" font-weight="800" font-family="Consolas,monospace" fill="#ffffff">${d}</text>
            ${idx === 2 ? `<circle cx="${x + 41.5}" cy="102" r="2.5" fill="#fbbf24"/>` : ''}
          `;
        }).join('')}
        <text x="230" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b">初始读数 12.00 + 本次用电 ${app.fmt(kwh, 2)} = ${totalDisplay} kW·h</text>

        <!-- 中部旋转铝盘（转速映射电功率 P） -->
        <rect x="92" y="140" width="276" height="48" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
        <!-- 动态旋转轮盘指示 -->
        <g transform="translate(150, 164)">
          <circle cx="0" cy="0" r="18" fill="#ffffff" stroke="#059669" stroke-width="2.5"/>
          <g class="wheel-spin" style="--wheel-dur:${dur}">
            <line x1="0" y1="-14" x2="0" y2="14" stroke="#059669" stroke-width="3" stroke-linecap="round"/>
            <line x1="-14" y1="0" x2="14" y2="0" stroke="#34d399" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="0" cy="-10" r="3" fill="#dc2626"/>
          </g>
        </g>
        <text x="182" y="160" font-size="11.5" font-weight="800" fill="#059669">转盘转速 = 电功率 P (${P} W)</text>
        <text x="182" y="177" font-size="10.5" font-weight="700" fill="#475569">本次累计转过：${Math.round(revs)} 转</text>

        <!-- 铭牌参数 -->
        <rect x="92" y="200" width="276" height="36" rx="8" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.5"/>
        <text x="230" y="216" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">220V   10(20)A   50Hz</text>
        <text x="230" y="231" text-anchor="middle" font-size="11" font-weight="800" fill="#7c3aed">3000 r / (kW·h)（每耗1度电转3000圈）</text>
      </svg>
    `;
  }

  function render() {
    const container = document.getElementById('view-p-basics');
    if (!container) return;

    const I = state.P / state.U;
    const hours = state.minutes / 60;
    const kwh = (state.P / 1000) * hours;
    const joules = state.P * state.minutes * 60;
    const revs = kwh * 3000;
    const cost = kwh * 0.5;

    container.innerHTML = `
      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">家庭电能表与 W / P 原理启蒙</h2>
          </div>

          <div class="svg-stage">
            ${renderMeterSvg(state.P, kwh, revs)}
          </div>

          <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:12px;">
            ${APPLIANCES.map(function (a) {
              return `<button class="btn btn-sm ${state.P === a.P ? 'btn-success' : ''}" data-pb-app="${a.P}">${a.name} (${a.P}W)</button>`;
            }).join('')}
          </div>

          <div class="control-group" style="margin-top:12px;">
            <div class="control-header">
              <span>用电器电功率 P（耗电有多快 → 决定转盘转速）</span>
              <span class="val-badge val-power">${state.P} W（${app.fmt(state.P / 1000, 2)} kW）</span>
            </div>
            <input id="pb-slider-p" type="range" class="slider-success" min="10" max="2500" step="10" value="${state.P}">
            <div class="slider-ticks"><span>10W (LED灯)</span><span>1000W</span><span>2500W (大空调)</span></div>
          </div>

          <div class="control-group">
            <div class="control-header">
              <span>通电时间 t（用了多久）</span>
              <span class="val-badge val-voltage">${state.minutes} 分钟（${app.fmt(hours, 2)} 小时）</span>
            </div>
            <input id="pb-slider-t" type="range" class="slider-voltage" min="5" max="180" step="5" value="${state.minutes}">
            <div class="slider-ticks"><span>5 分钟</span><span>60 分钟 (1小时)</span><span>180 分钟 (3小时)</span></div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h2 class="card-title">电功 W vs 电功率 P 实时对照</h2>
          </div>

          <div class="meter-grid">
            <div class="meter-box power">
              <div class="meter-label">电功率 P = UI</div>
              <div class="meter-value">${state.P} W</div>
              <span class="trend-pill trend-same">耗电快慢</span>
            </div>
            <div class="meter-box current">
              <div class="meter-label">工作电流 I = P/U</div>
              <div class="meter-value">${app.fmt(I, 2)} A</div>
              <span class="trend-pill trend-same">220V 家庭电路</span>
            </div>
            <div class="meter-box voltage">
              <div class="meter-label">电功 W (度)</div>
              <div class="meter-value">${app.fmt(kwh, 2)} 度</div>
              <span class="trend-pill trend-up">电费 ≈ ¥${app.fmt(cost, 2)}</span>
            </div>
            <div class="meter-box resistance">
              <div class="meter-label">电功 W (焦耳)</div>
              <div class="meter-value" style="font-size:1.02rem;">${(joules / 1e6).toFixed(2)}×10⁶ J</div>
              <span class="trend-pill trend-same">1度=3.6×10⁶J</span>
            </div>
          </div>

          <div class="callout callout-success">
            <strong>一句话分清“电功 W”和“电功率 P”：</strong><br>
            • <strong>电功率 P</strong>（瓦特 W / 千瓦 kW）＝<strong>做功有多快</strong>（就像跑步速度，决定电能表转盘转得多快）。<br>
            • <strong>电功 W</strong>（焦耳 J / 度 kW·h）＝<strong>一共做了多少功</strong>（就像跑了多远，<strong>W = P·t</strong>，决定电费交多少！）。
          </div>

          <div class="callout callout-orange">
            <strong>中考电能表测功率“秒杀公式”：</strong><br>
            若铭牌标着 <strong>3000 r/(kW·h)</strong>，某用电器单独工作 t 小时转盘转了 n 圈：<br>
            ① 先求电功：W = n / 3000 kW·h（本次 ${Math.round(revs)} / 3000 = <strong>${app.fmt(kwh, 2)} kW·h</strong>）<br>
            ② 再求功率：P = W / t = ${app.fmt(kwh, 2)} / ${app.fmt(hours, 2)} = <strong>${app.fmt(state.P / 1000, 2)} kW = ${state.P} W</strong>！
          </div>

          <div class="callout">
            <strong>安全红线提示：</strong>本表标称 220V 10(20)A，允许同时接入的最大总功率为 P<sub>max</sub> = 220V × 20A = <strong>4400 W</strong>。
          </div>
        </div>
      </div>

      ${renderFormulaLab()}
    `;

    const pSlider = container.querySelector('#pb-slider-p');
    const tSlider = container.querySelector('#pb-slider-t');
    if (pSlider) pSlider.addEventListener('input', function (e) { state.P = parseInt(e.target.value, 10); render(); });
    if (tSlider) tSlider.addEventListener('input', function (e) { state.minutes = parseInt(e.target.value, 10); render(); });

    container.querySelectorAll('[data-pb-app]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.P = parseInt(btn.getAttribute('data-pb-app'), 10);
        render();
      });
    });

    container.querySelectorAll('[data-pb-load]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.loadType = btn.getAttribute('data-pb-load');
        render();
      });
    });

    container.querySelectorAll('[data-pb-formula]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.selectedFormula = btn.getAttribute('data-pb-formula');
        render();
      });
    });
  }

  app.initPowerBasics = function () { render(); };
  app.openPowerBasics = function (P) { if (P) state.P = P; render(); };
})(window.OhmLab);
