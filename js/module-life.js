/* ==========================================================================
   模块三：生活场景探秘馆 — 5 大生活动态电路三栏联动
   ========================================================================== */
window.OhmLab = window.OhmLab || {};

(function (app) {
  const state = {
    scene: 'fuel',      // 'fuel' | 'scale' | 'lamp' | 'streetlight' | 'alarm'
    fuelPct: 50,        // 0..100
    fuelHasR0: true,    // 是否保留保护电阻 R0
    weightKg: 10,       // 0..60
    lampKnob: 60,       // 0..100 (亮度旋钮)
    lightPct: 75,       // 0..100 (环境光照)
    tempC: 35           // 20..100 (°C)
  };

  /* 通用等效串联电路 SVG（左电源、上定值电阻R0、右敏感/可变电阻Rs、电流表/电压表） */
  function renderSeriesEquivSvg(opts) {
    const I = opts.I;
    const overload = !!opts.overload;
    const dur = overload ? '0.22s' : app.currentToDuration(I);
    const paused = !overload && I <= 0.005;

    return `
      <svg viewBox="0 0 360 250" aria-label="${opts.title}等效电路图">
        <!-- 主回路 -->
        <path d="M 48 95 L 48 52 L 312 52 L 312 205 L 48 205 L 48 158"
              fill="none" stroke="#334155" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M 48 95 L 48 52 L 312 52 L 312 205 L 48 205 L 48 158"
              class="current-particles ${paused ? 'paused' : ''} ${overload ? 'overload' : ''}"
              style="--flow-dur:${dur || '2s'}"/>

        <!-- 电源 -->
        <rect x="28" y="95" width="40" height="63" rx="8" fill="#fff7ed" stroke="#fed7aa" stroke-width="2"/>
        <line x1="36" y1="118" x2="60" y2="118" stroke="#ea580c" stroke-width="3.5"/>
        <line x1="41" y1="138" x2="55" y2="138" stroke="#0f172a" stroke-width="5.5"/>
        <text x="74" y="132" text-anchor="start" font-size="11" font-weight="800" fill="#ea580c">${opts.U}V</text>

        <!-- 上方固定元件 R0 / 灯泡 -->
        ${opts.hasR0 !== false ? `
          <rect x="132" y="36" width="84" height="32" rx="6" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/>
          <text x="174" y="57" text-anchor="middle" font-size="12" font-weight="800" fill="#5b21b6">${opts.r0Label}</text>
        ` : `
          <line x1="132" y1="52" x2="216" y2="52" stroke="#dc2626" stroke-width="4" stroke-dasharray="6 3"/>
          <text x="174" y="38" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">已去掉保护电阻!</text>
        `}

        <!-- 右侧敏感/可变电阻 -->
        <rect x="294" y="88" width="36" height="74" rx="6" fill="#ddd6fe" stroke="#7c3aed" stroke-width="2.5"/>
        <text x="282" y="122" text-anchor="end" font-size="11.5" font-weight="800" fill="#6d28d9">${opts.rsName}</text>
        <text x="282" y="139" text-anchor="end" font-size="11.5" font-weight="800" fill="#5b21b6">${app.fmt(opts.Rs, 1)}Ω</text>

        <!-- 下方电流表 A -->
        <circle cx="174" cy="205" r="22" fill="${overload ? '#fef2f2' : '#eff6ff'}" stroke="${overload ? '#dc2626' : '#2563eb'}" stroke-width="2.5"/>
        <text x="174" y="203" text-anchor="middle" font-size="12" font-weight="800" fill="${overload ? '#dc2626' : '#2563eb'}">A</text>
        <text x="174" y="217" text-anchor="middle" font-size="9.5" font-weight="800" fill="${overload ? '#dc2626' : '#1d4ed8'}">${overload ? '短路!' : app.fmt(I, 2) + 'A'}</text>

        <!-- 可选电压表 -->
        ${opts.vTarget === 'R0' ? `
          <path d="M 118 52 L 118 122 L 230 122 L 230 52" fill="none" stroke="#ea580c" stroke-width="2" stroke-dasharray="4 3"/>
          <circle cx="174" cy="122" r="21" fill="#fff7ed" stroke="#ea580c" stroke-width="2.5"/>
          <text x="174" y="120" text-anchor="middle" font-size="12" font-weight="800" fill="#ea580c">V</text>
          <text x="174" y="134" text-anchor="middle" font-size="9.5" font-weight="800" fill="#c2410c">${app.fmt(opts.vVal, 1)}V</text>
        ` : opts.vTarget === 'Rs' ? `
          <path d="M 312 74 L 194 74 L 194 174 L 312 174" fill="none" stroke="#ea580c" stroke-width="2" stroke-dasharray="4 3"/>
          <circle cx="194" cy="124" r="21" fill="#fff7ed" stroke="#ea580c" stroke-width="2.5"/>
          <text x="194" y="122" text-anchor="middle" font-size="12" font-weight="800" fill="#ea580c">V</text>
          <text x="194" y="136" text-anchor="middle" font-size="9.5" font-weight="800" fill="#c2410c">${app.fmt(opts.vVal, 1)}V</text>
        ` : ''}
      </svg>
    `;
  }

  /* -------------------- 1. 汽车油量表 -------------------- */
  function renderFuel() {
    const U = 12;
    const R0 = state.fuelHasR0 ? 10 : 0;
    const Rp = ((100 - state.fuelPct) / 100) * 20; // 油满->0Ω, 油空->20Ω
    const Rtot = R0 + Rp;
    const isShort = Rtot <= 0.05;
    const I = isShort ? 9.99 : U / Rtot;

    // 浮标与杠杆几何位置
    const oilH = 14 + (state.fuelPct / 100) * 100;
    const oilY = 186 - oilH;
    const floatY = oilY;
    // 杠杆支点在 (155, 115)，左端连浮标 x=85，右端连滑片 x=225
    const rightY = 230 - floatY;

    return `
      <div class="grid-3-life">
        <div class="card">
          <div class="card-header"><h2 class="card-title">实物交互：汽车油箱</h2></div>
          <div class="svg-stage">
            <svg viewBox="0 0 280 230" aria-label="汽车油箱浮标与滑变联动">
              <!-- 油箱 -->
              <rect x="26" y="64" width="106" height="126" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="3"/>
              <!-- 汽油 -->
              <rect x="29" y="${oilY}" width="100" height="${oilH}" rx="6" fill="#fbbf24" opacity="0.72"/>
              <text x="79" y="54" text-anchor="middle" font-size="12" font-weight="800" fill="#b45309">油箱油量：${state.fuelPct}%</text>
              <!-- 浮标 -->
              <ellipse cx="79" cy="${floatY}" rx="18" ry="10" fill="#ea580c" stroke="#9a3412" stroke-width="2"/>
              <!-- 杠杆 -->
              <line x1="79" y1="${floatY}" x2="222" y2="${rightY}" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
              <polygon points="148,125 162,125 155,115" fill="#475569"/>
              <circle cx="155" cy="115" r="5" fill="#0f172a"/>
              <!-- 竖直滑动变阻器 -->
              <rect x="224" y="56" width="22" height="130" rx="5" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2.5"/>
              <!-- 有效接入段（下端接入，滑片向下阻值变小） -->
              <rect x="224" y="${Math.max(56, Math.min(186, rightY))}" width="22" height="${Math.max(0, 186 - Math.max(56, Math.min(186, rightY)))}" rx="4" fill="#a78bfa"/>
              <polygon points="212,${rightY - 6} 212,${rightY + 6} 224,${rightY}" fill="#7c3aed"/>
              <text x="235" y="45" text-anchor="middle" font-size="11" font-weight="800" fill="#7c3aed">Rₚ=${app.fmt(Rp, 1)}Ω</text>
              <text x="155" y="212" text-anchor="middle" font-size="11" fill="#475569">油面上升 → 浮标上浮 → 滑片下移</text>
            </svg>
          </div>
          <div class="control-group" style="margin-top:12px;">
            <div class="control-header">
              <span>拖动改变油箱油量</span>
              <span class="val-badge val-voltage">${state.fuelPct}%</span>
            </div>
            <input id="life-fuel-slider" type="range" class="slider-voltage" min="0" max="100" step="5" value="${state.fuelPct}">
            <div class="slider-ticks"><span>油箱空 (E)</span><span>半箱</span><span>油箱满 (F)</span></div>
          </div>
          <button class="btn btn-sm ${state.fuelHasR0 ? 'btn-danger-outline' : 'btn-success'}" data-life="toggle-r0" style="width:100%;">
            ${state.fuelHasR0 ? '试试去掉保护电阻 R₀（看看加满油会怎样！）' : '恢复保护电阻 R₀ = 10Ω'}
          </button>
        </div>

        <div class="card">
          <div class="card-header"><h2 class="card-title">等效电路图</h2></div>
          <div class="svg-stage">
            ${renderSeriesEquivSvg({
              title: '油量表',
              U: U,
              r0Label: 'R₀=10Ω',
              hasR0: state.fuelHasR0,
              rsName: '滑变Rₚ',
              Rs: Rp,
              I: I,
              overload: isShort
            })}
          </div>
          <div class="callout ${isShort ? 'callout-warn' : ''}">
            ${isShort
              ? '<strong>危险！电源直接短路！</strong> 去掉 R₀ 且油箱加满时，Rₚ = 0Ω，电流瞬间飙升会烧毁电源和仪表！这就是<strong>定值电阻 R₀ 保护电路</strong>的关键作用！'
              : '<strong>动态链条：</strong>油量增多 → 浮标上升 → 滑片下移 → <strong>Rₚ 变小</strong> → 总电阻变小 → <strong>电流表（油量表）示数变大</strong>！'}
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h2 class="card-title">仪表盘与中考考点</h2></div>
          <div style="display:flex; justify-content:center; padding:8px 0;">
            ${app.renderGaugeSvg({ value: isShort ? 1.5 : I, max: 1.2, label: '油量表（电流表改装）', unit: 'A', color: '#2563eb' })}
          </div>
          <div class="meter-grid">
            <div class="meter-box resistance">
              <div class="meter-label">滑变阻值 Rₚ</div>
              <div class="meter-value">${app.fmt(Rp, 1)} Ω</div>
            </div>
            <div class="meter-box ${isShort ? 'danger' : 'current'}">
              <div class="meter-label">油量表电流</div>
              <div class="meter-value">${isShort ? '短路!' : app.fmt(I, 2) + ' A'}</div>
            </div>
          </div>
          <div class="callout callout-orange">
            <strong>必考两问：</strong><br>
            1. 油量表由什么表改装？串联在干路中，是<strong>电流表</strong>。<br>
            2. R₀ 的作用是什么？防止油箱加满（Rₚ=0）时发生<strong>电源短路</strong>，起保护电路作用。
          </div>
        </div>
      </div>
    `;
  }

  /* -------------------- 2. 电子体重秤（压敏电阻） -------------------- */
  function renderScale() {
    const U = 12;
    const R0 = 10;
    const m = state.weightKg;
    const Rf = Math.max(6, 30 - 0.4 * m); // 压力越大，压敏电阻越小
    const I = U / (R0 + Rf);
    const U0 = I * R0;
    const compress = (m / 60) * 26;

    return `
      <div class="grid-3-life">
        <div class="card">
          <div class="card-header"><h2 class="card-title">实物交互：压敏电子秤</h2></div>
          <div class="svg-stage">
            <svg viewBox="0 0 280 230" aria-label="压敏电子秤示意图">
              <!-- 秤盘与重物 -->
              <rect x="75" y="${54 + compress}" width="130" height="44" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>
              <text x="140" y="${81 + compress}" text-anchor="middle" font-size="14" font-weight="800" fill="#1d4ed8">
                ${m === 0 ? '空秤 (0 kg)' : '重物 ' + m + ' kg'}
              </text>
              <rect x="55" y="${98 + compress}" width="170" height="12" rx="4" fill="#475569"/>
              <!-- 弹簧压缩 -->
              <path d="M 140 ${110 + compress} L 125 ${122 + compress * 0.7} L 155 ${136 + compress * 0.4} L 125 ${150 + compress * 0.2} L 140 164"
                    fill="none" stroke="#64748b" stroke-width="3.5" stroke-linejoin="round"/>
              <!-- 压敏电阻片 -->
              <rect x="56" y="164" width="168" height="24" rx="6" fill="#ddd6fe" stroke="#7c3aed" stroke-width="2.5"/>
              <text x="140" y="180" text-anchor="middle" font-size="11.5" font-weight="800" fill="#5b21b6">压敏电阻 R_F = ${app.fmt(Rf, 1)}Ω</text>
              <!-- 底座 -->
              <rect x="40" y="188" width="200" height="20" rx="6" fill="#cbd5e1"/>
            </svg>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:10px;">
            ${[
              { label: '空秤 0kg', v: 0 },
              { label: '书包 5kg', v: 5 },
              { label: '西瓜 10kg', v: 10 },
              { label: '哑铃 20kg', v: 20 },
              { label: '同学 45kg', v: 45 }
            ].map(function (item) {
              return `<button class="btn btn-sm ${m === item.v ? 'btn-primary' : ''}" data-life="weight" data-val="${item.v}">${item.label}</button>`;
            }).join('')}
          </div>
          <div class="control-group" style="margin-top:10px;">
            <div class="control-header"><span>连续调节重量</span><span class="val-badge val-current">${m} kg</span></div>
            <input id="life-weight-slider" type="range" min="0" max="60" step="1" value="${m}">
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h2 class="card-title">等效电路图</h2></div>
          <div class="svg-stage">
            ${renderSeriesEquivSvg({
              title: '电子秤',
              U: U,
              r0Label: 'R₀=10Ω',
              rsName: '压敏R_F',
              Rs: Rf,
              I: I,
              vTarget: 'R0',
              vVal: U0
            })}
          </div>
          <div class="callout">
            <strong>动态链条：</strong>物体越重 → 压力 F 越大 → 压敏电阻 <strong>R_F 越小</strong> → 电流 I 越大 → 定值电阻两端电压 <strong>U₀ = I·R₀ 越大</strong> → 显示屏读数越大！
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h2 class="card-title">体重显示屏与解析</h2></div>
          <div style="background:#0f172a; color:#38bdf8; border-radius:14px; padding:18px; text-align:center; font-family:Consolas,monospace; margin-bottom:12px;">
            <div style="font-size:0.78rem; color:#94a3b8;">电子秤电压表改装显示</div>
            <div style="font-size:2rem; font-weight:800; margin:4px 0;">${m.toFixed(1)} kg</div>
            <div style="font-size:0.85rem; color:#fb923c;">对应电压 U₀ = ${app.fmt(U0, 2)} V</div>
          </div>
          <div class="callout callout-success">
            <strong>思考题：</strong>如果把电压表改接在压敏电阻 R_F 两端，物体越重时，电压表示数反而会<strong>变小</strong>，不符合“越重示数越大”的直观习惯！所以通常把仪表接在定值电阻 R₀ 两端。
          </div>
        </div>
      </div>
    `;
  }

  /* -------------------- 3. 旋钮调光台灯 -------------------- */
  function renderLamp() {
    const U = 12;
    const RL = 10;
    const knob = state.lampKnob; // 0..100
    const Rp = ((100 - knob) / 100) * 30;
    const I = U / (RL + Rp);
    const UL = I * RL;
    const glowOpacity = Math.max(0.08, Math.min(0.95, Math.pow(UL / U, 1.6)));

    return `
      <div class="grid-3-life">
        <div class="card">
          <div class="card-header"><h2 class="card-title">实物交互：调光台灯</h2></div>
          <div class="svg-stage">
            <svg viewBox="0 0 280 230" aria-label="调光台灯示意图">
              <!-- 光锥 -->
              <polygon points="118,92 192,92 238,210 72,210" fill="#fde047" opacity="${(glowOpacity * 0.55).toFixed(2)}"/>
              <!-- 灯杆与底座 -->
              <path d="M 80 205 L 80 120 Q 80 65 135 65 L 155 65" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round"/>
              <rect x="48" y="198" width="90" height="16" rx="6" fill="#475569"/>
              <!-- 灯罩 -->
              <path d="M 126 65 L 184 65 L 198 96 L 112 96 Z" fill="#2563eb"/>
              <!-- 灯泡 -->
              <circle cx="155" cy="96" r="15" fill="#fef08a" stroke="#eab308" stroke-width="2" opacity="${(0.25 + glowOpacity * 0.75).toFixed(2)}"/>
              <!-- 亮度标签 -->
              <text x="155" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="#b45309">
                台灯亮度：${knob >= 80 ? '非常明亮' : knob >= 40 ? '柔和护眼' : '微弱夜灯'}
              </text>
            </svg>
          </div>
          <div class="control-group" style="margin-top:12px;">
            <div class="control-header">
              <span>旋转调光旋钮（顺时针变亮）</span>
              <span class="val-badge val-voltage">${knob}%</span>
            </div>
            <input id="life-lamp-slider" type="range" class="slider-voltage" min="0" max="100" step="5" value="${knob}">
            <div class="slider-ticks"><span>最暗 (Rₚ=30Ω)</span><span>适中</span><span>最亮 (Rₚ=0Ω)</span></div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h2 class="card-title">等效电路图</h2></div>
          <div class="svg-stage">
            ${renderSeriesEquivSvg({
              title: '调光台灯',
              U: U,
              r0Label: '灯泡10Ω',
              rsName: '调光Rₚ',
              Rs: Rp,
              I: I,
              vTarget: 'R0',
              vVal: UL
            })}
          </div>
          <div class="callout">
            <strong>本质原理：</strong>调光旋钮内部就是一个<strong>旋转式滑动变阻器</strong>！向右拧减小 Rₚ → 电流 I 增大 → 灯泡分到的电压 U_L 增大 → 灯泡变亮！
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h2 class="card-title">实时电学数据</h2></div>
          <div class="meter-grid">
            <div class="meter-box current"><div class="meter-label">电路电流 I</div><div class="meter-value">${app.fmt(I, 2)} A</div></div>
            <div class="meter-box voltage"><div class="meter-label">灯泡电压 U_L</div><div class="meter-value">${app.fmt(UL, 2)} V</div></div>
            <div class="meter-box resistance"><div class="meter-label">旋钮电阻 Rₚ</div><div class="meter-value">${app.fmt(Rp, 1)} Ω</div></div>
          </div>
          <div class="callout callout-orange">
            <strong>节能小思考：</strong>这种纯电阻串联调光方式，在调暗时一部分电能会消耗在变阻器 Rₚ 上发热；现代 LED 调光台灯则会用高频开关（PWM）来更省电！
          </div>
        </div>
      </div>
    `;
  }

  /* -------------------- 4. 光敏自动路灯 -------------------- */
  function renderStreetlight() {
    const U = 12;
    const R0 = 10;
    const light = state.lightPct; // 0(黑夜)..100(正午)
    const Rg = 4 + ((100 - light) / 100) * 36; // 越暗电阻越大 (4Ω..40Ω)
    const I = U / (R0 + Rg);
    const Ug = I * Rg; // 控制模块监测光敏电阻分压
    const lampOn = Ug >= 7.5;

    // 天空颜色从浅蓝过渡到深蓝夜空
    const skyR = Math.round(15 + (light / 100) * 185);
    const skyG = Math.round(23 + (light / 100) * 207);
    const skyB = Math.round(42 + (light / 100) * 210);
    const skyColor = `rgb(${skyR}, ${skyG}, ${skyB})`;

    return `
      <div class="grid-3-life">
        <div class="card">
          <div class="card-header"><h2 class="card-title">实物交互：光敏自动路灯</h2></div>
          <div class="svg-stage" style="padding:0; overflow:hidden;">
            <svg viewBox="0 0 280 230" aria-label="光敏自动路灯示意图">
              <rect x="0" y="0" width="280" height="190" fill="${skyColor}"/>
              <rect x="0" y="190" width="280" height="40" fill="#334155"/>
              <!-- 太阳/月亮 -->
              <circle cx="${45 + light * 1.4}" cy="${115 - light * 0.7}" r="20" fill="${light > 35 ? '#facc15' : '#e2e8f0'}"/>
              <!-- 路灯光锥 -->
              ${lampOn ? `<polygon points="172,76 206,76 248,195 130,195" fill="#fef08a" opacity="0.52"/>` : ''}
              <!-- 路灯杆 -->
              <path d="M 220 195 L 220 64 L 185 64" fill="none" stroke="#64748b" stroke-width="7" stroke-linecap="round"/>
              <rect x="170" y="60" width="32" height="14" rx="5" fill="#1e293b"/>
              <circle cx="186" cy="75" r="7" fill="${lampOn ? '#fef08a' : '#64748b'}"/>
              <!-- 状态徽章 -->
              <rect x="12" y="12" width="126" height="26" rx="8" fill="rgba(15,23,42,0.72)"/>
              <text x="75" y="29" text-anchor="middle" font-size="11.5" font-weight="800" fill="${lampOn ? '#fde047' : '#cbd5e1'}">
                ${lampOn ? '天黑了 · 路灯已开启' : '光线充足 · 路灯关闭'}
              </text>
            </svg>
          </div>
          <div class="control-group" style="margin-top:12px;">
            <div class="control-header">
              <span>拖动改变天色光照强度</span>
              <span class="val-badge val-voltage">${light}%</span>
            </div>
            <input id="life-light-slider" type="range" class="slider-voltage" min="0" max="100" step="5" value="${light}">
            <div class="slider-ticks"><span>深夜 (0%)</span><span>黄昏</span><span>正午强光 (100%)</span></div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h2 class="card-title">等效控制电路</h2></div>
          <div class="svg-stage">
            ${renderSeriesEquivSvg({
              title: '光敏路灯',
              U: U,
              r0Label: 'R₀=10Ω',
              rsName: '光敏R_G',
              Rs: Rg,
              I: I,
              vTarget: 'Rs',
              vVal: Ug
            })}
          </div>
          <div class="callout">
            <strong>光敏电阻特性：</strong>光照越强，阻值越小；<strong>天越黑，阻值越大</strong>。<br>
            天黑 → R_G 增大 → 串联分压 U_G 升高，当 U_G ≥ 7.5V 时触发自动开关点亮路灯！
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h2 class="card-title">触发阈值监测</h2></div>
          <div class="meter-grid">
            <div class="meter-box resistance"><div class="meter-label">光敏阻值 R_G</div><div class="meter-value">${app.fmt(Rg, 1)} Ω</div></div>
            <div class="meter-box voltage"><div class="meter-label">控制电压 U_G</div><div class="meter-value">${app.fmt(Ug, 2)} V</div></div>
          </div>
          <div class="callout ${lampOn ? 'callout-success' : ''}">
            <strong>自动开关状态：${lampOn ? '已吸合（亮灯）' : '未达到 7.5V（熄灭）'}</strong><br>
            当前 U_G = ${app.fmt(Ug, 2)} V（开启阈值 7.50 V）。<br>
            <em>中考延伸：若想让路灯在天还没那么黑时就提前亮起，应减小定值电阻 R₀，让光敏电阻更容易分到 7.5V！</em>
          </div>
        </div>
      </div>
    `;
  }

  /* -------------------- 5. 热敏温控报警器 -------------------- */
  function renderAlarm() {
    const U = 12;
    const R0 = 10;
    const T = state.tempC;
    const Rt = Math.max(10, 50 - 0.45 * (T - 20)); // 温度越高，阻值越小
    const I = U / (R0 + Rt);
    const alarming = I >= 0.30;

    const mercH = 20 + ((T - 20) / 80) * 110;

    return `
      <div class="grid-3-life">
        <div class="card">
          <div class="card-header"><h2 class="card-title">实物交互：高温火警报警器</h2></div>
          <div class="svg-stage">
            <svg viewBox="0 0 280 230" aria-label="热敏温控报警器示意图">
              <!-- 温度计 -->
              <rect x="46" y="34" width="24" height="140" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2.5"/>
              <rect x="52" y="${168 - mercH}" width="12" height="${mercH}" rx="6" fill="${alarming ? '#dc2626' : '#f97316'}"/>
              <circle cx="58" cy="176" r="18" fill="${alarming ? '#dc2626' : '#f97316'}" stroke="#9a3412" stroke-width="2"/>
              <text x="58" y="214" text-anchor="middle" font-size="13" font-weight="800" fill="${alarming ? '#dc2626' : '#ea580c'}">${T} °C</text>

              <!-- 警报灯 -->
              <g class="${alarming ? 'alarm-pulse' : ''}">
                ${alarming ? `
                  <circle cx="185" cy="108" r="54" fill="#fee2e2" opacity="0.7"/>
                  <circle cx="185" cy="108" r="38" fill="#fca5a5" opacity="0.8"/>
                ` : ''}
                <path d="M 160 128 A 25 25 0 0 1 210 128 Z" fill="${alarming ? '#dc2626' : '#94a3b8'}"/>
                <rect x="150" y="128" width="70" height="16" rx="4" fill="#334155"/>
              </g>
              <text x="185" y="172" text-anchor="middle" font-size="13" font-weight="800" fill="${alarming ? '#dc2626' : '#059669'}">
                ${alarming ? '嘀嘀嘀！高温警报触发！' : '温度正常 · 静音待机'}
              </text>
            </svg>
          </div>
          <div class="control-group" style="margin-top:12px;">
            <div class="control-header">
              <span>升高环境温度（模拟火情）</span>
              <span class="val-badge ${alarming ? '' : 'val-voltage'}" style="${alarming ? 'background:#fee2e2;color:#dc2626;' : ''}">${T} °C</span>
            </div>
            <input id="life-temp-slider" type="range" class="slider-voltage" min="20" max="100" step="2" value="${T}">
            <div class="slider-ticks"><span>室温 20°C</span><span>60°C</span><span>高温 100°C</span></div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h2 class="card-title">等效报警电路</h2></div>
          <div class="svg-stage">
            ${renderSeriesEquivSvg({
              title: '热敏报警器',
              U: U,
              r0Label: 'R₀=10Ω',
              rsName: '热敏R_T',
              Rs: Rt,
              I: I,
              overload: alarming
            })}
          </div>
          <div class="callout ${alarming ? 'callout-warn' : ''}">
            <strong>动态链条：</strong>温度升高 → 负温度系数热敏电阻 <strong>R_T 阻值减小</strong> → 总电阻减小 → <strong>电路电流 I 增大</strong> → 当 I ≥ 0.30 A 时电磁铁吸合，拉响警报！
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h2 class="card-title">电流阈值仪表</h2></div>
          <div style="display:flex; justify-content:center; padding:8px 0;">
            ${app.renderGaugeSvg({ value: I, max: 0.30, label: '报警电流 (阈值0.30A)', unit: 'A', color: '#dc2626' })}
          </div>
          <div class="callout callout-orange">
            <strong>中考高频变式：</strong><br>
            如果希望报警器在<strong>更低的温度</strong>（更灵敏）就提前报警，应该如何调节保护电阻 R₀？<br>
            答：<strong>减小 R₀</strong>（让电路在 R_T 还比较大时就能达到 0.30 A）！
          </div>
        </div>
      </div>
    `;
  }

  function render() {
    const container = document.getElementById('view-life');
    if (!container) return;

    let bodyHtml = '';
    if (state.scene === 'fuel') bodyHtml = renderFuel();
    else if (state.scene === 'scale') bodyHtml = renderScale();
    else if (state.scene === 'lamp') bodyHtml = renderLamp();
    else if (state.scene === 'streetlight') bodyHtml = renderStreetlight();
    else bodyHtml = renderAlarm();

    container.innerHTML = `
      <div class="sub-tabs" role="tablist">
        <button class="sub-tab ${state.scene === 'fuel' ? 'active' : ''}" data-life-tab="fuel">1. 汽车油量表</button>
        <button class="sub-tab ${state.scene === 'scale' ? 'active' : ''}" data-life-tab="scale">2. 电子体重秤</button>
        <button class="sub-tab ${state.scene === 'lamp' ? 'active' : ''}" data-life-tab="lamp">3. 旋钮调光台灯</button>
        <button class="sub-tab ${state.scene === 'streetlight' ? 'active' : ''}" data-life-tab="streetlight">4. 光敏自动路灯</button>
        <button class="sub-tab ${state.scene === 'alarm' ? 'active' : ''}" data-life-tab="alarm">5. 热敏温控报警器</button>
      </div>
      ${bodyHtml}
    `;

    bindEvents(container);
  }

  function bindEvents(container) {
    container.querySelectorAll('[data-life-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.scene = btn.getAttribute('data-life-tab');
        render();
      });
    });

    const fuelSlider = container.querySelector('#life-fuel-slider');
    if (fuelSlider) fuelSlider.addEventListener('input', function (e) { state.fuelPct = parseInt(e.target.value, 10); render(); });

    const weightSlider = container.querySelector('#life-weight-slider');
    if (weightSlider) weightSlider.addEventListener('input', function (e) { state.weightKg = parseInt(e.target.value, 10); render(); });

    const lampSlider = container.querySelector('#life-lamp-slider');
    if (lampSlider) lampSlider.addEventListener('input', function (e) { state.lampKnob = parseInt(e.target.value, 10); render(); });

    const lightSlider = container.querySelector('#life-light-slider');
    if (lightSlider) lightSlider.addEventListener('input', function (e) { state.lightPct = parseInt(e.target.value, 10); render(); });

    const tempSlider = container.querySelector('#life-temp-slider');
    if (tempSlider) tempSlider.addEventListener('input', function (e) { state.tempC = parseInt(e.target.value, 10); render(); });

    container.querySelectorAll('[data-life]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const act = btn.getAttribute('data-life');
        if (act === 'toggle-r0') {
          state.fuelHasR0 = !state.fuelHasR0;
          render();
        } else if (act === 'weight') {
          state.weightKg = parseInt(btn.getAttribute('data-val'), 10);
          render();
        }
      });
    });
  }

  app.initLife = function () {
    render();
  };

  app.openLife = function (scene) {
    if (scene) state.scene = scene;
    render();
  };
})(window.OhmLab);
