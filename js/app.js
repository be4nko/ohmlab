/* ==========================================================================
   OhmLab — 应用主入口与模块切换路由
   ========================================================================== */
(function (app) {
  function switchModule(modName) {
    document.querySelectorAll('.nav-tab').forEach(function (tab) {
      tab.classList.toggle('active', tab.getAttribute('data-module') === modName);
    });
    document.querySelectorAll('.module-view').forEach(function (view) {
      view.classList.toggle('active', view.id === 'view-' + modName);
    });
    app.markModuleVisited(modName);
  }

  app.switchModule = switchModule;

  document.addEventListener('DOMContentLoaded', function () {
    // 初始化五大模块与周末打卡指南
    if (app.initBasics) app.initBasics();
    if (app.initDynamic) app.initDynamic();
    if (app.initLife) app.initLife();
    if (app.initFault) app.initFault();
    if (app.initQuiz) app.initQuiz();
    if (app.initWeekendGuide) app.initWeekendGuide();

    // 绑定顶部主导航
    document.querySelectorAll('.nav-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        switchModule(tab.getAttribute('data-module'));
      });
    });

    app.updateHeaderStats();
  });
})(window.OhmLab);
