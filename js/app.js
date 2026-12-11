/* ==========================================================================
   OhmLab — 应用主入口、双专题切换与模块路由
   ========================================================================== */
(function (app) {
  let currentTopic = 'ohm';
  const lastModuleByTopic = {
    ohm: 'basics',
    power: 'p-basics'
  };

  function getTopicOfModule(modName) {
    return modName.indexOf('p-') === 0 ? 'power' : 'ohm';
  }

  function switchTopic(topic, targetModule) {
    currentTopic = topic === 'power' ? 'power' : 'ohm';

    document.querySelectorAll('.topic-pill').forEach(function (pill) {
      pill.classList.toggle('active', pill.getAttribute('data-topic') === currentTopic);
    });

    const navOhm = document.getElementById('nav-ohm');
    const navPower = document.getElementById('nav-power');
    if (navOhm) navOhm.classList.toggle('hidden', currentTopic !== 'ohm');
    if (navPower) navPower.classList.toggle('hidden', currentTopic !== 'power');

    switchModule(targetModule || lastModuleByTopic[currentTopic]);
  }

  function switchModule(modName) {
    const topic = getTopicOfModule(modName);
    if (topic !== currentTopic) {
      currentTopic = topic;
      document.querySelectorAll('.topic-pill').forEach(function (pill) {
        pill.classList.toggle('active', pill.getAttribute('data-topic') === currentTopic);
      });
      const navOhm = document.getElementById('nav-ohm');
      const navPower = document.getElementById('nav-power');
      if (navOhm) navOhm.classList.toggle('hidden', currentTopic !== 'ohm');
      if (navPower) navPower.classList.toggle('hidden', currentTopic !== 'power');
    }

    lastModuleByTopic[currentTopic] = modName;

    document.querySelectorAll('.nav-tab').forEach(function (tab) {
      tab.classList.toggle('active', tab.getAttribute('data-module') === modName);
    });
    document.querySelectorAll('.module-view').forEach(function (view) {
      view.classList.toggle('active', view.id === 'view-' + modName);
    });
    app.markModuleVisited(modName);
  }

  app.switchTopic = switchTopic;
  app.switchModule = switchModule;

  document.addEventListener('DOMContentLoaded', function () {
    // 初始化专题一（欧姆定律）
    if (app.initBasics) app.initBasics();
    if (app.initDynamic) app.initDynamic();
    if (app.initLife) app.initLife();
    if (app.initFault) app.initFault();
    if (app.initQuiz) app.initQuiz();

    // 初始化专题二（电功与电功率）
    if (app.initPowerBasics) app.initPowerBasics();
    if (app.initPowerBulbs) app.initPowerBulbs();
    if (app.initPowerAppliances) app.initPowerAppliances();
    if (app.initPowerMeasure) app.initPowerMeasure();
    if (app.initPowerQuiz) app.initPowerQuiz();

    // 初始化周末打卡指南与重置弹窗
    if (app.initWeekendGuide) app.initWeekendGuide();

    // 绑定双专题切换
    document.querySelectorAll('.topic-pill').forEach(function (pill) {
      pill.addEventListener('click', function () {
        switchTopic(pill.getAttribute('data-topic'));
      });
    });

    // 绑定模块导航
    document.querySelectorAll('.nav-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        switchModule(tab.getAttribute('data-module'));
      });
    });

    app.updateHeaderStats();
  });
})(window.OhmLab);
