/* ==========================================================================
   周末急救打卡路线弹窗 + 重置星数确认弹窗
   ========================================================================== */
window.OhmLab = window.OhmLab || {};

(function (app) {
  const SESSIONS = [
    {
      title: '周六上午（40 分钟）',
      tag: '拆死结 · 建直觉',
      color: '#2563eb',
      items: [
        {
          id: 'wk_1',
          text: '玩「水流类比」+ 切标准电路看电压表不走电流、R 不变',
          jumps: [{ label: '原理启蒙台 →', mod: 'basics', arg: 'water' }]
        },
        {
          id: 'wk_2',
          text: '做完第 1 关（3 题），先拿满 3 颗星找回信心',
          jumps: [{ label: '第1关 →', mod: 'quiz', arg: { mode: 'levels', level: 1, qIndex: 0 } }]
        },
        {
          id: 'wk_3',
          text: '串联分压条 + 并联互不影响，背熟 4 步解题法',
          jumps: [
            { label: '串联滑变', mod: 'dynamic', arg: 'series' },
            { label: '并联滑变', mod: 'dynamic', arg: 'parallel' }
          ]
        }
      ]
    },
    {
      title: '周六下午（40 分钟）',
      tag: '动态题 & 生活题',
      color: '#ea580c',
      items: [
        {
          id: 'wk_4',
          text: '口头按 4 步法做第 2 关（3 题），答错看动态演示',
          jumps: [{ label: '第2关 →', mod: 'quiz', arg: { mode: 'levels', level: 2, qIndex: 0 } }]
        },
        {
          id: 'wk_5',
          text: '玩汽车油量表（点去 R₀ 看短路）与电子体重秤',
          jumps: [
            { label: '油量表', mod: 'life', arg: 'fuel' },
            { label: '电子秤', mod: 'life', arg: 'scale' }
          ]
        },
        {
          id: 'wk_6',
          text: '第 6 关精选 3 道高频易错题（假变化 + 传感器）',
          jumps: [
            { label: '#4', mod: 'quiz', arg: { mode: 'levels', level: 6, qIndex: 3 } },
            { label: '#7', mod: 'quiz', arg: { mode: 'levels', level: 6, qIndex: 6 } },
            { label: '#9', mod: 'quiz', arg: { mode: 'levels', level: 6, qIndex: 8 } }
          ]
        }
      ]
    },
    {
      title: '周日上午（40 分钟）',
      tag: '故障口诀 & 极值范围',
      color: '#7c3aed',
      items: [
        {
          id: 'wk_7',
          text: '注入 4 种故障，记死“断路谁断谁有、短路谁短谁无”',
          jumps: [{ label: '故障排查 →', mod: 'fault', arg: 'explore' }]
        },
        {
          id: 'wk_8',
          text: '趁热打铁做第 4 关（3 题），实战检验口诀',
          jumps: [{ label: '第4关 →', mod: 'quiz', arg: { mode: 'levels', level: 4, qIndex: 0 } }]
        },
        {
          id: 'wk_9',
          text: '极值实验：亲手把滑片拖到左右报警，看懂安全区',
          jumps: [{ label: '极值实验 →', mod: 'dynamic', arg: 'limits' }]
        },
        {
          id: 'wk_10',
          text: '第 6 关精选 3 道极值题（对照红绿红安全区间条）',
          jumps: [
            { label: '#20', mod: 'quiz', arg: { mode: 'levels', level: 6, qIndex: 19 } },
            { label: '#21', mod: 'quiz', arg: { mode: 'levels', level: 6, qIndex: 20 } },
            { label: '#22', mod: 'quiz', arg: { mode: 'levels', level: 6, qIndex: 21 } }
          ]
        }
      ]
    },
    {
      title: '周日下午（30 分钟）',
      tag: '图像补漏 & 复述验收',
      color: '#059669',
      items: [
        {
          id: 'wk_11',
          text: '图像铁律：直线同 U 比 I，弯曲曲线直接查点',
          jumps: [
            { label: '第5关#1', mod: 'quiz', arg: { mode: 'levels', level: 5, qIndex: 0 } },
            { label: '第6关#13', mod: 'quiz', arg: { mode: 'levels', level: 6, qIndex: 12 } }
          ]
        },
        {
          id: 'wk_12',
          text: '打开错题本：关掉文字，只看图当“小老师”讲给家长听',
          jumps: [{ label: '错题本 →', mod: 'quiz', arg: { mode: 'wrongbook' } }]
        }
      ]
    }
  ];

  function jumpTo(target) {
    closeModals();
    if (app.switchModule) app.switchModule(target.mod);
    if (target.mod === 'basics' && app.openBasics) app.openBasics(target.arg);
    else if (target.mod === 'dynamic' && app.openDynamic) app.openDynamic(target.arg);
    else if (target.mod === 'life' && app.openLife) app.openLife(target.arg);
    else if (target.mod === 'fault' && app.openFault) app.openFault(target.arg);
    else if (target.mod === 'quiz' && app.openQuiz) app.openQuiz(target.arg);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeModals() {
    const wk = document.getElementById('weekend-modal');
    const rs = document.getElementById('reset-modal');
    if (wk) wk.classList.remove('open');
    if (rs) rs.classList.remove('open');
  }

  function renderWeekendModal() {
    const modal = document.getElementById('weekend-modal');
    if (!modal) return;

    const doneCount = app.progress.weekendDone.length;
    const pct = Math.round((doneCount / 12) * 100);

    modal.innerHTML = `
      <div class="modal-backdrop" data-modal-close></div>
      <div class="modal-panel modal-panel-wide" role="dialog" aria-modal="true" aria-label="周末急救打卡路线">
        <div class="modal-header">
          <div>
            <h2 style="margin:0; font-size:1.12rem; font-weight:800; color:var(--text-main);">1 个周末急救打卡路线</h2>
            <p style="margin:2px 0 0; font-size:0.82rem; color:var(--text-soft);">万能 4 步法：去表看串并 → 看电阻 → 推电流 → 定电压（点击右侧蓝色按钮直达对应页面/题号）</p>
          </div>
          <button class="modal-close-btn" data-modal-close aria-label="关闭">✕</button>
        </div>

        <div class="wk-progress-row">
          <div style="flex:1;">
            <div style="display:flex; justify-content:space-between; font-size:0.82rem; font-weight:700; margin-bottom:4px;">
              <span>周末打卡进度：<strong>${doneCount} / 12</strong> 项</span>
              <span style="color:var(--color-current);">${pct}%</span>
            </div>
            <div class="wk-progress-track">
              <div class="wk-progress-fill" style="width:${pct}%;"></div>
            </div>
          </div>
          <button class="btn btn-sm" id="wk-reset-check">清空打卡</button>
        </div>

        <div class="wk-grid">
          ${SESSIONS.map(function (s, sIdx) {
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
                        <button class="wk-check ${checked ? 'checked' : ''}" data-wk-toggle="${item.id}" aria-label="打卡">
                          ${checked ? '✓' : ''}
                        </button>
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

    modal.querySelectorAll('[data-modal-close]').forEach(function (el) {
      el.addEventListener('click', closeModals);
    });

    modal.querySelectorAll('[data-wk-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        app.toggleWeekendTask(btn.getAttribute('data-wk-toggle'));
        renderWeekendModal();
      });
    });

    modal.querySelectorAll('[data-wk-jump]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const parts = btn.getAttribute('data-wk-jump').split('-');
        const target = SESSIONS[Number(parts[0])].items[Number(parts[1])].jumps[Number(parts[2])];
        if (target) jumpTo(target);
      });
    });

    const resetWkBtn = modal.querySelector('#wk-reset-check');
    if (resetWkBtn) {
      resetWkBtn.addEventListener('click', function () {
        app.resetWeekendChecklist();
        renderWeekendModal();
      });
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
          <h2 style="margin:0; font-size:1.05rem; font-weight:800; color:var(--text-main);">重置得星记录？</h2>
          <button class="modal-close-btn" data-modal-close aria-label="关闭">✕</button>
        </div>
        <p style="margin:10px 0 16px; font-size:0.9rem; color:var(--text-muted); line-height:1.6;">
          当前已获得 <strong>${stars} 颗星</strong>，错题本中有 <strong>${wrongs} 题</strong>。<br>
          重置后将清零得星数与错题本，方便孩子重新开始刷题（周末打卡记录不受影响）。
        </p>
        <div style="display:flex; justify-content:flex-end; gap:8px;">
          <button class="btn btn-sm" data-modal-close>取消</button>
          <button class="btn btn-sm btn-danger-outline" id="confirm-reset-stars">确认清零重新刷题</button>
        </div>
      </div>
    `;

    modal.querySelectorAll('[data-modal-close]').forEach(function (el) {
      el.addEventListener('click', closeModals);
    });

    const confirmBtn = modal.querySelector('#confirm-reset-stars');
    if (confirmBtn) {
      confirmBtn.addEventListener('click', function () {
        app.resetStarsAndWrongbook();
        closeModals();
      });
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
