/* ==========================================================================
   模块二：动态电路实验室 — 串联滑片 · 并联滑片 · 开关通断 · 极值安全范围
   ========================================================================== */
window.OhmLab = window.OhmLab || {};

(function (app) {
  const state = {
    scene: 'series', // 'series' | 'parallel' | 'switch' | 'limits'
    // 1. 串联滑片
    sRp: 6,
    sPrev: null,
    sVTarget: 'Rp', // 'R0' | 'Rp' | 'U'
    // 2. 并联滑片
    pRp: 6,
    pPrev: null,
    // 3. 开关通断
    swMode: 'shortR2', // 'shortR2' | 'addBranch'
    swClosed: false,
    // 4. 极值挑战
    limRp: 5.0
  };

  /* -------------------- 场景 1：串联滑动变阻器 -------------------- */
  function renderSeries() {
    const U = 12;
    const R0 = 6;
    const Rp = state.sRp;
    const Rtot = R0 + Rp;
    const I = U / Rtot;
    const U0 = I * R0;
    const Up = I * Rp;
    const prev = state.sPrev;

    const vRead = state.sVTarget === 'R0' ? U0 : (state.sVTarget === 'Rp' ? Up : U);
    const vPrev = prev ? (state.sVTarget === 'R0' ? prev.U0 : (state.sVTarget === 'Rp' ? prev.Up : U)) : null;
    const vLabel = state.sVTarget === 'R0' ? 'V（测 R₀）' : (state.sVTarget === 'Rp' ? 'V（测 Rₚ）' : 'V（测电源）');

    const dur = app.currentToDuration(I);
    // 滑片位置 x: Rp=2..18 -> x=298..410 (左接下端，滑片右移接入变长，阻值变大)
    const sliderRatio = (Rp - 2) / 16;
    const px = 298 + sliderRatio * 112;
    const activeW = px - 285;

    // 电压表连接虚线坐标
    let vWire = '';
    if (state.sVTarget === 'R0') {
      vWire = `<path d="M 120 70 L 120 155 L 220 155 L 220 70" fill="none" stroke="#ea580c" stroke-width="2.5" stroke-dasharray="5 4"/>
               <circle cx="120" cy="70" r="4" fill="#ea580c"/><circle cx="220" cy="70" r="4" fill="#ea580c"/>
               <circle cx="170" cy="155" r="24" fill="#fff7ed" stroke="#ea580c" stroke-width="3"/>
               <text x="170" y="153" text-anchor="middle" font-size="14" font-weight="800" fill="#ea580c">V</text>
               <text x="170" y="168" text-anchor="middle" font-size="10.5" font-weight="800" fill="#c2410c">${app.fmt(U0, 1)}V</text>`;
    } else if (state.sVTarget === 'Rp') {
      vWire = `<path d="M 278 70 L 278 155 L 430 155 L 430 70" fill="none" stroke="#ea580c" stroke-width="2.5" stroke-dasharray="5 4"/>
               <circle cx="278" cy="70" r="4" fill="#ea580c"/><circle cx="430" cy="70" r="4" fill="#ea580c"/>
               <circle cx="354" cy="155" r="24" fill="#fff7ed" stroke="#ea580c" stroke-width="3"/>
               <text x="354" y="153" text-anchor="middle" font-size="14" font-weight="800" fill="#ea580c">V</text>
               <text x="354" y="168" text-anchor="middle" font-size="10.5" font-weight="800" fill="#c2410c">${app.fmt(Up, 1)}V</text>`;
    } else {
      vWire = `<path d="M 65 70 L 65 155 L 105 155" fill="none" stroke="#ea580c" stroke-width="2.5" stroke-dasharray="5 4"/>
               <path d="M 65 245 L 65 180 L 105 180" fill="none" stroke="#ea580c" stroke-width="2.5" stroke-dasharray="5 4"/>
               <circle cx="122" cy="168" r="24" fill="#fff7ed" stroke="#ea580c" stroke-width="3"/>
               <text x="122" y="166" text-anchor="middle" font-size="14" font-weight="800" fill="#ea580c">V</text>
               <text x="122" y="181" text-anchor="middle" font-size="10.5" font-weight="800" fill="#c2410c">12.0V</text>`;
    }

    const u0Pct = (U0 / U) * 100;
    const upPct = (Up / U) * 100;

    return `
      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">串联滑动变阻器动态电路</h2>
            <div class="segmented">
              <button class="seg-btn ${state.sVTarget === 'Rp' ? 'active' : ''}" data-dyn="sv" data-val="Rp">V 测滑变 Rₚ</button>
              <button class="seg-btn ${state.sVTarget === 'R0' ? 'active' : ''}" data-dyn="sv" data-val="R0">V 测定值 R₀</button>
              <button class="seg-btn ${state.sVTarget === 'U' ? 'active' : ''}" data-dyn="sv" data-val="U">V 测电源</button>
            </div>
          </div>

          <div class="svg-stage">
            <svg viewBox="0 0 540 290" aria-label="串联滑动变阻器电路图">
              <!-- 导线 -->
              <path d="M 65 120 L 65 70 L 285 70" fill="none" stroke="#334155" stroke-width="4" stroke-linejoin="round"/>
              <path d="M ${px} 44 L 475 44 L 475 245 L 65 245 L 65 190" fill="none" stroke="#334155" stroke-width="4" stroke-linejoin="round"/>
              <!-- 有效接入路径粒子 -->
              <path d="M 65 120 L 65 70 L ${px} 70 L ${px} 44 L 475 44 L 475 245 L 65 245 L 65 190"
                    class="current-particles" style="--flow-dur: ${dur}"/>

              <!-- 电源 -->
              <rect x="42" y="120" width="46" height="70" rx="8" fill="#fff7ed" stroke="#fed7aa" stroke-width="2"/>
              <line x1="52" y1="145" x2="78" y2="145" stroke="#ea580c" stroke-width="4"/>
              <line x1="58" y1="166" x2="72" y2="166" stroke="#0f172a" stroke-width="6"/>
              <text x="95" y="160" text-anchor="start" font-size="11.5" font-weight="800" fill="#ea580c">12V</text>

              <!-- R0 -->
              <rect x="135" y="54" width="72" height="32" rx="6" fill="#ede9fe" stroke="#7c3aed" stroke-width="3"/>
              <text x="171" y="75" text-anchor="middle" font-size="13" font-weight="800" fill="#5b21b6">R₀=6Ω</text>

              <!-- 滑动变阻器 Rp -->
              <rect x="285" y="54" width="138" height="32" rx="6" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2.5"/>
              <!-- 有效接入段紫色高亮 -->
              <rect x="285" y="54" width="${activeW}" height="32" rx="6" fill="#ddd6fe" stroke="#7c3aed" stroke-width="3"/>
              <!-- 滑片箭头 P -->
              <line x1="${px}" y1="30" x2="${px}" y2="54" stroke="#7c3aed" stroke-width="3.5"/>
              <polygon points="${px - 7},46 ${px + 7},46 ${px},56" fill="#7c3aed"/>
              <text x="${px}" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#7c3aed">滑片 P</text>
              <text x="354" y="104" text-anchor="middle" font-size="12" font-weight="800" fill="#6d28d9">有效阻值 Rₚ = ${Rp}Ω</text>

              <!-- 电流表 A -->
              <circle cx="475" cy="150" r="26" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/>
              <text x="475" y="148" text-anchor="middle" font-size="14" font-weight="800" fill="#2563eb">A</text>
              <text x="475" y="164" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1d4ed8">${app.fmt(I, 2)}A</text>

              <!-- 电压表 -->
              ${vWire}
            </svg>
          </div>

          <div class="control-group" style="margin-top:12px;">
            <div class="control-header">
              <span>拖动滑片 P（向左阻值变小，向右阻值变大）</span>
              <span class="val-badge val-resistance">Rₚ = ${Rp} Ω</span>
            </div>
            <input id="dyn-series-rp" type="range" class="slider-resistance" min="2" max="18" step="1" value="${Rp}">
            <div class="slider-ticks"><span>← 左端 (2Ω)</span><span>中点 (10Ω)</span><span>右端 (18Ω) →</span></div>
          </div>

          <!-- 串联分压柱状条 -->
          <div class="divider-bar-wrap">
            <div style="display:flex; justify-content:space-between; font-size:0.82rem; font-weight:700;">
              <span>串联分压实时分配（总电压恒为 12.0 V）</span>
              <span style="color:var(--text-soft);">U₀ + Uₚ = 12.0 V</span>
            </div>
            <div class="divider-bar-track">
              <div class="divider-seg-a" style="width:${u0Pct.toFixed(1)}%;">U₀ = ${app.fmt(U0, 1)}V</div>
              <div class="divider-seg-b" style="width:${upPct.toFixed(1)}%;">Uₚ = ${app.fmt(Up, 1)}V</div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h2 class="card-title">实时电表读数与变化趋势</h2>
          </div>

          <div class="meter-grid">
            <div class="meter-box resistance">
              <div class="meter-label">总电阻 R总</div>
              <div class="meter-value">${Rtot} Ω</div>
              ${app.trendBadge(Rtot, prev ? prev.Rtot : null)}
            </div>
            <div class="meter-box current">
              <div class="meter-label">电流表 A</div>
              <div class="meter-value">${app.fmt(I, 2)} A</div>
              ${app.trendBadge(I, prev ? prev.I : null)}
            </div>
            <div class="meter-box voltage">
              <div class="meter-label">${vLabel}</div>
              <div class="meter-value">${app.fmt(vRead, 2)} V</div>
              ${app.trendBadge(vRead, vPrev)}
            </div>
          </div>

          <div class="callout">
            <strong>串联“分压口诀”：</strong><br>
            滑片右移 → <strong>Rₚ 变大</strong> → 总电阻变大 → <strong>电流 I 变小</strong> → 定值电阻 U₀ = I·R₀ <strong>变小</strong> → 滑动变阻器分压 Uₚ = U − U₀ <strong>变大</strong>！<br>
            <em>一句话记住：串联电路中，电阻越大的元件，分到的电压越多（“大阻分大压”）。</em>
          </div>

          <div class="callout callout-orange">
            <strong>中考高频金句（ΔU / ΔI 定值规律）：</strong><br>
            无论滑片怎么移动，<strong>|ΔU₀ / ΔI| = |ΔUₚ / ΔI| = R₀ = 6 Ω</strong> 永远保持不变！因为 U₀ 和 Uₚ 的变化量大小完全相等、方向相反。
          </div>
        </div>
      </div>
    `;
  }

  /* -------------------- 场景 2：并联滑动变阻器 -------------------- */
  function renderParallel() {
    const U = 6;
    const R1 = 6;
    const Rp = state.pRp;
    const I1 = U / R1;
    const Ip = U / Rp;
    const Itot = I1 + Ip;
    const prev = state.pPrev;

    const durTot = app.currentToDuration(Itot);
    const dur1 = app.currentToDuration(I1);
    const durP = app.currentToDuration(Ip);
    const px = 220 + ((Rp - 3) / 15) * 100;

    return `
      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">并联滑动变阻器动态电路</h2>
          </div>

          <div class="svg-stage">
            <svg viewBox="0 0 540 290" aria-label="并联滑动变阻器电路图">
              <!-- 干路导线 -->
              <path d="M 65 115 L 65 65 L 145 65 M 145 65 L 145 235 M 395 65 L 395 235 M 395 65 L 475 65 L 475 245 L 65 245 L 65 185"
                    fill="none" stroke="#334155" stroke-width="4" stroke-linejoin="round"/>
              <!-- 上支路 R1 -->
              <path d="M 145 95 L 395 95" fill="none" stroke="#334155" stroke-width="3.5"/>
              <!-- 下支路 Rp -->
              <path d="M 145 195 L 395 195" fill="none" stroke="#334155" stroke-width="3.5"/>

              <!-- 干路粒子 -->
              <path d="M 65 115 L 65 65 L 145 65" class="current-particles" style="--flow-dur:${durTot}"/>
              <path d="M 395 65 L 475 65 L 475 245 L 65 245 L 65 185" class="current-particles" style="--flow-dur:${durTot}"/>
              <!-- 上支路粒子 (恒速) -->
              <path d="M 145 95 L 395 95" class="current-particles" style="--flow-dur:${dur1}"/>
              <!-- 下支路粒子 (变速) -->
              <path d="M 145 195 L 395 195" class="current-particles" style="--flow-dur:${durP}"/>

              <!-- 电源 -->
              <rect x="42" y="115" width="46" height="70" rx="8" fill="#fff7ed" stroke="#fed7aa" stroke-width="2"/>
              <line x1="52" y1="140" x2="78" y2="140" stroke="#ea580c" stroke-width="4"/>
              <line x1="58" y1="162" x2="72" y2="162" stroke="#0f172a" stroke-width="6"/>
              <text x="95" y="155" text-anchor="start" font-size="11.5" font-weight="800" fill="#ea580c">6.0V</text>

              <!-- R1 与 A1 -->
              <rect x="215" y="79" width="76" height="32" rx="6" fill="#ede9fe" stroke="#7c3aed" stroke-width="3"/>
              <text x="253" y="100" text-anchor="middle" font-size="13" font-weight="800" fill="#5b21b6">R₁=6Ω</text>
              <circle cx="345" cy="95" r="20" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>
              <text x="345" y="93" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb">A₁</text>
              <text x="345" y="106" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1d4ed8">${app.fmt(I1, 2)}A</text>

              <!-- Rp 与 Ap -->
              <rect x="205" y="179" width="120" height="32" rx="6" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2.5"/>
              <rect x="205" y="179" width="${px - 205}" height="32" rx="6" fill="#ddd6fe" stroke="#7c3aed" stroke-width="3"/>
              <line x1="${px}" y1="158" x2="${px}" y2="179" stroke="#7c3aed" stroke-width="3"/>
              <polygon points="${px - 6},172 ${px + 6},172 ${px},181" fill="#7c3aed"/>
              <text x="265" y="228" text-anchor="middle" font-size="12" font-weight="800" fill="#6d28d9">Rₚ = ${Rp}Ω</text>

              <!-- 干路电流表 A总 -->
              <circle cx="475" cy="150" r="26" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/>
              <text x="475" y="147" text-anchor="middle" font-size="13" font-weight="800" fill="#2563eb">A总</text>
              <text x="475" y="164" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1d4ed8">${app.fmt(Itot, 2)}A</text>
            </svg>
          </div>

          <div class="control-group" style="margin-top:12px;">
            <div class="control-header">
              <span>调节下支路滑动变阻器 Rₚ</span>
              <span class="val-badge val-resistance">Rₚ = ${Rp} Ω</span>
            </div>
            <input id="dyn-parallel-rp" type="range" class="slider-resistance" min="3" max="18" step="1" value="${Rp}">
            <div class="slider-ticks"><span>3 Ω（支路电流大）</span><span>10 Ω</span><span>18 Ω（支路电流小）</span></div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h2 class="card-title">并联支路“互不影响”验证</h2>
          </div>

          <div class="meter-grid">
            <div class="meter-box voltage">
              <div class="meter-label">各支路电压 U</div>
              <div class="meter-value">6.00 V</div>
              <span class="trend-pill trend-same">— 恒定不变</span>
            </div>
            <div class="meter-box current">
              <div class="meter-label">定值支路 A₁</div>
              <div class="meter-value">${app.fmt(I1, 2)} A</div>
              ${app.trendBadge(I1, prev ? prev.I1 : null)}
            </div>
            <div class="meter-box current">
              <div class="meter-label">滑变支路 Iₚ</div>
              <div class="meter-value">${app.fmt(Ip, 2)} A</div>
              ${app.trendBadge(Ip, prev ? prev.Ip : null)}
            </div>
            <div class="meter-box current">
              <div class="meter-label">干路电流 A总</div>
              <div class="meter-value">${app.fmt(Itot, 2)} A</div>
              ${app.trendBadge(Itot, prev ? prev.Itot : null)}
            </div>
          </div>

          <div class="callout callout-success">
            <strong>核心规律：</strong><br>
            并联电路各支路两端的电压都等于电源电压（6V）。拖动 Rₚ 时，上支路粒子流动速度<strong>纹丝不动</strong>（A₁ 始终为 1.00 A），只有下支路电流 Iₚ 和干路总电流 A总 = I₁ + Iₚ 在变化！
          </div>
        </div>
      </div>
    `;
  }

  /* -------------------- 场景 3：开关通断动态电路 -------------------- */
  function renderSwitch() {
    const U = 12;
    const R1 = 6;
    const R2 = 6;
    const closed = state.swClosed;

    let before, after, curr, svgHtml, explain;

    if (state.swMode === 'shortR2') {
      // 串联 R1, R2，S2 并联在 R2 两端，闭合 S2 后 R2 被短路
      before = { Rtot: 12, I: 1.0, U1: 6.0, U2: 6.0 };
      after = { Rtot: 6, I: 2.0, U1: 12.0, U2: 0.0 };
      curr = closed ? after : before;
      const dur = app.currentToDuration(curr.I);

      svgHtml = `
        <svg viewBox="0 0 540 280" aria-label="开关局部短路动态电路">
          <!-- 主电路 -->
          <path d="M 70 110 L 70 70 L 470 70 L 470 230 L 70 230 L 70 180"
                fill="none" stroke="#334155" stroke-width="4" stroke-linejoin="round"/>
          <!-- S2 并联在 R2 上方 -->
          <path d="M 290 70 L 290 150 L 430 150 L 430 70"
                fill="none" stroke="${closed ? '#2563eb' : '#94a3b8'}" stroke-width="3.5"/>

          <!-- 实际电流粒子路径 -->
          ${closed
            ? `<path d="M 70 110 L 70 70 L 290 70 L 290 150 L 430 150 L 430 70 L 470 70 L 470 230 L 70 230 L 70 180"
                     class="current-particles" style="--flow-dur:${dur}"/>`
            : `<path d="M 70 110 L 70 70 L 470 70 L 470 230 L 70 230 L 70 180"
                     class="current-particles" style="--flow-dur:${dur}"/>`
          }

          <!-- 电源 -->
          <rect x="46" y="110" width="48" height="70" rx="8" fill="#fff7ed" stroke="#fed7aa" stroke-width="2"/>
          <line x1="56" y1="135" x2="84" y2="135" stroke="#ea580c" stroke-width="4"/>
          <line x1="62" y1="157" x2="78" y2="157" stroke="#0f172a" stroke-width="6"/>
          <text x="102" y="150" text-anchor="start" font-size="11.5" font-weight="800" fill="#ea580c">12V</text>

          <!-- R1 -->
          <rect x="135" y="54" width="84" height="32" rx="6" fill="#ede9fe" stroke="#7c3aed" stroke-width="3"/>
          <text x="177" y="75" text-anchor="middle" font-size="13" font-weight="800" fill="#5b21b6">R₁=6Ω</text>
          <text x="177" y="42" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ea580c">U₁=${app.fmt(curr.U1, 1)}V</text>

          <!-- R2 -->
          <rect x="318" y="54" width="84" height="32" rx="6" fill="${closed ? '#f1f5f9' : '#ede9fe'}" stroke="${closed ? '#94a3b8' : '#7c3aed'}" stroke-width="3"/>
          <text x="360" y="75" text-anchor="middle" font-size="13" font-weight="800" fill="${closed ? '#94a3b8' : '#5b21b6'}">R₂=6Ω</text>
          <text x="360" y="42" text-anchor="middle" font-size="11.5" font-weight="800" fill="${closed ? '#dc2626' : '#ea580c'}">
            ${closed ? '已被短路！U₂=0V' : 'U₂=6.0V'}
          </text>

          <!-- 开关 S2 -->
          <rect x="330" y="136" width="60" height="28" fill="#f9fcff"/>
          <circle cx="338" cy="150" r="4.5" fill="#0f172a"/>
          <circle cx="382" cy="150" r="4.5" fill="#0f172a"/>
          ${closed
            ? '<line x1="338" y1="150" x2="382" y2="150" stroke="#059669" stroke-width="4"/>'
            : '<line x1="338" y1="150" x2="376" y2="132" stroke="#dc2626" stroke-width="4"/>'
          }
          <text x="360" y="182" text-anchor="middle" font-size="12" font-weight="800" fill="${closed ? '#059669' : '#dc2626'}">开关 S₂（${closed ? '已闭合' : '已断开'}）</text>

          <!-- 电流表 A -->
          <circle cx="470" cy="150" r="26" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/>
          <text x="470" y="148" text-anchor="middle" font-size="14" font-weight="800" fill="#2563eb">A</text>
          <text x="470" y="164" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1d4ed8">${app.fmt(curr.I, 2)}A</text>
        </svg>
      `;
      explain = closed
        ? '开关 S₂ 闭合后，电流全部走“零电阻”的 S₂ 旁路，<strong>R₂ 被局部短路</strong>！电路变成只有 R₁ 工作，总电阻减半（12Ω→6Ω），电流加倍（1A→2A），R₁ 独享全部 12V 电压！'
        : '开关 S₂ 断开时，R₁ 与 R₂ 正常串联，共同分担 12V 电压，各分 6V，电路电流为 1.00 A。点击下方按钮闭合 S₂ 试试！';
    } else {
      // 并联增支路
      before = { Rtot: 6, I: 2.0, I1: 2.0, I2: 0.0 };
      after = { Rtot: 3, I: 4.0, I1: 2.0, I2: 2.0 };
      curr = closed ? after : before;
      const durTot = app.currentToDuration(curr.I);
      const dur1 = app.currentToDuration(2.0);

      svgHtml = `
        <svg viewBox="0 0 540 280" aria-label="开关并联增支路动态电路">
          <path d="M 70 110 L 70 65 L 470 65 L 470 235 L 70 235 L 70 180"
                fill="none" stroke="#334155" stroke-width="4" stroke-linejoin="round"/>
          <path d="M 155 65 L 155 170 L 395 170 L 395 65"
                fill="none" stroke="${closed ? '#334155' : '#cbd5e1'}" stroke-width="3.5"/>

          <!-- 干路与 R1 粒子 -->
          <path d="M 70 110 L 70 65 L 155 65" class="current-particles" style="--flow-dur:${durTot}"/>
          <path d="M 155 65 L 395 65" class="current-particles" style="--flow-dur:${dur1}"/>
          <path d="M 395 65 L 470 65 L 470 235 L 70 235 L 70 180" class="current-particles" style="--flow-dur:${durTot}"/>
          ${closed ? `<path d="M 155 65 L 155 170 L 395 170 L 395 65" class="current-particles" style="--flow-dur:${dur1}"/>` : ''}

          <!-- 电源 -->
          <rect x="46" y="110" width="48" height="70" rx="8" fill="#fff7ed" stroke="#fed7aa" stroke-width="2"/>
          <line x1="56" y1="135" x2="84" y2="135" stroke="#ea580c" stroke-width="4"/>
          <line x1="62" y1="157" x2="78" y2="157" stroke="#0f172a" stroke-width="6"/>
          <text x="102" y="150" text-anchor="start" font-size="11.5" font-weight="800" fill="#ea580c">12V</text>

          <!-- R1 -->
          <rect x="235" y="49" width="84" height="32" rx="6" fill="#ede9fe" stroke="#7c3aed" stroke-width="3"/>
          <text x="277" y="70" text-anchor="middle" font-size="13" font-weight="800" fill="#5b21b6">R₁=6Ω</text>

          <!-- R2 & S2 -->
          <rect x="200" y="154" width="80" height="32" rx="6" fill="${closed ? '#ede9fe' : '#f1f5f9'}" stroke="${closed ? '#7c3aed' : '#94a3b8'}" stroke-width="3"/>
          <text x="240" y="175" text-anchor="middle" font-size="13" font-weight="800" fill="${closed ? '#5b21b6' : '#94a3b8'}">R₂=6Ω</text>

          <rect x="305" y="156" width="56" height="28" fill="#f9fcff"/>
          <circle cx="312" cy="170" r="4.5" fill="#0f172a"/>
          <circle cx="354" cy="170" r="4.5" fill="#0f172a"/>
          ${closed
            ? '<line x1="312" y1="170" x2="354" y2="170" stroke="#059669" stroke-width="4"/>'
            : '<line x1="312" y1="170" x2="348" y2="152" stroke="#dc2626" stroke-width="4"/>'
          }
          <text x="333" y="202" text-anchor="middle" font-size="12" font-weight="800" fill="${closed ? '#059669' : '#dc2626'}">S₂（${closed ? '已闭合' : '已断开'}）</text>

          <!-- A总 -->
          <circle cx="470" cy="150" r="26" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/>
          <text x="470" y="148" text-anchor="middle" font-size="13" font-weight="800" fill="#2563eb">A总</text>
          <text x="470" y="164" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1d4ed8">${app.fmt(curr.I, 2)}A</text>
        </svg>
      `;
      explain = closed
        ? '闭合 S₂ 后，相当于给电流多开了一条“并联车道”！<strong>并联电阻越并越小</strong>（6Ω→3Ω），干路总电流增大一倍（2A→4A），而 R₁ 支路电流仍保持 2A 不变。'
        : '断开 S₂ 时只有 R₁ 接入电路，电流为 2.00 A。闭合 S₂ 看看干路电流会怎么变！';
    }

    return `
      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">开关通断动态电路</h2>
            <div class="segmented">
              <button class="seg-btn ${state.swMode === 'shortR2' ? 'active' : ''}" data-dyn="swmode" data-val="shortR2">类型A：闭合短路 R₂</button>
              <button class="seg-btn ${state.swMode === 'addBranch' ? 'active' : ''}" data-dyn="swmode" data-val="addBranch">类型B：闭合并联支路</button>
            </div>
          </div>

          <div class="svg-stage">${svgHtml}</div>

          <div style="margin-top:14px; display:flex; gap:10px; align-items:center;">
            <button class="btn ${closed ? 'btn-danger-outline' : 'btn-primary'}" data-dyn="toggle-sw">
              ${closed ? '断开开关 S₂（恢复闭合前）' : '闭合开关 S₂（观察瞬间变化）'}
            </button>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h2 class="card-title">开关闭合前后对比</h2>
          </div>

          <table class="data-table">
            <thead>
              <tr><th>物理量</th><th>S₂ 断开前</th><th>S₂ 闭合后</th><th>变化结论</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>总电阻 R总</td>
                <td>${before.Rtot} Ω</td>
                <td style="font-weight:800; color:var(--color-resistance);">${after.Rtot} Ω</td>
                <td><span class="trend-pill trend-down">↓ 变小</span></td>
              </tr>
              <tr>
                <td>干路电流 A</td>
                <td>${app.fmt(before.I, 2)} A</td>
                <td style="font-weight:800; color:var(--color-current);">${app.fmt(after.I, 2)} A</td>
                <td><span class="trend-pill trend-up">↑ 变大</span></td>
              </tr>
              ${state.swMode === 'shortR2' ? `
                <tr>
                  <td>R₁ 两端电压 U₁</td>
                  <td>6.0 V</td>
                  <td style="font-weight:800; color:var(--color-voltage);">12.0 V</td>
                  <td><span class="trend-pill trend-up">↑ 变大</span></td>
                </tr>
                <tr>
                  <td>R₂ 两端电压 U₂</td>
                  <td>6.0 V</td>
                  <td style="font-weight:800; color:var(--color-danger);">0.0 V</td>
                  <td><span class="trend-pill trend-down">↓ 变为 0</span></td>
                </tr>
              ` : `
                <tr>
                  <td>R₁ 支路电流 I₁</td>
                  <td>2.00 A</td>
                  <td style="font-weight:800; color:var(--color-current);">2.00 A</td>
                  <td><span class="trend-pill trend-same">— 不变</span></td>
                </tr>
                <tr>
                  <td>R₂ 支路电流 I₂</td>
                  <td>0.00 A</td>
                  <td style="font-weight:800; color:var(--color-current);">2.00 A</td>
                  <td><span class="trend-pill trend-up">↑ 出现电流</span></td>
                </tr>
              `}
            </tbody>
          </table>

          <div class="callout ${closed ? 'callout-orange' : ''}" style="margin-top:14px;">
            <strong>原理解析：</strong><br>${explain}
          </div>
        </div>
      </div>
    `;
  }

  /* -------------------- 场景 4：安全范围与极值挑战 -------------------- */
  function renderLimits() {
    // U=4.5V, R0=5Ω, A量程 0~0.6A, V(测Rp)量程 0~3.0V -> 安全范围 2.5Ω <= Rp <= 10.0Ω
    const U = 4.5;
    const R0 = 5.0;
    const Rp = state.limRp;
    const I = U / (R0 + Rp);
    const Up = I * Rp;

    const overA = I > 0.6001;
    const overV = Up > 3.0001;
    const safe = !overA && !overV;

    // 进度条位置 (0.5 .. 16.0)
    const minSlider = 0.5;
    const maxSlider = 16.0;
    const safeLeftPct = ((2.5 - minSlider) / (maxSlider - minSlider)) * 100;
    const safeWidthPct = ((10.0 - 2.5) / (maxSlider - minSlider)) * 100;
    const currPct = ((Rp - minSlider) / (maxSlider - minSlider)) * 100;

    return `
      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">安全范围与极值挑战（中考压轴常客）</h2>
          </div>

          <div class="callout" style="margin-top:0; margin-bottom:14px;">
            <strong>已知条件：</strong>电源电压 <strong>U = 4.5 V</strong>，定值电阻 <strong>R₀ = 5 Ω</strong>。<br>
            保护红线：① 电流表量程 <strong>0 ~ 0.6 A</strong>；② 电压表（测滑变 Rₚ）量程 <strong>0 ~ 3.0 V</strong>。<br>
            <em>拖动滑片，亲自找出不烧坏任何电表的 Rₚ 允许范围！</em>
          </div>

          <div style="display:flex; justify-content:space-around; flex-wrap:wrap; gap:12px; padding:10px 0;">
            ${app.renderGaugeSvg({ value: I, max: 0.6, label: '电流表 A (限0.6A)', unit: 'A', color: '#2563eb' })}
            ${app.renderGaugeSvg({ value: Up, max: 3.0, label: '电压表 Vₚ (限3.0V)', unit: 'V', color: '#ea580c' })}
          </div>

          <div class="control-group" style="margin-top:10px;">
            <div class="control-header">
              <span>调节滑动变阻器 Rₚ</span>
              <span class="val-badge ${safe ? 'val-resistance' : ''}" style="${safe ? '' : 'background:#fee2e2;color:#dc2626;'}">
                Rₚ = ${app.fmt(Rp, 1)} Ω ${safe ? '（安全）' : '（超量程警报！）'}
              </span>
            </div>
            <input id="dyn-lim-rp" type="range" class="slider-resistance" min="0.5" max="16" step="0.5" value="${Rp}">
            <!-- 安全区间可视化带 -->
            <div style="position:relative; height:14px; background:#fee2e2; border-radius:999px; margin-top:8px; overflow:hidden; border:1px solid #fecaca;">
              <div style="position:absolute; left:${safeLeftPct.toFixed(1)}%; width:${safeWidthPct.toFixed(1)}%; top:0; bottom:0; background:#10b981; opacity:0.65;"></div>
              <div style="position:absolute; left:calc(${currPct.toFixed(1)}% - 4px); top:1px; width:8px; height:10px; border-radius:4px; background:#0f172a;"></div>
            </div>
            <div class="slider-ticks">
              <span style="color:#dc2626;">0.5Ω（A超限）</span>
              <span style="color:#059669; font-weight:700;">绿色安全区：2.5Ω ~ 10.0Ω</span>
              <span style="color:#dc2626;">16Ω（V超限）</span>
            </div>
          </div>

          ${overA ? `
            <div class="callout callout-warn">
              <strong>警报！电流表超量程！</strong> 当前电流 I = ${app.fmt(I, 2)} A > 0.60 A，Rₚ 太小导致电流过大！
            </div>
          ` : overV ? `
            <div class="callout callout-warn">
              <strong>警报！电压表超量程！</strong> 当前滑变分压 Uₚ = ${app.fmt(Up, 2)} V > 3.00 V，Rₚ 太大导致分压过高！
            </div>
          ` : `
            <div class="callout callout-success">
              <strong>安全运行中！</strong> 电流 I = ${app.fmt(I, 2)} A ≤ 0.6 A，且 Uₚ = ${app.fmt(Up, 2)} V ≤ 3.0 V，两只电表都安全！
            </div>
          `}
        </div>

        <div class="card">
          <div class="card-header">
            <h2 class="card-title">极值题“两步法”解题思路</h2>
          </div>

          <div class="callout" style="margin-top:0;">
            <strong>第一步：求 Rₚ 最小值（受“最大电流”限制）</strong><br>
            电流表最大允许 I<sub>max</sub> = 0.6 A，<br>
            此时总电阻最小：R<sub>总min</sub> = U / I<sub>max</sub> = 4.5 / 0.6 = <strong>7.5 Ω</strong>，<br>
            所以 <strong>R<sub>p min</sub> = 7.5 Ω − 5 Ω = 2.5 Ω</strong>。
          </div>

          <div class="callout callout-orange">
            <strong>第二步：求 Rₚ 最大值（受“电压表满偏”限制）</strong><br>
            电压表测 Rₚ，最大允许 U<sub>p max</sub> = 3.0 V，<br>
            此时 R₀ 分压 U₀ = 4.5 V − 3.0 V = 1.5 V，电流 I<sub>min</sub> = 1.5 / 5 = <strong>0.3 A</strong>，<br>
            所以 <strong>R<sub>p max</sub> = 3.0 V / 0.3 A = 10.0 Ω</strong>。
          </div>

          <div class="callout callout-success">
            <strong>最终答案：</strong>滑动变阻器允许接入的阻值范围是 <strong>2.5 Ω ~ 10.0 Ω</strong>。
          </div>
        </div>
      </div>
    `;
  }

  function render() {
    const container = document.getElementById('view-dynamic');
    if (!container) return;

    let bodyHtml = '';
    if (state.scene === 'series') bodyHtml = renderSeries();
    else if (state.scene === 'parallel') bodyHtml = renderParallel();
    else if (state.scene === 'switch') bodyHtml = renderSwitch();
    else bodyHtml = renderLimits();

    container.innerHTML = `
      <div class="sub-tabs" role="tablist">
        <button class="sub-tab ${state.scene === 'series' ? 'active' : ''}" data-dyn-tab="series">1. 串联滑动变阻器</button>
        <button class="sub-tab ${state.scene === 'parallel' ? 'active' : ''}" data-dyn-tab="parallel">2. 并联滑动变阻器</button>
        <button class="sub-tab ${state.scene === 'switch' ? 'active' : ''}" data-dyn-tab="switch">3. 开关通断变化</button>
        <button class="sub-tab ${state.scene === 'limits' ? 'active' : ''}" data-dyn-tab="limits">4. 安全范围与极值挑战</button>
      </div>
      ${bodyHtml}
    `;

    bindEvents(container);
  }

  function bindEvents(container) {
    container.querySelectorAll('[data-dyn-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.scene = btn.getAttribute('data-dyn-tab');
        render();
      });
    });

    const sSlider = container.querySelector('#dyn-series-rp');
    if (sSlider) {
      sSlider.addEventListener('input', function (e) {
        const oldRp = state.sRp;
        const oldRtot = 6 + oldRp;
        const oldI = 12 / oldRtot;
        state.sPrev = { Rtot: oldRtot, I: oldI, U0: oldI * 6, Up: oldI * oldRp };
        state.sRp = parseFloat(e.target.value);
        render();
      });
    }

    const pSlider = container.querySelector('#dyn-parallel-rp');
    if (pSlider) {
      pSlider.addEventListener('input', function (e) {
        const oldRp = state.pRp;
        const oldIp = 6 / oldRp;
        state.pPrev = { I1: 1, Ip: oldIp, Itot: 1 + oldIp };
        state.pRp = parseFloat(e.target.value);
        render();
      });
    }

    const limSlider = container.querySelector('#dyn-lim-rp');
    if (limSlider) {
      limSlider.addEventListener('input', function (e) {
        state.limRp = parseFloat(e.target.value);
        render();
      });
    }

    container.querySelectorAll('[data-dyn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const act = btn.getAttribute('data-dyn');
        if (act === 'sv') {
          state.sVTarget = btn.getAttribute('data-val');
          render();
        } else if (act === 'swmode') {
          state.swMode = btn.getAttribute('data-val');
          state.swClosed = false;
          render();
        } else if (act === 'toggle-sw') {
          state.swClosed = !state.swClosed;
          render();
        }
      });
    });
  }

  app.initDynamic = function () {
    render();
  };

  app.openDynamic = function (scene) {
    if (scene) state.scene = scene;
    render();
  };
})(window.OhmLab);
