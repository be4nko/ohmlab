/* ==========================================================================
   电功与电功率 · 模块三：多档位家电与焦耳定律实验室
   ========================================================================== */
window.OhmLab = window.OhmLab || {};

(function (app) {
  const state = {
    scene: 'rice',   // 'rice' | 'three' | 'joule'
    riceHeat: true,  // 电饭锅：true=加热(短路R2), false=保温(串联)
    gear: 'mid',     // 三档位：'low' | 'mid' | 'high'
    jouleI: 1.0,     // 焦耳定律电流 (0.5..2.0 A)
    jouleT: 60       // 焦耳定律时间 (10..120 s)
  };

  /* -------------------- 1. 电饭锅双档位（加热 vs 保温） -------------------- */
  function renderRice() {
    const U = 220;
    const R1 = 44;
    const R2 = 176;
    const isHeat = state.riceHeat;
    const Rtot = isHeat ? R1 : (R1 + R2);
    const I = U / Rtot;
    const P = (U * U) / Rtot;
    const dur = isHeat ? '0.45s' : '1.9s';

    return `
      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">电饭锅双档位电路（220V）</h2>
            <div class="segmented">
              <button class="seg-btn ${isHeat ? 'active' : ''}" data-pa-rice="1">高温加热档 (S₂闭合)</button>
              <button class="seg-btn ${!isHeat ? 'active' : ''}" data-pa-rice="0">低温保温档 (S₂断开)</button>
            </div>
          </div>

          <div class="svg-stage">
            <svg viewBox="0 0 540 265" aria-label="电饭锅加热保温双档位电路">
              <!-- 主回路 -->
              <path d="M 65 105 L 65 65 L 475 65 L 475 215 L 65 215 L 65 170" fill="none" stroke="#334155" stroke-width="4" stroke-linejoin="round"/>
              <!-- S2 并联在 R2 下方 -->
              <path d="M 285 65 L 285 145 L 425 145 L 425 65" fill="none" stroke="${isHeat ? '#dc2626' : '#94a3b8'}" stroke-width="3.5"/>

              <!-- 实际电流粒子路径 -->
              ${isHeat
                ? `<path d="M 65 105 L 65 65 L 285 65 L 285 145 L 425 145 L 425 65 L 475 65 L 475 215 L 65 215 L 65 170" class="current-particles" style="--flow-dur:${dur}"/>`
                : `<path d="M 65 105 L 65 65 L 475 65 L 475 215 L 65 215 L 65 170" class="current-particles" style="--flow-dur:${dur}"/>`
              }

              <!-- 220V 电源 -->
              <rect x="38" y="105" width="54" height="65" rx="8" fill="#fff7ed" stroke="#fed7aa" stroke-width="2"/>
              <text x="65" y="142" text-anchor="middle" font-size="12" font-weight="800" fill="#ea580c">220V</text>

              <!-- 发热盘 R1 (红热效果随档位变化) -->
              ${isHeat ? `<rect x="128" y="42" width="104" height="46" rx="10" fill="#ef4444" opacity="0.22"/>` : ''}
              <rect x="135" y="49" width="90" height="32" rx="6" fill="${isHeat ? '#fee2e2' : '#ede9fe'}" stroke="${isHeat ? '#dc2626' : '#7c3aed'}" stroke-width="3"/>
              <text x="180" y="70" text-anchor="middle" font-size="13" font-weight="800" fill="${isHeat ? '#b91c1c' : '#5b21b6'}">R₁=44Ω</text>
              <text x="180" y="34" text-anchor="middle" font-size="11.5" font-weight="800" fill="${isHeat ? '#dc2626' : '#64748b'}">${isHeat ? '猛烈加热中！' : '微弱保温中'}</text>

              <!-- 限流电阻 R2 -->
              <rect x="310" y="49" width="90" height="32" rx="6" fill="${isHeat ? '#f1f5f9' : '#ede9fe'}" stroke="${isHeat ? '#94a3b8' : '#7c3aed'}" stroke-width="3"/>
              <text x="355" y="70" text-anchor="middle" font-size="13" font-weight="800" fill="${isHeat ? '#94a3b8' : '#5b21b6'}">R₂=176Ω</text>
              <text x="355" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="${isHeat ? '#dc2626' : '#7c3aed'}">${isHeat ? '已被 S₂ 短路' : '串联降功率'}</text>

              <!-- 温控开关 S2 -->
              <rect x="325" y="131" width="60" height="28" fill="#f9fcff"/>
              <circle cx="333" cy="145" r="4.5" fill="#0f172a"/>
              <circle cx="377" cy="145" r="4.5" fill="#0f172a"/>
              ${isHeat
                ? '<line x1="333" y1="145" x2="377" y2="145" stroke="#dc2626" stroke-width="4"/>'
                : '<line x1="333" y1="145" x2="372" y2="127" stroke="#64748b" stroke-width="4"/>'
              }
              <text x="355" y="176" text-anchor="middle" font-size="12" font-weight="800" fill="${isHeat ? '#dc2626' : '#475569'}">温控开关 S₂（${isHeat ? '闭合 · 加热' : '断开 · 保温'}）</text>
            </svg>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h2 class="card-title">档位判定“一句话秒杀”</h2></div>
          <div class="meter-grid">
            <div class="meter-box resistance"><div class="meter-label">总电阻 R总</div><div class="meter-value">${Rtot} Ω</div></div>
            <div class="meter-box current"><div class="meter-label">工作电流 I</div><div class="meter-value">${app.fmt(I, 1)} A</div></div>
            <div class="meter-box power"><div class="meter-label">当前总功率 P</div><div class="meter-value">${Math.round(P)} W</div></div>
          </div>

          <div class="callout callout-orange">
            <strong>多档位判别金句（家庭电压 U = 220V 恒定）：</strong><br>
            由 <strong>P = U² / R<sub>总</sub></strong> 可知：<strong>总电阻越小，功率越大（高温档）；总电阻越大，功率越小（低温档）！</strong><br>
            • <strong>加热档</strong>（S₂ 闭合，仅 R₁）：P<sub>加</sub> = 220² / 44 = <strong>1100 W</strong><br>
            • <strong>保温档</strong>（S₂ 断开，R₁+R₂ 串联）：P<sub>保</sub> = 220² / (44+176) = <strong>220 W</strong>
          </div>
        </div>
      </div>
    `;
  }

  /* -------------------- 2. 三档位电热器（串 / 单 / 并） -------------------- */
  function renderThreeGear() {
    const U = 220;
    const R = 44; // R1 = R2 = 44Ω
    const cfg = {
      low: { name: '低温档（R₁、R₂ 串联）', Rtot: 88, P: 550, I: 2.5, color: '#2563eb' },
      mid: { name: '中温档（只接入 R₁）', Rtot: 44, P: 1100, I: 5.0, color: '#ea580c' },
      high: { name: '高温档（R₁、R₂ 并联）', Rtot: 22, P: 2200, I: 10.0, color: '#dc2626' }
    }[state.gear];

    return `
      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">三档位电热器（R₁ = R₂ = 44Ω，220V）</h2>
            <div class="segmented">
              <button class="seg-btn ${state.gear === 'low' ? 'active' : ''}" data-pa-gear="low">低温·串联</button>
              <button class="seg-btn ${state.gear === 'mid' ? 'active' : ''}" data-pa-gear="mid">中温·单接</button>
              <button class="seg-btn ${state.gear === 'high' ? 'active' : ''}" data-pa-gear="high">高温·并联</button>
            </div>
          </div>

          <div class="svg-stage">
            <svg viewBox="0 0 540 245" aria-label="三档位串联单接并联对比图">
              <!-- 三种等效连接可视化 -->
              ${state.gear === 'low' ? `
                <path d="M 65 95 L 65 60 L 475 60 L 475 190 L 65 190 L 65 155" fill="none" stroke="#334155" stroke-width="4"/>
                <path d="M 65 95 L 65 60 L 475 60 L 475 190 L 65 190 L 65 155" class="current-particles" style="--flow-dur:1.8s"/>
                <rect x="145" y="44" width="90" height="32" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/>
                <text x="190" y="65" text-anchor="middle" font-size="13" font-weight="800" fill="#1d4ed8">R₁=44Ω</text>
                <rect x="305" y="44" width="90" height="32" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/>
                <text x="350" y="65" text-anchor="middle" font-size="13" font-weight="800" fill="#1d4ed8">R₂=44Ω</text>
              ` : state.gear === 'mid' ? `
                <path d="M 65 95 L 65 60 L 475 60 L 475 190 L 65 190 L 65 155" fill="none" stroke="#334155" stroke-width="4"/>
                <path d="M 65 95 L 65 60 L 475 60 L 475 190 L 65 190 L 65 155" class="current-particles" style="--flow-dur:0.9s"/>
                <rect x="220" y="44" width="100" height="32" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="3"/>
                <text x="270" y="65" text-anchor="middle" font-size="13" font-weight="800" fill="#c2410c">仅 R₁=44Ω</text>
              ` : `
                <path d="M 65 95 L 65 55 L 475 55 L 475 195 L 65 195 L 65 155" fill="none" stroke="#334155" stroke-width="4"/>
                <path d="M 150 55 L 150 135 L 390 135 L 390 55" fill="none" stroke="#334155" stroke-width="3.5"/>
                <path d="M 150 55 L 390 55" class="current-particles overload" style="--flow-dur:0.45s"/>
                <path d="M 150 135 L 390 135" class="current-particles overload" style="--flow-dur:0.45s"/>
                <rect x="225" y="39" width="90" height="32" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="3"/>
                <text x="270" y="60" text-anchor="middle" font-size="13" font-weight="800" fill="#b91c1c">R₁=44Ω</text>
                <rect x="225" y="119" width="90" height="32" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="3"/>
                <text x="270" y="140" text-anchor="middle" font-size="13" font-weight="800" fill="#b91c1c">R₂=44Ω</text>
              `}
              <rect x="38" y="95" width="54" height="60" rx="8" fill="#fff7ed" stroke="#fed7aa" stroke-width="2"/>
              <text x="65" y="130" text-anchor="middle" font-size="12" font-weight="800" fill="#ea580c">220V</text>
              <text x="270" y="226" text-anchor="middle" font-size="13" font-weight="800" fill="${cfg.color}">${cfg.name} · 功率 ${cfg.P} W</text>
            </svg>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h2 class="card-title">三档位功率黄金比例（1 : 2 : 4）</h2></div>
          <div class="meter-grid">
            <div class="meter-box resistance"><div class="meter-label">总电阻 R总</div><div class="meter-value">${cfg.Rtot} Ω</div></div>
            <div class="meter-box current"><div class="meter-label">干路电流 I</div><div class="meter-value">${app.fmt(cfg.I, 1)} A</div></div>
            <div class="meter-box power"><div class="meter-label">当前功率 P</div><div class="meter-value">${cfg.P} W</div></div>
          </div>

          <div class="callout callout-success">
            <strong>必记规律：</strong>相同两根电阻丝（R₁ = R₂ = R）：<br>
            • <strong>串联（低温档）</strong>：R<sub>总</sub> = 2R → P<sub>低</sub> = 550 W（1 份）<br>
            • <strong>单接（中温档）</strong>：R<sub>总</sub> = R → P<sub>中</sub> = 1100 W（2 份）<br>
            • <strong>并联（高温档）</strong>：R<sub>总</sub> = R/2 → P<sub>高</sub> = 2200 W（4 份）<br>
            <strong>串 : 单 : 并 = 1 : 2 : 4！</strong>（记住“越并电阻越小、功率越大”！）
          </div>
        </div>
      </div>
    `;
  }

  /* -------------------- 3. 焦耳定律 Q = I²Rt 对比实验 -------------------- */
  function renderJoule() {
    const I = state.jouleI;
    const t = state.jouleT;
    const R1 = 5;
    const R2 = 10;
    const Q1 = I * I * R1 * t;
    const Q2 = I * I * R2 * t;
    // 液面高度差映射 (max Q2 = 4 * 10 * 120 = 4800J -> 90px)
    const h1 = Math.min(92, (Q1 / 4800) * 92);
    const h2 = Math.min(92, (Q2 / 4800) * 92);

    return `
      <div class="grid-2">
        <div class="card">
          <div class="card-header"><h2 class="card-title">焦耳定律演示：Q = I²Rt（串联控 I、t 相同）</h2></div>
          <div class="svg-stage">
            <svg viewBox="0 0 540 260" aria-label="焦耳定律双烧瓶U形管液面高度差实验">
              <!-- 串联导线 -->
              <path d="M 40 210 L 125 210 L 125 165 M 165 165 L 165 210 L 355 210 L 355 165 M 395 165 L 395 210 L 500 210"
                    fill="none" stroke="#334155" stroke-width="3.5"/>
              <path d="M 40 210 L 500 210" class="current-particles" style="--flow-dur:${app.currentToDuration(I)}"/>

              <!-- 左烧瓶 R1=5Ω -->
              <rect x="90" y="95" width="110" height="90" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>
              <path d="M 125 165 L 135 135 L 145 165 L 155 135 L 165 165" fill="none" stroke="#ea580c" stroke-width="3.5"/>
              <text x="145" y="120" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">R₁ = 5 Ω</text>
              <text x="145" y="236" text-anchor="middle" font-size="12" font-weight="800" fill="#2563eb">Q₁ = ${Math.round(Q1)} J</text>

              <!-- 左 U 形管液面差 -->
              <rect x="218" y="45" width="16" height="120" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>
              <rect x="220" y="${163 - h1 - 16}" width="12" height="${h1 + 16}" rx="4" fill="#ef4444"/>
              <text x="226" y="34" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">Δh₁</text>

              <!-- 右烧瓶 R2=10Ω -->
              <rect x="320" y="95" width="110" height="90" rx="14" fill="#fef2f2" stroke="#dc2626" stroke-width="2.5"/>
              <path d="M 355 165 L 365 130 L 375 165 L 385 130 L 395 165" fill="none" stroke="#dc2626" stroke-width="4"/>
              <text x="375" y="120" text-anchor="middle" font-size="12" font-weight="800" fill="#b91c1c">R₂ = 10 Ω</text>
              <text x="375" y="236" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">Q₂ = ${Math.round(Q2)} J（2倍热量）</text>

              <!-- 右 U 形管液面差 -->
              <rect x="448" y="45" width="16" height="120" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>
              <rect x="450" y="${163 - h2 - 16}" width="12" height="${h2 + 16}" rx="4" fill="#dc2626"/>
              <text x="456" y="34" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">Δh₂ (2倍高)</text>
            </svg>
          </div>

          <div class="control-group" style="margin-top:12px;">
            <div class="control-header"><span>调节电流 I（注意：电流翻倍，热量变 4 倍！）</span><span class="val-badge val-current">${app.fmt(I, 1)} A</span></div>
            <input id="pa-joule-i" type="range" min="0.5" max="2.0" step="0.1" value="${I}">
          </div>
          <div class="control-group">
            <div class="control-header"><span>调节通电时间 t</span><span class="val-badge val-voltage">${t} s</span></div>
            <input id="pa-joule-t" type="range" class="slider-voltage" min="10" max="120" step="10" value="${t}">
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h2 class="card-title">焦耳定律实验三大必考点</h2></div>
          <div class="callout callout-orange">
            <strong>1. 转换法：</strong>电热看不见，通过观察密闭空气受热膨胀导致的<strong>U 形管液面高度差 Δh</strong> 来比较产热多少。
          </div>
          <div class="callout">
            <strong>2. 控制变量法：</strong>左右两瓶<strong>串联</strong>是为了控制<strong>电流 I 和通电时间 t 相同</strong>，从而验证“电流、时间相同时，电阻越大产热越多（Q₂ = 2Q₁）”。
          </div>
          <div class="callout callout-warn">
            <strong>3. 纯电阻 vs 非纯电阻：</strong>电热器（电饭锅、电炉）电能全转内能，Q = W = UIt；而<strong>电动机</strong>大部分电能转机械能，产热只能用 <strong>Q = I²Rt</strong>（且 Q &lt; UIt）！
          </div>
        </div>
      </div>
    `;
  }

  function render() {
    const container = document.getElementById('view-p-appliances');
    if (!container) return;

    let body = '';
    if (state.scene === 'rice') body = renderRice();
    else if (state.scene === 'three') body = renderThreeGear();
    else body = renderJoule();

    container.innerHTML = `
      <div class="sub-tabs" role="tablist">
        <button class="sub-tab ${state.scene === 'rice' ? 'active' : ''}" data-pa-tab="rice">1. 电饭锅双档位（加热/保温）</button>
        <button class="sub-tab ${state.scene === 'three' ? 'active' : ''}" data-pa-tab="three">2. 三档位电热器（串/单/并）</button>
        <button class="sub-tab ${state.scene === 'joule' ? 'active' : ''}" data-pa-tab="joule">3. 焦耳定律 Q=I²Rt 实验</button>
      </div>
      ${body}
    `;

    container.querySelectorAll('[data-pa-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () { state.scene = btn.getAttribute('data-pa-tab'); render(); });
    });
    container.querySelectorAll('[data-pa-rice]').forEach(function (btn) {
      btn.addEventListener('click', function () { state.riceHeat = btn.getAttribute('data-pa-rice') === '1'; render(); });
    });
    container.querySelectorAll('[data-pa-gear]').forEach(function (btn) {
      btn.addEventListener('click', function () { state.gear = btn.getAttribute('data-pa-gear'); render(); });
    });
    const ji = container.querySelector('#pa-joule-i');
    const jt = container.querySelector('#pa-joule-t');
    if (ji) ji.addEventListener('input', function (e) { state.jouleI = parseFloat(e.target.value); render(); });
    if (jt) jt.addEventListener('input', function (e) { state.jouleT = parseInt(e.target.value, 10); render(); });
  }

  app.initPowerAppliances = function () { render(); };
  app.openPowerAppliances = function (scene) { if (scene) state.scene = scene; render(); };
})(window.OhmLab);
