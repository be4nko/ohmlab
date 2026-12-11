/* ==========================================================================
   周末急救打卡路线弹窗（双专题切换：欧姆定律 12 项 + 电功电功率 10 项）+ 重置星数确认弹窗
   ========================================================================== */
window.OhmLab = window.OhmLab || {};

(function (app) {
  let activeTab = 'ohm'; // 'ohm' | 'power'

  const PLANS = {
    ohm: {
      subtitle: '万能 4 步法：去表看串并 → 看电阻 → 推电流 → 定电压（点击右侧蓝色按钮直达页面/题号）',
      total: 12,
      sessions: [
        {
          title: '周六上午（40 分钟）', tag: '拆死结 · 建直觉', color: '#2563eb',
          items: [
            { id: 'wk_1', text: '玩「水流类比」+ 切标准电路看电压表不走电流、R 不变', jumps: [{ label: '原理启蒙台 →', mod: 'basics', arg: 'water' }] },
            { id: 'wk_2', text: '做完第 1 关（3 题），先拿满 3 颗星找回信心', jumps: [{ label: '第1关 →', mod: 'quiz', arg: { mode: 'levels', level: 1, qIndex: 0 } }] },
            { id: 'wk_3', text: '串联分压条 + 并联互不影响，背熟 4 步解题法', jumps: [{ label: '串联滑变', mod: 'dynamic', arg: 'series' }, { label: '并联滑变', mod: 'dynamic', arg: 'parallel' }] }
          ]
        },
        {
          title: '周六下午（40 分钟）', tag: '动态题 & 生活题', color: '#ea580c',
          items: [
            { id: 'wk_4', text: '口头按 4 步法做第 2 关（3 题），答错看动态演示', jumps: [{ label: '第2关 →', mod: 'quiz', arg: { mode: 'levels', level: 2, qIndex: 0 } }] },
            { id: 'wk_5', text: '玩汽车油量表（点去 R₀ 看短路）与电子体重秤', jumps: [{ label: '油量表', mod: 'life', arg: 'fuel' }, { label: '电子秤', mod: 'life', arg: 'scale' }] },
            { id: 'wk_6', text: '第 6 关精选 3 道高频易错题（假变化 + 传感器）', jumps: [{ label: '#4', mod: 'quiz', arg: { mode: 'levels', level: 6, qIndex: 3 } }, { label: '#7', mod: 'quiz', arg: { mode: 'levels', level: 6, qIndex: 6 } }, { label: '#9', mod: 'quiz', arg: { mode: 'levels', level: 6, qIndex: 8 } }] }
          ]
        },
        {
          title: '周日上午（40 分钟）', tag: '故障口诀 & 极值范围', color: '#7c3aed',
          items: [
            { id: 'wk_7', text: '注入 4 种故障，记死“断路谁断谁有、短路谁短谁无”', jumps: [{ label: '故障排查 →', mod: 'fault', arg: 'explore' }] },
            { id: 'wk_8', text: '趁热打铁做第 4 关（3 题），实战检验口诀', jumps: [{ label: '第4关 →', mod: 'quiz', arg: { mode: 'levels', level: 4, qIndex: 0 } }] },
            { id: 'wk_9', text: '极值实验：亲手把滑片拖到左右报警，看懂安全区', jumps: [{ label: '极值实验 →', mod: 'dynamic', arg: 'limits' }] },
            { id: 'wk_10', text: '第 6 关精选 3 道极值题（对照红绿红安全区间条）', jumps: [{ label: '#20', mod: 'quiz', arg: { mode: 'levels', level: 6, qIndex: 19 } }, { label: '#21', mod: 'quiz', arg: { mode: 'levels', level: 6, qIndex: 20 } }, { label: '#22', mod: 'quiz', arg: { mode: 'levels', level: 6, qIndex: 21 } }] }
          ]
        },
        {
          title: '周日下午（30 分钟）', tag: '图像补漏 & 复述验收', color: '#059669',
          items: [
            { id: 'wk_11', text: '图像铁律：直线同 U 比 I，弯曲曲线直接查点', jumps: [{ label: '第5关#1', mod: 'quiz', arg: { mode: 'levels', level: 5, qIndex: 0 } }, { label: '第6关#13', mod: 'quiz', arg: { mode: 'levels', level: 6, qIndex: 12 } }] },
            { id: 'wk_12', text: '打开错题本：关掉文字，只看图当“小老师”讲给家长听', jumps: [{ label: '错题本 →', mod: 'quiz', arg: { mode: 'wrongbook' } }] }
          ]
        }
      ]
    },
    power: {
      subtitle: '电功率急救口诀：先由铭牌算电阻 → 串联看 I²R、并联看 U²/R → 多档位电阻小功率大',
      total: 10,
      sessions: [
        {
          title: '周六上午（35 分钟）', tag: '电能表 & 铭牌亮暗', color: '#059669',
          items: [
            { id: 'pwk_1', text: '切换 5 种家电看电能表转速，记熟 1度 = 3.6×10⁶ J', jumps: [{ label: '电能表台 →', mod: 'p-basics', arg: 1500 }] },
            { id: 'pwk_2', text: '通关电功率第 1 关（3 题），拿下电能表测功率', jumps: [{ label: '第1关 →', mod: 'p-quiz', arg: { mode: 'levels', level: 1, qIndex: 0 } }] },
            { id: 'pwk_3', text: '一键切串联/并联看 6V 3W 与 6V 6W 谁更亮，打破迷思', jumps: [{ label: '灯泡亮暗 →', mod: 'p-bulbs', arg: 'series' }] }
          ]
        },
        {
          title: '周六下午（35 分钟）', tag: '多档位家电 & 焦耳定律', color: '#ea580c',
          items: [
            { id: 'pwk_4', text: '通关电功率第 2 关（3 题），练熟电压减半功率变 1/4', jumps: [{ label: '第2关 →', mod: 'p-quiz', arg: { mode: 'levels', level: 2, qIndex: 0 } }] },
            { id: 'pwk_5', text: '体验电饭锅加热/保温与三档位 1:2:4 黄金比例', jumps: [{ label: '电饭锅', mod: 'p-appliances', arg: 'rice' }, { label: '三档位', mod: 'p-appliances', arg: 'three' }] },
            { id: 'pwk_6', text: '拖动焦耳定律电流滑块，看电流翻倍热量变 4 倍', jumps: [{ label: '焦耳实验 →', mod: 'p-appliances', arg: 'joule' }] }
          ]
        },
        {
          title: '周日上午（40 分钟）', tag: '伏安法测功率 & 极值曲线', color: '#7c3aed',
          items: [
            { id: 'pwk_7', text: '通关电功率第 3 关（3 题），巩固档位判别与焦耳定律', jumps: [{ label: '第3关 →', mod: 'p-quiz', arg: { mode: 'levels', level: 3, qIndex: 0 } }] },
            { id: 'pwk_8', text: '亲手测 2.5V 灯泡功率，记住“绝不能求平均功率”', jumps: [{ label: '测功率 →', mod: 'p-measure', arg: 'measure' }] },
            { id: 'pwk_9', text: '拖动滑变看红点爬上 Rp=R₀ 最高峰，通关第 4、5 关', jumps: [{ label: '极值曲线', mod: 'p-measure', arg: 'maxcurve' }, { label: '第5关', mod: 'p-quiz', arg: { mode: 'levels', level: 5, qIndex: 0 } }] }
          ]
        },
        {
          title: '周日下午（20 分钟）', tag: '错题清零复述', color: '#2563eb',
          items: [
            { id: 'pwk_10', text: '打开电功率错题本，看图复述通关 15 颗星！', jumps: [{ label: '错题本 →', mod: 'p-quiz', arg: { mode: 'wrongbook' } }] }
          ]
        }
      ]
    }
  };

  function jumpTo(target) {
    closeModals();
    if (app.switchModule) app.switchModule(target.mod);
    if (target.mod === 'basics' && app.openBasics) app.openBasics(target.arg);
    else if (target.mod === 'dynamic' && app.openDynamic) app.openDynamic(target.arg);
    else if (target.mod === 'life' && app.openLife) app.openLife(target.arg);
    else if (target.mod === 'fault' && app.openFault) app.openFault(target.arg);
    else if (target.mod === 'quiz' && app.openQuiz) app.openQuiz(target.arg);
    else if (target.mod === 'p-basics' && app.openPowerBasics) app.openPowerBasics(target.arg);
    else if (target.mod === 'p-bulbs' && app.openPowerBulbs) app.openPowerBulbs(target.arg);
    else if (target.mod === 'p-appliances' && app.openPowerAppliances) app.openPowerAppliances(target.arg);
    else if (target.mod === 'p-measure' && app.openPowerMeasure) app.openPowerMeasure(target.arg);
    else if (target.mod === 'p-quiz' && app.openPowerQuiz) app.openPowerQuiz(target.arg);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeModals() {
    const wk = document.getElementById('weekend-modal');
    const rs = document.getElementById('reset-modal');
    if (wk) wk.classList.remove('open');
    if (rs) rs.classList.remove('open');
  }

  function countDone(prefix) {
    return app.progress.weekendDone.filter(function (id) { return id.indexOf(prefix) === 0; }).length;
  }

  function renderWeekendModal() {
    const modal = document.getElementById('weekend-modal');
    if (!modal) return;

    const plan = PLANS[activeTab];
    const ohmDone = countDone('wk_');
    const powerDone = countDone('pwk_');
    const currDone = activeTab === 'ohm' ? ohmDone : powerDone;
    const pct = Math.round((currDone / plan.total) * 100);

    modal.innerHTML = `
      <div class="modal-backdrop" data-modal-close></div>
      <div class="modal-panel modal-panel-wide" role="dialog" aria-modal="true" aria-label="周末急救打卡路线">
        <div class="modal-header">
          <div>
            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
              <h2 style="margin:0; font-size:1.1rem; font-weight:800; color:var(--text-main);">周末急救打卡路线</h2>
              <div class="segmented">
                <button class="seg-btn ${activeTab === 'ohm' ? 'active' : ''}" data-wk-tab="ohm">欧姆定律 (${ohmDone}/12)</button>
                <button class="seg-btn ${activeTab === 'power' ? 'active' : ''}" data-wk-tab="power">电功与电功率 (${powerDone}/10)</button>
              </div>
            </div>
            <p style="margin:5px 0 0; font-size:0.8rem; color:var(--text-soft);">${plan.subtitle}</p>
          </div>
          <button class="modal-close-btn" data-modal-close aria-label="关闭">✕</button>
        </div>

        <div class="wk-progress-row">
          <div style="flex:1;">
            <div style="display:flex; justify-content:space-between; font-size:0.82rem; font-weight:700; margin-bottom:4px;">
              <span>本专题打卡进度：<strong>${currDone} / ${plan.total}</strong> 项</span>
              <span style="color:var(--color-current);">${pct}%</span>
            </div>
            <div class="wk-progress-track">
              <div class="wk-progress-fill" style="width:${pct}%;"></div>
            </div>
          </div>
          <button class="btn btn-sm" id="wk-reset-check">清空全部打卡</button>
        </div>

        <div class="wk-grid">
          ${plan.sessions.map(function (s, sIdx) {
            return `
              <div class="wk-card">
                <div class="wk-card-head">
                  <span class="wk-card-title">${s.title}</span>
                  <span class="wk-card-tag" style="background:${s.color}18; color:${s.color};">${s.tag}</span>
                </div>
                <div class="wk-list">
                  ${s.items.map(function (item, iIdx) {
                    const checked = app.progress.weekendDone.includes(item.id);
                    return `
                      <div class="wk-item ${checked ? 'done' : ''}">
                        <button class="wk-check ${checked ? 'checked' : ''}" data-wk-toggle="${item.id}" aria-label="打卡">${checked ? '✓' : ''}</button>
                        <span class="wk-text">${item.text}</span>
                        <div class="wk-jumps">
                          ${item.jumps.map(function (j, jIdx) {
                            return `<button class="wk-jump-btn" data-wk-jump="${sIdx}-${iIdx}-${jIdx}">${j.label}</button>`;
                          }).join('')}
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    modal.querySelectorAll('[data-modal-close]').forEach(function (el) { el.addEventListener('click', closeModals); });
    modal.querySelectorAll('[data-wk-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () { activeTab = btn.getAttribute('data-wk-tab'); renderWeekendModal(); });
    });
    modal.querySelectorAll('[data-wk-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () { app.toggleWeekendTask(btn.getAttribute('data-wk-toggle')); renderWeekendModal(); });
    });
    modal.querySelectorAll('[data-wk-jump]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const parts = btn.getAttribute('data-wk-jump').split('-');
        const target = plan.sessions[Number(parts[0])].items[Number(parts[1])].jumps[Number(parts[2])];
        if (target) jumpTo(target);
      });
    });
    const resetWkBtn = modal.querySelector('#wk-reset-check');
    if (resetWkBtn) {
      resetWkBtn.addEventListener('click', function () { app.resetWeekendChecklist(); renderWeekendModal(); });
    }
  }

  function renderResetModal() {
    const modal = document.getElementById('reset-modal');
    if (!modal) return;
    const stars = app.progress.solvedIds.length;
    const wrongs = app.progress.wrongIds.length;

    modal.innerHTML = `
      <div class="modal-backdrop" data-modal-close></div>
      <div class="modal-panel modal-panel-sm" role="dialog" aria-modal="true" aria-label="重置得星确认">
        <div class="modal-header">
          <h2 style="margin:0; font-size:1.05rem; font-weight:800; color:var(--text-main);">重置双专题得星记录？</h2>
          <button class="modal-close-btn" data-modal-close aria-label="关闭">✕</button>
        </div>
        <p style="margin:10px 0 16px; font-size:0.9rem; color:var(--text-muted); line-height:1.6;">
          当前累计已获 <strong>${stars} 颗星</strong>，错题本中有 <strong>${wrongs} 题</strong>。<br>
          重置后将清零双专题得星数与错题本，方便孩子重新刷题（周末打卡记录不受影响）。
        </p>
        <div style="display:flex; justify-content:flex-end; gap:8px;">
          <button class="btn btn-sm" data-modal-close>取消</button>
          <button class="btn btn-sm btn-danger-outline" id="confirm-reset-stars">确认清零重新刷题</button>
        </div>
      </div>
    `;

    modal.querySelectorAll('[data-modal-close]').forEach(function (el) { el.addEventListener('click', closeModals); });
    const confirmBtn = modal.querySelector('#confirm-reset-stars');
    if (confirmBtn) {
      confirmBtn.addEventListener('click', function () { app.resetStarsAndWrongbook(); closeModals(); });
    }
  }

  app.initWeekendGuide = function () {
    const wkBtn = document.getElementById('btn-weekend-guide');
    const rsBtn = document.getElementById('btn-reset-stars');
    if (wkBtn) {
      wkBtn.addEventListener('click', function () {
        renderWeekendModal();
        const m = document.getElementById('weekend-modal');
        if (m) m.classList.add('open');
      });
    }
    if (rsBtn) {
      rsBtn.addEventListener('click', function () {
        renderResetModal();
        const m = document.getElementById('reset-modal');
        if (m) m.classList.add('open');
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModals();
    });
  };
})(window.OhmLab);
