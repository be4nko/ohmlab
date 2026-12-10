/* ==========================================================================
   模块一：原理启蒙台 — I = U / R · 水流类比 · 实时 U-I 图像联动
   ========================================================================== */
window.OhmLab = window.OhmLab || {};

(function (app) {
  const state = {
    viewMode: 'circuit', // 'circuit' | 'water'
    U: 6.0,              // 电源电压 (V)
    R: 6.0,              // 定值电阻 (Ω)
    switchOn: true,      // 开关状态
    records: []          // 实验记录点 [{U, R, I}]
  };

  function calcI() {
    if (!state.switchOn) return 0;
    return state.U / state.R;
  }

  function renderCircuitSvg(I) {
    const dur = app.currentToDuration(I);
    const paused = !state.switchOn || I <= 0.005;
    const uShown = state.switchOn ? state.U : 0;
    const wireColor = state.switchOn ? '#334155' : '#94a3b8';

    // 根据阻值调整电阻内部波纹/填充深浅
    const rRatio = (state.R - 2) / 22;
    const rFill = `rgba(124, 58, 237, ${(0.12 + rRatio * 0.35).toFixed(2)})`;

    return `
      <svg viewBox="0 0 540 310" aria-label="欧姆定律标准电路图">
        <!-- 主回路导线 -->
        <path d="M 70 110 L 70 60 L 470 60 L 470 250 L 70 250 L 70 190"
              fill="none" stroke="${wireColor}" stroke-width="4" stroke-linejoin="round"/>

        <!-- 动态电流粒子 -->
        <path d="M 70 110 L 70 60 L 470 60 L 470 250 L 70 250 L 70 190"
              class="current-particles ${paused ? 'paused' : ''}"
              style="--flow-dur: ${dur || '2s'}"/>

        <!-- 电压表并联支路 -->
        <path d="M 210 60 L 210 150 L 350 150 L 350 60"
              fill="none" stroke="#ea580c" stroke-width="2.5" stroke-dasharray="6 4"/>
        <circle cx="210" cy="60" r="4.5" fill="#ea580c"/>
        <circle cx="350" cy="60" r="4.5" fill="#ea580c"/>

        <!-- 左侧电源 -->
        <rect x="44" y="110" width="52" height="80" rx="10" fill="#fff7ed" stroke="#fed7aa" stroke-width="2"/>
        <line x1="56" y1="138" x2="84" y2="138" stroke="#ea580c" stroke-width="4" stroke-linecap="round"/>
        <line x1="62" y1="162" x2="78" y2="162" stroke="#0f172a" stroke-width="6" stroke-linecap="round"/>
        <text x="51" y="129" font-size="13" font-weight="800" fill="#ea580c">+</text>
        <text x="52" y="182" font-size="14" font-weight="800" fill="#475569">−</text>
        <text x="104" y="156" text-anchor="start" font-size="12" font-weight="800" fill="#ea580c">电源 ${app.fmt(state.U, 1)}V</text>

        <!-- 上方定值电阻 R（实底遮挡导线） -->
        <rect x="235" y="42" width="90" height="36" rx="6" fill="#ffffff"/>
        <rect x="235" y="42" width="90" height="36" rx="6" fill="${rFill}" stroke="#7c3aed" stroke-width="3"/>
        <text x="280" y="65" text-anchor="middle" font-size="14" font-weight="800" fill="#5b21b6">R = ${app.fmt(state.R, 0)}Ω</text>
        <text x="280" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">定值电阻</text>

        <!-- 电压表 V -->
        <circle cx="280" cy="150" r="26" fill="#fff7ed" stroke="#ea580c" stroke-width="3"/>
        <text x="280" y="148" text-anchor="middle" font-size="15" font-weight="800" fill="#ea580c">V</text>
        <text x="280" y="164" text-anchor="middle" font-size="11" font-weight="800" fill="#c2410c">${app.fmt(uShown, 1)}V</text>

        <!-- 右侧电流表 A -->
        <circle cx="470" cy="155" r="28" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/>
        <text x="470" y="152" text-anchor="middle" font-size="15" font-weight="800" fill="#2563eb">A</text>
        <text x="470" y="169" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">${app.fmt(I, 2)}A</text>

        <!-- 下方开关 S -->
        <rect x="230" y="232" width="100" height="36" fill="#f9fcff"/>
        <circle cx="248" cy="250" r="5" fill="#0f172a"/>
        <circle cx="312" cy="250" r="5" fill="#0f172a"/>
        ${state.switchOn
          ? '<line x1="248" y1="250" x2="312" y2="250" stroke="#059669" stroke-width="4" stroke-linecap="round"/>'
          : '<line x1="248" y1="250" x2="305" y2="224" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>'
        }
        <text x="280" y="285" text-anchor="middle" font-size="12" font-weight="800" fill="${state.switchOn ? '#059669' : '#dc2626'}">
          开关 S（${state.switchOn ? '已闭合 · 通路' : '已断开 · 断路'}）
        </text>

        <!-- 电流方向提示箭头 -->
        ${state.switchOn ? `
          <g fill="#2563eb" opacity="0.85">
            <polygon points="155,52 167,60 155,68"/>
            <text x="160" y="45" text-anchor="middle" font-size="11" font-weight="700">电流方向</text>
          </g>
        ` : ''}
      </svg>
    `;
  }

  function renderWaterSvg(I) {
    const dur = app.currentToDuration(I);
    const paused = !state.switchOn || I <= 0.005;
    // 水位高度映射 U (1..12V -> 18..112px)
    const waterH = 18 + ((state.U - 1) / 11) * 94;
    const waterY = 182 - waterH;

    // 阀门窄度映射 R (2..24Ω -> 开口高度 36..10px)
    const gapH = 38 - ((state.R - 2) / 22) * 28;
    const blockH = (44 - gapH) / 2;

    return `
      <svg viewBox="0 0 540 310" aria-label="水流类比欧姆定律示意图">
        <!-- 标题标签 -->
        <rect x="14" y="10" width="215" height="26" rx="8" fill="#e0f2fe"/>
        <text x="24" y="27" font-size="12" font-weight="800" fill="#0369a1">水流类比：水压→电压 · 窄管→电阻</text>

        <!-- 左侧高位水箱（对应电源电压 U） -->
        <rect x="34" y="60" width="92" height="126" rx="10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="3"/>
        <rect x="37" y="${waterY}" width="86" height="${waterH}" rx="6" fill="#fb923c" opacity="0.45"/>
        <line x1="37" y1="${waterY}" x2="123" y2="${waterY}" stroke="#ea580c" stroke-width="3"/>
        <text x="80" y="52" text-anchor="middle" font-size="12" font-weight="800" fill="#ea580c">水箱水位 = 电压 U</text>
        <text x="80" y="206" text-anchor="middle" font-size="12" font-weight="800" fill="#c2410c">${app.fmt(state.U, 1)} V（水压）</text>

        <!-- 主输水管道 -->
        <path d="M 126 156 L 455 156 L 455 256 L 80 256 L 80 186"
              fill="none" stroke="#cbd5e1" stroke-width="44" stroke-linejoin="round"/>
        <path d="M 126 156 L 455 156 L 455 256 L 80 256 L 80 186"
              fill="none" stroke="#e0f2fe" stroke-width="36" stroke-linejoin="round"/>

        <!-- 流动水滴（对应电流 I） -->
        <path d="M 126 156 L 455 156 L 455 256 L 80 256 L 80 186"
              class="water-particles ${paused ? 'paused' : ''}"
              style="--flow-dur: ${dur || '2s'}"/>

        <!-- 中间管道缩窄阀门（对应电阻 R） -->
        <rect x="235" y="134" width="76" height="${blockH}" rx="4" fill="#7c3aed"/>
        <rect x="235" y="${178 - blockH}" width="76" height="${blockH}" rx="4" fill="#7c3aed"/>
        <text x="273" y="122" text-anchor="middle" font-size="12" font-weight="800" fill="#7c3aed">阀门窄度 = 电阻 R (${app.fmt(state.R, 0)}Ω)</text>
        <text x="273" y="200" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">
          ${state.R >= 16 ? '管口很窄，阻碍大' : state.R <= 6 ? '管口宽阔，很通畅' : '适中阻碍'}
        </text>

        <!-- 右侧水轮机（对应电流表 A） -->
        <circle cx="455" cy="156" r="28" fill="#ffffff" stroke="#2563eb" stroke-width="3"/>
        <g class="wheel-spin ${paused ? 'paused' : ''}" style="--wheel-dur: ${dur || '2s'}">
          <line x1="455" y1="134" x2="455" y2="178" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="433" y1="156" x2="477" y2="156" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="440" y1="141" x2="470" y2="171" stroke="#60a5fa" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="470" y1="141" x2="440" y2="171" stroke="#60a5fa" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="455" cy="156" r="5" fill="#1d4ed8"/>
        </g>
        <text x="455" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="#2563eb">水轮转速 = 电流 I</text>
        <text x="455" y="202" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">${app.fmt(I, 2)} A</text>

        <!-- 下方闸门（对应开关 S） -->
        ${state.switchOn ? `
          <rect x="255" y="236" width="36" height="6" rx="3" fill="#059669"/>
          <text x="273" y="294" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">水闸已打开（开关闭合）</text>
        ` : `
          <rect x="266" y="234" width="14" height="44" rx="3" fill="#dc2626"/>
          <text x="273" y="294" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">水闸关闭，水流完全停止！</text>
        `}
      </svg>
    `;
  }

  function renderUIChart(I) {
    // 坐标系：U (0..12V) -> x (45..285), I (0..3.0A) -> y (195..25)
    const maxU = 12;
    const maxI = 3.0;
    const toX = function (u) { return 45 + (u / maxU) * 240; };
    const toY = function (i) { return 195 - (Math.min(maxI, i) / maxI) * 170; };

    // 当前电阻对应的理论直线终点
    const lineEndU = Math.min(maxU, maxI * state.R);
    const lineEndI = lineEndU / state.R;

    const ptX = toX(state.switchOn ? state.U : 0);
    const ptY = toY(I);

    const recordDots = state.records.map(function (r) {
      return `<circle cx="${toX(r.U)}" cy="${toY(r.I)}" r="4.5" fill="#059669" stroke="#fff" stroke-width="1.5"/>`;
    }).join('');

    return `
      <svg viewBox="0 0 315 230" aria-label="U-I 图像实时联动">
        <!-- 网格线 -->
        ${[0, 3, 6, 9, 12].map(function (u) {
          const x = toX(u);
          return `<line x1="${x}" y1="25" x2="${x}" y2="195" stroke="#e2e8f0" stroke-width="1"/>
                  <text x="${x}" y="212" text-anchor="middle" font-size="10" fill="#64748b">${u}</text>`;
        }).join('')}
        ${[0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0].map(function (iv) {
          const y = toY(iv);
          return `<line x1="45" y1="${y}" x2="285" y2="${y}" stroke="#e2e8f0" stroke-width="1"/>
                  <text x="38" y="${y + 3}" text-anchor="end" font-size="10" fill="#64748b">${iv.toFixed(1)}</text>`;
        }).join('')}

        <!-- 坐标轴 -->
        <line x1="45" y1="195" x2="295" y2="195" stroke="#334155" stroke-width="2"/>
        <line x1="45" y1="195" x2="45" y2="15" stroke="#334155" stroke-width="2"/>
        <text x="296" y="212" font-size="11" font-weight="800" fill="#ea580c">U/V</text>
        <text x="16" y="18" font-size="11" font-weight="800" fill="#2563eb">I/A</text>

        <!-- 当前 R 的理论正比例直线 -->
        <line x1="${toX(0)}" y1="${toY(0)}" x2="${toX(lineEndU)}" y2="${toY(lineEndI)}"
              stroke="#7c3aed" stroke-width="2.5" stroke-dasharray="5 3" opacity="0.8"/>
        <text x="${Math.min(255, toX(lineEndU) - 8)}" y="${Math.max(36, toY(lineEndI) - 6)}"
              font-size="10.5" font-weight="800" fill="#7c3aed">R=${app.fmt(state.R, 0)}Ω</text>

        <!-- 已记录的实验点 -->
        ${recordDots}

        <!-- 当前工作点与投影虚线 -->
        ${state.switchOn ? `
          <line x1="${ptX}" y1="195" x2="${ptX}" y2="${ptY}" stroke="#ea580c" stroke-width="1.5" stroke-dasharray="3 3"/>
          <line x1="45" y1="${ptY}" x2="${ptX}" y2="${ptY}" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="3 3"/>
          <circle cx="${ptX}" cy="${ptY}" r="6.5" fill="#2563eb" stroke="#ffffff" stroke-width="2"/>
        ` : ''}
      </svg>
    `;
  }

  function render() {
    const container = document.getElementById('view-basics');
    if (!container) return;

    const I = calcI();
    // 动态字号缩放体现正反比关系
    const uScale = (1 + (state.U - 6) * 0.045).toFixed(2);
    const rScale = (1 + (state.R - 12) * 0.025).toFixed(2);
    const iScale = (1 + Math.min(1.8, I - 1) * 0.18).toFixed(2);

    container.innerHTML = `
      <div class="grid-2">
        <!-- 左侧：交互电路/水流实验台 -->
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">欧姆定律核心实验台</h2>
            <div class="segmented" role="tablist" aria-label="视图切换">
              <button class="seg-btn ${state.viewMode === 'circuit' ? 'active' : ''}" data-action="mode" data-val="circuit">标准电路视图</button>
              <button class="seg-btn ${state.viewMode === 'water' ? 'active' : ''}" data-action="mode" data-val="water">水流类比视图</button>
            </div>
          </div>

          <div class="svg-stage">
            ${state.viewMode === 'circuit' ? renderCircuitSvg(I) : renderWaterSvg(I)}
          </div>

          <!-- 动态比例公式卡 -->
          <div class="formula-card">
            <div class="formula-eq">
              <span style="color: var(--color-current); font-size: calc(1.35rem * ${iScale}); transition: font-size 0.15s;">
                I = ${app.fmt(I, 2)} A
              </span>
              <span style="font-size: 1.3rem;">=</span>
              <span class="formula-frac">
                <span style="color: var(--color-voltage); font-size: calc(1.1rem * ${uScale});">U (${state.switchOn ? app.fmt(state.U, 1) : '0.0'} V)</span>
                <span class="formula-bar"></span>
                <span style="color: var(--color-resistance); font-size: calc(1.1rem * ${rScale});">R (${app.fmt(state.R, 0)} Ω)</span>
              </span>
            </div>
          </div>

          <!-- 控制面板 -->
          <div style="margin-top: 14px;">
            <div class="control-group">
              <div class="control-header">
                <span>电源电压 U（推动电流的“动力”）</span>
                <span class="val-badge val-voltage">${app.fmt(state.U, 1)} V</span>
              </div>
              <input id="basics-slider-u" type="range" class="slider-voltage" min="1" max="12" step="0.5" value="${state.U}">
              <div class="slider-ticks"><span>1 V</span><span>6 V</span><span>12 V</span></div>
            </div>

            <div class="control-group">
              <div class="control-header">
                <span>定值电阻 R（阻碍电流的“关卡”）</span>
                <span class="val-badge val-resistance">${app.fmt(state.R, 0)} Ω</span>
              </div>
              <input id="basics-slider-r" type="range" class="slider-resistance" min="2" max="24" step="1" value="${state.R}">
              <div class="slider-ticks"><span>2 Ω（很通畅）</span><span>12 Ω</span><span>24 Ω（阻碍大）</span></div>
            </div>

            <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
              <button class="btn ${state.switchOn ? 'btn-success' : 'btn-danger-outline'}" data-action="toggle-switch">
                ${state.switchOn ? '开关 S：已闭合（点击断开）' : '开关 S：已断开（点击闭合）'}
              </button>
              <button class="btn btn-sm" data-action="preset-const-r">实验1：固定 R=6Ω 调 U</button>
              <button class="btn btn-sm" data-action="preset-const-u">实验2：固定 U=6V 调 R</button>
            </div>
          </div>
        </div>

        <!-- 右侧：实时 U-I 图像与实验记录 -->
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">实时 U-I 图像联动</h2>
            <div style="display:flex; gap:6px;">
              <button class="btn btn-primary btn-sm" data-action="record">+ 记录当前数据点</button>
              <button class="btn btn-sm" data-action="clear-records">清空</button>
            </div>
          </div>

          <div class="svg-stage">
            ${renderUIChart(I)}
          </div>

          <div class="callout">
            <strong>观察要点：</strong>
            ${state.switchOn
              ? (state.R <= 6
                ? `当前电阻较小（${app.fmt(state.R, 0)}Ω），直线更<strong>陡峭</strong>，说明同样电压下电流更大！`
                : `电阻 R 越大，I-U 直线越<strong>平缓</strong>（斜率 k = 1/R 越小）。注意：电阻是导体本身的性质，不随 U、I 改变！`)
              : '开关已断开，电路处于断路状态，电流 I = 0 A，但电源电压依然存在。'}
          </div>

          <div style="margin-top: 12px;">
            <div style="font-size:0.86rem; font-weight:800; color:var(--text-main);">实验数据记录表（最多 6 组）</div>
            ${state.records.length === 0 ? `
              <p style="font-size:0.82rem; color:var(--text-soft); margin:8px 0 0;">
                拖动左侧滑块，点击「+ 记录当前数据点」，观察 U/I 的比值是否等于 R！
              </p>
            ` : `
              <table class="data-table">
                <thead>
                  <tr><th>次数</th><th>电压 U (V)</th><th>电阻 R (Ω)</th><th>电流 I (A)</th><th>U / I</th></tr>
                </thead>
                <tbody>
                  ${state.records.map(function (r, idx) {
                    return `<tr>
                      <td>${idx + 1}</td>
                      <td style="color:var(--color-voltage); font-weight:700;">${app.fmt(r.U, 1)}</td>
                      <td style="color:var(--color-resistance); font-weight:700;">${app.fmt(r.R, 0)}</td>
                      <td style="color:var(--color-current); font-weight:700;">${app.fmt(r.I, 2)}</td>
                      <td>${r.I > 0 ? app.fmt(r.U / r.I, 1) + ' Ω' : '—'}</td>
                    </tr>`;
                  }).join('')}
                </tbody>
              </table>
            `}
          </div>
        </div>
      </div>
    `;

    bindEvents(container);
  }

  function bindEvents(container) {
    const sliderU = container.querySelector('#basics-slider-u');
    const sliderR = container.querySelector('#basics-slider-r');
    if (sliderU) {
      sliderU.addEventListener('input', function (e) {
        state.U = parseFloat(e.target.value);
        render();
      });
    }
    if (sliderR) {
      sliderR.addEventListener('input', function (e) {
        state.R = parseFloat(e.target.value);
        render();
      });
    }

    container.querySelectorAll('[data-action]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const act = btn.getAttribute('data-action');
        if (act === 'mode') {
          state.viewMode = btn.getAttribute('data-val');
          render();
        } else if (act === 'toggle-switch') {
          state.switchOn = !state.switchOn;
          render();
        } else if (act === 'record') {
          const I = calcI();
          if (state.switchOn) {
            state.records.push({ U: state.U, R: state.R, I: I });
            if (state.records.length > 6) state.records.shift();
            render();
          }
        } else if (act === 'clear-records') {
          state.records = [];
          render();
        } else if (act === 'preset-const-r') {
          state.R = 6;
          state.U = 3;
          state.switchOn = true;
          state.records = [{ U: 3, R: 6, I: 0.5 }, { U: 6, R: 6, I: 1.0 }, { U: 9, R: 6, I: 1.5 }];
          render();
        } else if (act === 'preset-const-u') {
          state.U = 6;
          state.R = 6;
          state.switchOn = true;
          state.records = [{ U: 6, R: 4, I: 1.5 }, { U: 6, R: 6, I: 1.0 }, { U: 6, R: 12, I: 0.5 }];
          render();
        }
      });
    });
  }

  app.initBasics = function () {
    render();
  };

  app.openBasics = function (viewMode) {
    if (viewMode) state.viewMode = viewMode;
    render();
  };
})(window.OhmLab);
