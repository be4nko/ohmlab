/* ==========================================================================
   模块四：电路故障可视化排查 — 串联断路/短路现象对比 + 故障侦探挑战
   ========================================================================== */
window.OhmLab = window.OhmLab || {};

(function (app) {
  const FAULTS = {
    normal: {
      id: 'normal',
      name: '电路正常',
      l1: 'normal', // 'off' | 'normal' | 'bright'
      l2: 'normal',
      I: 0.50,
      V: 3.0,
      explain: '电路完好，L₁ 和 L₂ 正常串联分压，两灯均正常发光，电流表 A = 0.50 A，电压表（测 L₁）V = 3.0 V。'
    },
    L1_open: {
      id: 'L1_open',
      name: 'L₁ 断路',
      l1: 'off',
      l2: 'off',
      I: 0.00,
      V: 6.0,
      explain: 'L₁ 灯丝烧断形成断路！主回路无电流（两灯都不亮，A = 0），但电压表通过 L₂ 仍与电源正负极连通，相当于直接测电源电压，所以 V ≈ 6.0 V（有示数且接近电源电压）！'
    },
    L2_open: {
      id: 'L2_open',
      name: 'L₂ 断路',
      l1: 'off',
      l2: 'off',
      I: 0.00,
      V: 0.0,
      explain: 'L₂ 发生断路！整条回路断开，电流表 A = 0；且电压表右侧通往电源的通路在 L₂ 处被截断，所以电压表 V = 0 V！'
    },
    L1_short: {
      id: 'L1_short',
      name: 'L₁ 短路',
      l1: 'off',
      l2: 'bright',
      I: 1.00,
      V: 0.0,
      explain: 'L₁ 被导线局部短路！电流全部从旁路绕过 L₁，L₁ 不亮且电压表被短接（V = 0 V）；电路总电阻减半，电流加倍（A = 1.00 A），L₂ 独享 6V 电压而变得更亮！'
    },
    L2_short: {
      id: 'L2_short',
      name: 'L₂ 短路',
      l1: 'bright',
      l2: 'off',
      I: 1.00,
      V: 6.0,
      explain: 'L₂ 被导线局部短路！L₂ 熄灭，电路只剩 L₁ 接入，电流加倍（A = 1.00 A），L₁ 独享全部 6V 电源电压（V = 6.0 V），L₁ 变得更亮！'
    }
  };

  const state = {
    mode: 'explore',      // 'explore' | 'detective'
    fault: 'normal',      // 探索模式当前故障
    mysteryFault: 'L1_open',
    detectiveGuess: null,
    streak: 0
  };

  function bulbColor(status) {
    if (status === 'bright') return { fill: '#fde047', stroke: '#ca8a04', glow: 0.85, text: '更亮!' };
    if (status === 'normal') return { fill: '#fef08a', stroke: '#eab308', glow: 0.45, text: '正常亮' };
    return { fill: '#e2e8f0', stroke: '#94a3b8', glow: 0, text: '不亮' };
  }

  function renderFaultSvg(f, hideClue) {
    const b1 = bulbColor(f.l1);
    const b2 = bulbColor(f.l2);
    const dur = app.currentToDuration(f.I);
    const paused = f.I <= 0.005;

    // 决定电流粒子的路径
    let flowPath = 'M 65 115 L 65 70 L 475 70 L 475 240 L 65 240 L 65 185';
    if (!hideClue && f.id === 'L1_short') {
      flowPath = 'M 65 115 L 65 70 L 145 70 L 145 34 L 245 34 L 245 70 L 475 70 L 475 240 L 65 240 L 65 185';
    } else if (!hideClue && f.id === 'L2_short') {
      flowPath = 'M 65 115 L 65 70 L 315 70 L 315 34 L 415 34 L 415 70 L 475 70 L 475 240 L 65 240 L 65 185';
    }

    return `
      <svg viewBox="0 0 540 285" aria-label="串联电路故障实验图">
        <!-- 主回路导线 -->
        <path d="M 65 115 L 65 70 L 475 70 L 475 240 L 65 240 L 65 185"
              fill="none" stroke="#334155" stroke-width="4" stroke-linejoin="round"/>

        <!-- 电压表并联在 L1 两端 -->
        <path d="M 145 70 L 145 162 L 245 162 L 245 70"
              fill="none" stroke="#ea580c" stroke-width="2.5" stroke-dasharray="5 4"/>
        <circle cx="145" cy="70" r="4" fill="#ea580c"/>
        <circle cx="245" cy="70" r="4" fill="#ea580c"/>

        <!-- 短路旁路可视化（仅非隐藏模式） -->
        ${!hideClue && f.id === 'L1_short' ? `
          <path d="M 145 70 L 145 34 L 245 34 L 245 70" fill="none" stroke="#7c3aed" stroke-width="4"/>
          <text x="195" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#7c3aed">L₁ 被导线短路！</text>
        ` : ''}
        ${!hideClue && f.id === 'L2_short' ? `
          <path d="M 315 70 L 315 34 L 415 34 L 415 70" fill="none" stroke="#7c3aed" stroke-width="4"/>
          <text x="365" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#7c3aed">L₂ 被导线短路！</text>
        ` : ''}

        <!-- 电流粒子 -->
        <path d="${flowPath}" class="current-particles ${paused ? 'paused' : ''}" style="--flow-dur:${dur || '2s'}"/>

        <!-- 电源 6V -->
        <rect x="42" y="115" width="46" height="70" rx="8" fill="#fff7ed" stroke="#fed7aa" stroke-width="2"/>
        <line x1="52" y1="140" x2="78" y2="140" stroke="#ea580c" stroke-width="4"/>
        <line x1="58" y1="162" x2="72" y2="162" stroke="#0f172a" stroke-width="6"/>
        <text x="95" y="155" text-anchor="start" font-size="11.5" font-weight="800" fill="#ea580c">6.0V</text>

        <!-- 灯泡 L1 -->
        ${b1.glow > 0 ? `<circle cx="195" cy="70" r="${f.l1 === 'bright' ? 36 : 28}" fill="#fde047" opacity="${b1.glow * 0.45}"/>` : ''}
        <circle cx="195" cy="70" r="22" fill="${b1.fill}" stroke="${b1.stroke}" stroke-width="3"/>
        <line x1="181" y1="56" x2="209" y2="84" stroke="${b1.stroke}" stroke-width="2.5"/>
        <line x1="209" y1="56" x2="181" y2="84" stroke="${b1.stroke}" stroke-width="2.5"/>
        <text x="195" y="110" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">L₁ (${b1.text})</text>

        <!-- 灯泡 L2 -->
        ${b2.glow > 0 ? `<circle cx="365" cy="70" r="${f.l2 === 'bright' ? 36 : 28}" fill="#fde047" opacity="${b2.glow * 0.45}"/>` : ''}
        <circle cx="365" cy="70" r="22" fill="${b2.fill}" stroke="${b2.stroke}" stroke-width="3"/>
        <line x1="351" y1="56" x2="379" y2="84" stroke="${b2.stroke}" stroke-width="2.5"/>
        <line x1="379" y1="56" x2="351" y2="84" stroke="${b2.stroke}" stroke-width="2.5"/>
        <text x="365" y="110" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">L₂ (${b2.text})</text>

        <!-- 断路裂口可视化（仅非隐藏模式） -->
        ${!hideClue && f.id === 'L1_open' ? `
          <rect x="184" y="59" width="22" height="22" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>
          <text x="195" y="75" text-anchor="middle" font-size="14" font-weight="900" fill="#dc2626">✕</text>
          <text x="195" y="34" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">L₁ 处断路！</text>
        ` : ''}
        ${!hideClue && f.id === 'L2_open' ? `
          <rect x="354" y="59" width="22" height="22" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>
          <text x="365" y="75" text-anchor="middle" font-size="14" font-weight="900" fill="#dc2626">✕</text>
          <text x="365" y="34" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">L₂ 处断路！</text>
        ` : ''}

        <!-- 电压表 V -->
        <circle cx="195" cy="162" r="26" fill="#fff7ed" stroke="#ea580c" stroke-width="3"/>
        <text x="195" y="160" text-anchor="middle" font-size="14" font-weight="800" fill="#ea580c">V</text>
        <text x="195" y="176" text-anchor="middle" font-size="11" font-weight="800" fill="#c2410c">${app.fmt(f.V, 1)}V</text>

        <!-- 电流表 A -->
        <circle cx="475" cy="155" r="26" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/>
        <text x="475" y="153" text-anchor="middle" font-size="14" font-weight="800" fill="#2563eb">A</text>
        <text x="475" y="169" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">${app.fmt(f.I, 2)}A</text>

        ${hideClue ? `
          <rect x="160" y="218" width="220" height="26" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
          <text x="270" y="235" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">侦探模式：故障点已隐藏，请看现象推理！</text>
        ` : ''}
      </svg>
    `;
  }

  function nextMystery() {
    const pool = ['L1_open', 'L2_open', 'L1_short', 'L2_short'];
    const filtered = pool.filter(function (k) { return k !== state.mysteryFault; });
    state.mysteryFault = filtered[Math.floor(Math.random() * filtered.length)];
    state.detectiveGuess = null;
  }

  function render() {
    const container = document.getElementById('view-fault');
    if (!container) return;

    const isDetective = state.mode === 'detective';
    const currentFault = isDetective ? FAULTS[state.mysteryFault] : FAULTS[state.fault];
    const hideClue = isDetective && !state.detectiveGuess;

    container.innerHTML = `
      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">串联电路故障实验室（V 测 L₁）</h2>
            <div class="segmented">
              <button class="seg-btn ${!isDetective ? 'active' : ''}" data-fault-mode="explore">自由注入故障</button>
              <button class="seg-btn ${isDetective ? 'active' : ''}" data-fault-mode="detective">故障侦探挑战</button>
            </div>
          </div>

          <div class="svg-stage">
            ${renderFaultSvg(currentFault, hideClue)}
          </div>

          <div class="meter-grid">
            <div class="meter-box current">
              <div class="meter-label">电流表 A</div>
              <div class="meter-value">${app.fmt(currentFault.I, 2)} A</div>
            </div>
            <div class="meter-box voltage">
              <div class="meter-label">电压表 V（测 L₁）</div>
              <div class="meter-value">${app.fmt(currentFault.V, 1)} V</div>
            </div>
            <div class="meter-box">
              <div class="meter-label">灯泡发光状态</div>
              <div class="meter-value" style="font-size:0.95rem;">
                L₁:${bulbColor(currentFault.l1).text} · L₂:${bulbColor(currentFault.l2).text}
              </div>
            </div>
          </div>

          ${!isDetective ? `
            <div style="margin-top:14px;">
              <div style="font-size:0.86rem; font-weight:800; margin-bottom:8px;">点击注入一种电路故障，立刻观察现象：</div>
              <div class="fault-btn-grid">
                ${Object.keys(FAULTS).map(function (k) {
                  const item = FAULTS[k];
                  const cls = state.fault === k ? (k === 'normal' ? 'active-ok' : 'active') : '';
                  return `<button class="fault-btn ${cls}" data-inject="${k}">${item.name}</button>`;
                }).join('')}
              </div>
            </div>
            <div class="callout ${state.fault === 'normal' ? 'callout-success' : 'callout-warn'}">
              <strong>现象解析（${currentFault.name}）：</strong><br>${currentFault.explain}
            </div>
          ` : `
            <div style="margin-top:14px;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                <span style="font-size:0.9rem; font-weight:800;">根据上方灯泡亮暗和电表示数，你判断故障是：</span>
                <span class="val-badge val-current">连对：${state.streak} 题</span>
              </div>
              <div class="fault-btn-grid">
                ${['L1_open', 'L2_open', 'L1_short', 'L2_short'].map(function (k) {
                  const item = FAULTS[k];
                  let cls = '';
                  if (state.detectiveGuess) {
                    if (k === state.mysteryFault) cls = 'active-ok';
                    else if (k === state.detectiveGuess) cls = 'active';
                  }
                  return `<button class="fault-btn ${cls}" data-guess="${k}" ${state.detectiveGuess ? 'disabled' : ''}>${item.name}</button>`;
                }).join('')}
              </div>
              ${state.detectiveGuess ? `
                <div class="callout ${state.detectiveGuess === state.mysteryFault ? 'callout-success' : 'callout-warn'}">
                  <strong>${state.detectiveGuess === state.mysteryFault ? '判断正确！你是电路小侦探！' : '判断有误，正确答案是：' + currentFault.name}</strong><br>
                  ${currentFault.explain}
                </div>
                <button class="btn btn-primary" data-fault-next style="margin-top:10px;">下一道随机故障 →</button>
              ` : ''}
            </div>
          `}
        </div>

        <div class="card">
          <div class="card-header">
            <h2 class="card-title">中考电路故障“秒杀对照表”</h2>
          </div>

          <table class="data-table">
            <thead>
              <tr><th>故障类型</th><th>电流表 A</th><th>电压表 V(测L₁)</th><th>灯泡现象</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>L₁ 断路</strong></td>
                <td>0</td>
                <td style="color:#ea580c; font-weight:800;">≈ 电源电压</td>
                <td>两灯均不亮</td>
              </tr>
              <tr>
                <td><strong>L₂ 断路</strong></td>
                <td>0</td>
                <td>0</td>
                <td>两灯均不亮</td>
              </tr>
              <tr>
                <td><strong>L₁ 短路</strong></td>
                <td style="color:#2563eb; font-weight:800;">变大</td>
                <td>0</td>
                <td>L₁不亮，L₂更亮</td>
              </tr>
              <tr>
                <td><strong>L₂ 短路</strong></td>
                <td style="color:#2563eb; font-weight:800;">变大</td>
                <td style="color:#ea580c; font-weight:800;">= 电源电压</td>
                <td>L₂不亮，L₁更亮</td>
              </tr>
            </tbody>
          </table>

          <div class="callout" style="margin-top:14px;">
            <strong>两步秒杀口诀：</strong><br>
            1. <strong>先看电流表 A（或两灯）</strong>：<br>
            &nbsp;&nbsp;• 若 A = 0 且两灯都不亮 → 必是<strong>断路</strong>；<br>
            &nbsp;&nbsp;• 若 A 变大且有一灯变亮 → 必是<strong>局部短路</strong>。<br>
            2. <strong>再看电压表 V（测 L₁）</strong>：<br>
            &nbsp;&nbsp;• 断路时：<strong>谁断谁有示数</strong>（V 有示数说明被测的 L₁ 断路，V=0 说明外部 L₂ 断路）；<br>
            &nbsp;&nbsp;• 短路时：<strong>谁短谁没示数</strong>（V=0 说明被测的 L₁ 短路，V 变大说明外部 L₂ 短路）。
          </div>
        </div>
      </div>
    `;

    bindEvents(container);
  }

  function bindEvents(container) {
    container.querySelectorAll('[data-fault-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.mode = btn.getAttribute('data-fault-mode');
        if (state.mode === 'detective' && state.detectiveGuess) {
          nextMystery();
        }
        render();
      });
    });

    container.querySelectorAll('[data-inject]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.fault = btn.getAttribute('data-inject');
        render();
      });
    });

    container.querySelectorAll('[data-guess]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const g = btn.getAttribute('data-guess');
        state.detectiveGuess = g;
        if (g === state.mysteryFault) state.streak += 1;
        else state.streak = 0;
        render();
      });
    });

    const nextBtn = container.querySelector('[data-fault-next]');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        nextMystery();
        render();
      });
    }
  }

  app.initFault = function () {
    render();
  };

  app.openFault = function (mode) {
    if (mode) state.mode = mode;
    render();
  };
})(window.OhmLab);
