/* ==========================================================================
   OhmLab — 全局状态、本地持久化与通用物理/绘图工具
   ========================================================================== */
window.OhmLab = window.OhmLab || {};

(function (app) {
  const STORAGE_KEY = 'ohmlab_progress_v1';

  const defaultProgress = {
    solvedIds: [],       // 答对的题目 ID 列表
    wrongIds: [],        // 错题本 ID 列表
    visitedModules: ['basics'],
    weekendDone: []      // 周末急救打卡已完成任务 ID
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return Object.assign({}, defaultProgress);
      const parsed = JSON.parse(raw);
      return {
        solvedIds: Array.isArray(parsed.solvedIds) ? parsed.solvedIds : [],
        wrongIds: Array.isArray(parsed.wrongIds) ? parsed.wrongIds : [],
        visitedModules: Array.isArray(parsed.visitedModules) ? parsed.visitedModules : ['basics'],
        weekendDone: Array.isArray(parsed.weekendDone) ? parsed.weekendDone : []
      };
    } catch (e) {
      return Object.assign({}, defaultProgress);
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(app.progress));
    } catch (e) {
      // 忽略无痕模式等存储异常
    }
    app.updateHeaderStats();
  }

  app.progress = loadProgress();

  app.recordAnswer = function (qid, isCorrect) {
    if (isCorrect) {
      if (!app.progress.solvedIds.includes(qid)) {
        app.progress.solvedIds.push(qid);
      }
      app.progress.wrongIds = app.progress.wrongIds.filter(function (id) { return id !== qid; });
    } else {
      if (!app.progress.wrongIds.includes(qid)) {
        app.progress.wrongIds.push(qid);
      }
    }
    saveProgress();
  };

  app.markModuleVisited = function (mod) {
    if (!app.progress.visitedModules.includes(mod)) {
      app.progress.visitedModules.push(mod);
      saveProgress();
    }
  };

  app.toggleWeekendTask = function (taskId) {
    if (app.progress.weekendDone.includes(taskId)) {
      app.progress.weekendDone = app.progress.weekendDone.filter(function (id) { return id !== taskId; });
    } else {
      app.progress.weekendDone.push(taskId);
    }
    saveProgress();
  };

  app.resetStarsAndWrongbook = function () {
    app.progress.solvedIds = [];
    app.progress.wrongIds = [];
    saveProgress();
    if (app.resetQuizView) app.resetQuizView();
    else if (app.initQuiz) app.initQuiz();
    if (app.resetPowerQuizView) app.resetPowerQuizView();
    else if (app.initPowerQuiz) app.initPowerQuiz();
  };

  app.resetWeekendChecklist = function () {
    app.progress.weekendDone = [];
    saveProgress();
  };

  app.updateHeaderStats = function () {
    const starsEl = document.getElementById('global-stars');
    const progEl = document.getElementById('global-progress');
    const wkEl = document.getElementById('weekend-badge');
    const ohmStarsEl = document.getElementById('topic-ohm-stars');
    const powerStarsEl = document.getElementById('topic-power-stars');

    const solved = app.progress.solvedIds;
    const powerSolved = solved.filter(function (id) { return id.indexOf('pq') === 0; }).length;
    const ohmSolved = solved.length - powerSolved;

    if (starsEl) starsEl.textContent = String(solved.length);
    if (ohmStarsEl) ohmStarsEl.textContent = ohmSolved + '/38★';
    if (powerStarsEl) powerStarsEl.textContent = powerSolved + '/15★';
    if (progEl) {
      const pct = Math.min(100, Math.round((solved.length / 53) * 80 + (app.progress.visitedModules.length / 10) * 20));
      progEl.textContent = pct + '%';
    }
    if (wkEl) {
      wkEl.textContent = app.progress.weekendDone.length + '/22';
    }
  };

  /**
   * 将电流大小 (A) 映射为动画周期 (秒)，电流越大周期越短（流动越快）
   */
  app.currentToDuration = function (amps) {
    if (!amps || amps <= 0.005) return 0; // 暂停
    const clamped = Math.max(0.05, Math.min(3.0, amps));
    const sec = 1.6 / Math.pow(clamped, 0.72);
    return Math.max(0.22, Math.min(3.5, sec)).toFixed(2) + 's';
  };

  /**
   * 格式化物理数值
   */
  app.fmt = function (num, digits) {
    const d = typeof digits === 'number' ? digits : 2;
    return Number(num).toFixed(d);
  };

  /**
   * 比较趋势返回徽章 HTML
   */
  app.trendBadge = function (curr, prev, eps) {
    const tol = eps || 0.005;
    if (prev === null || prev === undefined) {
      return '<span class="trend-pill trend-same">拖动观察</span>';
    }
    if (curr > prev + tol) return '<span class="trend-pill trend-up">↑ 变大</span>';
    if (curr < prev - tol) return '<span class="trend-pill trend-down">↓ 变小</span>';
    return '<span class="trend-pill trend-same">— 不变</span>';
  };

  /**
   * 通用迷你指针仪表 SVG（用于油量表/安全挑战/电表）
   */
  app.renderGaugeSvg = function (opts) {
    const value = opts.value || 0;
    const max = opts.max || 1;
    const label = opts.label || 'A';
    const unit = opts.unit || 'A';
    const color = opts.color || '#2563eb';
    const danger = value > max * 1.001;
    const ratio = Math.max(0, Math.min(1.12, value / max));
    // -65deg 到 +65deg
    const angle = -65 + ratio * 130;

    return `
      <svg viewBox="0 0 156 108" width="156" height="108" aria-label="${label}仪表">
        <rect x="4" y="4" width="148" height="100" rx="12" fill="${danger ? '#fef2f2' : '#ffffff'}" stroke="${danger ? '#dc2626' : '#cbd5e1'}" stroke-width="2"/>
        <text x="78" y="21" text-anchor="middle" font-size="10.5" font-weight="800" fill="${danger ? '#dc2626' : '#475569'}">${label}</text>
        <path d="M 32 76 A 46 46 0 0 1 124 76" fill="none" stroke="#e2e8f0" stroke-width="7" stroke-linecap="round"/>
        <path d="M 32 76 A 46 46 0 0 1 124 76" fill="none" stroke="${danger ? '#dc2626' : color}" stroke-width="7" stroke-linecap="round"
              stroke-dasharray="${Math.min(145, ratio * 145)} 200"/>
        <g transform="translate(78, 76) rotate(${angle})">
          <line x1="0" y1="4" x2="0" y2="-38" stroke="${danger ? '#dc2626' : '#0f172a'}" stroke-width="3" stroke-linecap="round"/>
          <circle cx="0" cy="0" r="5" fill="${danger ? '#dc2626' : color}"/>
        </g>
        <text x="78" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="${danger ? '#dc2626' : color}">${app.fmt(value, 2)} ${unit}</text>
      </svg>
    `;
  };
})(window.OhmLab);
