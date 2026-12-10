/* ==========================================================================
   模块五：趣味闯关与分步可视化解题 — 5关15题 · 4步高亮拆解 · 一键电路演示 · 错题本
   ========================================================================== */
window.OhmLab = window.OhmLab || {};

(function (app) {
  const LEVELS = [
    { id: 1, title: '第1关：原理直觉', desc: 'I=U/R 概念与计算' },
    { id: 2, title: '第2关：动态电路', desc: '滑片与开关变化' },
    { id: 3, title: '第3关：生活应用', desc: '油量表·秤·传感器' },
    { id: 4, title: '第4关：故障侦探', desc: '断路与短路诊断' },
    { id: 5, title: '第5关：图像极值', desc: 'U-I图与安全范围' },
    { id: 6, title: '第6关：真题拓展', desc: '试卷19题+4道极值' }
  ];

  const QUESTIONS = [
    /* ---------- 第 1 关：原理直觉 ---------- */
    {
      id: 'q1_1', level: 1, diagram: 'basic-ohms',
      title: '关于欧姆定律变形公式 R = U / I，下列说法正确的是（ ）',
      options: [
        '导体的电阻与它两端的电压成正比',
        '导体的电阻与通过它的电流成反比',
        '当电压为 0 时，导体的电阻也变为 0',
        '电阻是导体本身的性质，与 U、I 均无关'
      ],
      answer: 3,
      demoText: '演示：电压从 6V 调到 12V，电流同步加倍，但 U/I 的比值（电阻 R）始终是 6Ω 不变！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: '这是一个定值电阻接入电路的基本模型，公式 I = U / R 反映的是电流由电压和电阻共同决定。' },
        { tag: '2. 看电阻', focus: 'resistor', text: '电阻由导体的材料、长度、横截面积和温度决定，就像水管的粗细，不会因为有没有水流而改变。' },
        { tag: '3. 推电流', focus: 'current', text: '电压 U 增大为 2 倍时，电流 I 也增大为 2 倍，因此比值 U / I 保持恒定。' },
        { tag: '4. 定结论', focus: 'meter', text: 'R = U / I 只是电阻的“计算式”而非“决定式”，即使断电（U=0, I=0），电阻 R 依然不变！选 D。' }
      ]
    },
    {
      id: 'q1_2', level: 1, diagram: 'basic-ohms',
      title: '某定值电阻两端加 6 V 电压时，通过它的电流为 0.5 A。若两端电压升高到 12 V，通过它的电流为（ ）',
      options: ['0.25 A', '0.5 A', '1.0 A', '2.0 A'],
      answer: 2,
      demoText: '演示：R = 6V / 0.5A = 12Ω；当 U 升至 12V 时，粒子流速加倍，I = 12V / 12Ω = 1.0 A！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: '同一段定值电阻，两次实验电阻值 R 保持不变。' },
        { tag: '2. 看电阻', focus: 'resistor', text: '先由第一组数据求出电阻：R = U₁ / I₁ = 6 V / 0.5 A = 12 Ω。' },
        { tag: '3. 推电流', focus: 'current', text: '电压变为 12 V 后，电流 I₂ = U₂ / R = 12 V / 12 Ω = 1.0 A（电阻不变时，电流与电压成正比）。' },
        { tag: '4. 定结论', focus: 'meter', text: '电压加倍，电流也加倍，所以电流为 1.0 A！选 C。' }
      ]
    },
    {
      id: 'q1_3', level: 1, diagram: 'basic-ohms',
      title: '保持电源电压 6 V 不变，将电阻从 6 Ω 更换为 12 Ω，电路中的电流会（ ）',
      options: ['变为原来的 2 倍', '变为原来的 1/2', '保持不变', '变为 0'],
      answer: 1,
      demoText: '演示：电阻从 6Ω 增至 12Ω，电流粒子明显变慢，电流从 1.0 A 降为 0.5 A！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: '电源电压 U = 6 V 保持不变。' },
        { tag: '2. 看电阻', focus: 'resistor', text: '电阻 R 由 6 Ω 增大为 12 Ω，变为原来的 2 倍，对电流的阻碍增强。' },
        { tag: '3. 推电流', focus: 'current', text: '由 I = U / R 可知，电压一定时，电流与电阻成反比：I₁ = 1 A → I₂ = 0.5 A。' },
        { tag: '4. 定结论', focus: 'meter', text: '电阻变为 2 倍，电流变为原来的 1/2！选 B。' }
      ]
    },

    /* ---------- 第 2 关：动态电路 ---------- */
    {
      id: 'q2_1', level: 2, diagram: 'series-slider',
      title: '在串联电路中（R₀ 与滑动变阻器 Rₚ 串联，电压表测 Rₚ），当滑片 P 向右移动使 Rₚ 变大时，电流表 A 和电压表 V 的示数变化是（ ）',
      options: ['A 变小，V 变大', 'A 变小，V 变小', 'A 变大，V 变大', 'A 变大，V 变小'],
      answer: 0,
      demoText: '演示：滑片 P 右移 → Rₚ 紫色有效段变长 → 电流粒子变慢（A变小），Rₚ 分压升高（V变大）！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: 'R₀ 与 Rₚ 串联，电流表 A 测总电流，电压表 V 测滑动变阻器 Rₚ 两端电压。' },
        { tag: '2. 看电阻', focus: 'resistor', text: '滑片 P 右移，接入电路的电阻丝变长，Rₚ 变大 → 总电阻 R总 = R₀ + Rₚ 变大。' },
        { tag: '3. 推电流', focus: 'current', text: '电源电压不变，由 I = U / R总 可知，电路电流变小 → 电流表 A 示数变小。' },
        { tag: '4. 定结论', focus: 'meter', text: '定值电阻 U₀ = I·R₀ 变小，所以 Uₚ = U − U₀ 变大（串联“大阻分大压”）→ 选 A！' }
      ]
    },
    {
      id: 'q2_2', level: 2, diagram: 'parallel-slider',
      title: '在并联电路中（定值电阻 R₁ 与滑变 Rₚ 并联，A₁ 测 R₁ 支路，A总 测干路），当滑片移动使 Rₚ 变大时（ ）',
      options: ['A₁ 变小，A总 变小', 'A₁ 不变，A总 变小', 'A₁ 不变，A总 变大', 'A₁ 变大，A总 不变'],
      answer: 1,
      demoText: '演示：Rₚ 变大后，上支路 A₁ 粒子速度纹丝不动，下支路变慢，干路 A总 随之变小！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: 'R₁ 与 Rₚ 并联，各支路两端电压都等于电源电压，各支路互不影响。' },
        { tag: '2. 看电阻', focus: 'resistor', text: 'R₁ 阻值不变，Rₚ 阻值变大。' },
        { tag: '3. 推电流', focus: 'current', text: 'R₁ 支路电流 I₁ = U / R₁ 保持不变；Rₚ 支路电流 Iₚ = U / Rₚ 变小。' },
        { tag: '4. 定结论', focus: 'meter', text: '干路电流 I总 = I₁ + Iₚ 变小，所以 A₁ 不变、A总 变小！选 B。' }
      ]
    },
    {
      id: 'q2_3', level: 2, diagram: 'switch-short',
      title: 'R₁ 与 R₂ 串联，开关 S₂ 并联在 R₂ 两端。当 S₂ 由断开变为闭合时，电流表 A 和测 R₁ 的电压表 V₁ 示数变化为（ ）',
      options: ['A 变小，V₁ 变小', 'A 变大，V₁ 变小', 'A 变大，V₁ 变大', 'A 不变，V₁ 变大'],
      answer: 2,
      demoText: '演示：S₂ 闭合后电流绕过 R₂（R₂ 被短路），总电阻减半，电流加倍，R₁ 独享全部电源电压！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: 'S₂ 断开时 R₁、R₂ 串联；闭合 S₂ 后，S₂ 导线把 R₂ 短路，电路只剩 R₁。' },
        { tag: '2. 看电阻', focus: 'resistor', text: '电路总电阻由 R₁ + R₂ 减小为只有 R₁，总电阻变小。' },
        { tag: '3. 推电流', focus: 'current', text: '电源电压不变，总电阻变小 → 电流 I = U / R总 变大，A 示数变大。' },
        { tag: '4. 定结论', focus: 'meter', text: 'R₁ 两端电压由部分分压升为全部电源电压，V₁ 示数变大！选 C。' }
      ]
    },

    /* ---------- 第 3 关：生活应用 ---------- */
    {
      id: 'q3_1', level: 3, diagram: 'fuel-gauge',
      title: '汽车油量表电路中，定值电阻 R₀ 与滑变 Rₚ 串联，油面升高时浮标带动滑片下移使 Rₚ 变小。关于电路说法正确的是（ ）',
      options: [
        '油量表是由电压表改装的',
        '油面升高时，油量表示数变小',
        'R₀ 的作用是防止油满时电源短路',
        '去掉 R₀ 后油量表会更灵敏且更安全'
      ],
      answer: 2,
      demoText: '演示：油面升至满箱（Rₚ→0Ω），若无 R₀ 会直接短路；有 R₀ 时电流安全达到最大值！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: '油量表串联在主回路中，因此它是由“电流表”改装而成的。' },
        { tag: '2. 看电阻', focus: 'resistor', text: '油面升高 → 浮标上升 → 杠杆右端滑片下移 → 接入阻值 Rₚ 变小。' },
        { tag: '3. 推电流', focus: 'current', text: '总电阻变小 → 电路电流增大 → 油量表示数变大（符合油越多示数越大的习惯）。' },
        { tag: '4. 定结论', focus: 'meter', text: '当油箱加满 Rₚ = 0 时，正是串联的 R₀ 限制最大电流，防止电源短路！选 C。' }
      ]
    },
    {
      id: 'q3_2', level: 3, diagram: 'pressure-scale',
      title: '压敏电子秤中，压敏电阻 R_F 阻值随压力增大而减小，它与定值电阻 R₀ 串联。要使“物体越重，显示屏示数越大”，电压表应接在（ ）',
      options: ['压敏电阻 R_F 两端', '定值电阻 R₀ 两端', '电源两端', '任意位置都可以'],
      answer: 1,
      demoText: '演示：放上重物 → R_F 变小 → 电流 I 变大 → R₀ 两端电压 U₀ = I·R₀ 升高！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: 'R₀ 与压敏电阻 R_F 串联，电源电压恒定。' },
        { tag: '2. 看电阻', focus: 'resistor', text: '物体越重 → 压力越大 → 压敏电阻 R_F 阻值变小 → 总电阻变小。' },
        { tag: '3. 推电流', focus: 'current', text: '电路电流 I = U / (R₀ + R_F) 随重量增加而变大。' },
        { tag: '4. 定结论', focus: 'meter', text: 'R₀ 两端电压 U₀ = I·R₀ 变大，而 R_F 分压反而变小。所以电压表必须测 R₀！选 B。' }
      ]
    },
    {
      id: 'q3_3', level: 3, diagram: 'photoresistor',
      title: '光敏自动路灯控制电路中，光敏电阻 R_G 阻值随光照减弱而增大，与 R₀ 串联。傍晚天黑时（ ）',
      options: [
        'R_G 变小，电流变大',
        'R_G 变大，R_G 两端电压变大',
        'R_G 变大，R_G 两端电压变小',
        'R_G 变大，R₀ 两端电压变大'
      ],
      answer: 1,
      demoText: '演示：天色变暗 → 光敏电阻 R_G 增大 → 串联分压 U_G 升高，达到阈值点亮路灯！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: '光敏电阻 R_G 与定值电阻 R₀ 串联。' },
        { tag: '2. 看电阻', focus: 'resistor', text: '天黑时光照减弱 → 光敏电阻 R_G 阻值变大 → 总电阻变大。' },
        { tag: '3. 推电流', focus: 'current', text: '电路电流 I 变小 → 定值电阻分压 U₀ = I·R₀ 变小。' },
        { tag: '4. 定结论', focus: 'meter', text: '由 U_G = U − U₀ 可知，光敏电阻分到的电压 U_G 变大（串联大阻分大压）！选 B。' }
      ]
    },

    /* ---------- 第 4 关：故障侦探 ---------- */
    {
      id: 'q4_1', level: 4, diagram: 'fault-series',
      title: '串联电路中两灯 L₁、L₂ 串联，电压表测 L₁。闭合开关后发现两灯都不亮，电流表示数为 0，电压表示数接近电源电压，故障可能是（ ）',
      options: ['L₁ 断路', 'L₂ 断路', 'L₁ 短路', 'L₂ 短路'],
      answer: 0,
      demoText: '演示：L₁ 断路时，主回路无电流（A=0），但电压表经 L₂ 连通电源，示数直接升至 6.0V！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: '两灯串联，电压表并联在 L₁ 两端。' },
        { tag: '2. 看电阻', focus: 'resistor', text: '两灯都不亮且电流表 A = 0，说明电路中存在“断路”（而不是短路）。' },
        { tag: '3. 推电流', focus: 'current', text: '断路时没有电流流过灯泡，但电压表内阻极大，只要与电源连通就会显示电源电压。' },
        { tag: '4. 定结论', focus: 'meter', text: '电压表有示数且接近电源电压，说明电压表外部完好，断路就在被测元件 L₁ 处！选 A。' }
      ]
    },
    {
      id: 'q4_2', level: 4, diagram: 'fault-series',
      title: '还是上述 L₁、L₂ 串联电路（电压表测 L₁）。闭合开关后，发现 L₁ 不亮、L₂ 变得更亮，电流表示数变大，电压表示数为 0，故障是（ ）',
      options: ['L₁ 断路', 'L₂ 断路', 'L₁ 短路', 'L₂ 短路'],
      answer: 2,
      demoText: '演示：L₁ 被导线短路，电流绕过 L₁ 导致 L₁ 灭、V=0，总电阻减半使 L₂ 更亮！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: '有一盏灯还能发光且电流表有示数，排除了整条回路断路的可能，必是“局部短路”。' },
        { tag: '2. 看电阻', focus: 'resistor', text: '总电阻减小，导致电流变大，未短路的灯泡 L₂ 分压增大而变得更亮。' },
        { tag: '3. 推电流', focus: 'current', text: '电流从短路导线直接绕过 L₁，L₁ 中几乎无电流所以熄灭。' },
        { tag: '4. 定结论', focus: 'meter', text: '电压表测 L₁ 两端电压为 0，印证被短路的正是 L₁！选 C。' }
      ]
    },
    {
      id: 'q4_3', level: 4, diagram: 'fault-series',
      title: '上述电路中，如果 L₂ 发生断路，那么电流表 A 和测 L₁ 的电压表 V 的示数分别是（ ）',
      options: ['A 有示数，V 为 0', 'A 为 0，V 接近电源电压', 'A 为 0，V 为 0', 'A 变大，V 变大'],
      answer: 2,
      demoText: '演示：L₂ 处断开，整条回路与电压表右侧通往电源的路径全部中断，A=0 且 V=0！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: 'L₂ 处于电压表测量范围的外部串联支路上。' },
        { tag: '2. 看电阻', focus: 'resistor', text: 'L₂ 断路相当于此处电阻变为无穷大。' },
        { tag: '3. 推电流', focus: 'current', text: '整个串联回路断开，所以电流表 A = 0，两灯都不亮。' },
        { tag: '4. 定结论', focus: 'meter', text: '电压表右接线柱无法通过 L₂ 连到电源负极，因此电压表 V 也为 0！选 C。' }
      ]
    },

    /* ---------- 第 5 关：图像与极值 ---------- */
    {
      id: 'q5_1', level: 5, diagram: 'ui-graph',
      title: '在 I-U 坐标系（横轴 U，纵轴 I）中，导体甲的图线比导体乙更靠近纵轴（更陡峭），则两电阻大小关系为（ ）',
      options: ['R甲 > R乙', 'R甲 < R乙', 'R甲 = R乙', '无法比较'],
      answer: 1,
      demoText: '演示：在图中画一条竖线（取相同电压 U=6V），甲对应的电流比乙大，说明 R甲 更小！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: '先看清坐标轴：横轴是电压 U，纵轴是电流 I。' },
        { tag: '2. 看电阻', focus: 'resistor', text: '比较电阻大小的绝招：“作垂线，取同 U 比 I”。' },
        { tag: '3. 推电流', focus: 'current', text: '取相同电压 U = 6V，更陡峭的图线甲对应的电流 I甲 明显大于 I乙。' },
        { tag: '4. 定结论', focus: 'meter', text: '由 R = U / I 可知，同压下电流越大电阻越小，所以 R甲 < R乙！选 B。' }
      ]
    },
    {
      id: 'q5_2', level: 5, diagram: 'series-slider',
      title: '电源电压 4.5 V，定值电阻 R₀ = 5 Ω 与滑变 Rₚ 串联。电流表量程 0~0.6 A，测 Rₚ 的电压表量程 0~3 V。为保护电表，Rₚ 允许接入的最小值是（ ）',
      options: ['0 Ω', '2.5 Ω', '5.0 Ω', '10.0 Ω'],
      answer: 1,
      demoText: '演示：当 Rₚ 调至 2.5Ω 时，I = 4.5 / (5 + 2.5) = 0.60 A，刚好到达电流表安全红线！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: 'R₀ 与 Rₚ 串联，Rₚ 越小时电流越大，最先触碰电流表 0.6 A 的红线。' },
        { tag: '2. 看电阻', focus: 'resistor', text: '当 I_max = 0.6 A 时，允许的最小总电阻 R总min = U / I_max = 4.5 / 0.6 = 7.5 Ω。' },
        { tag: '3. 推电流', focus: 'current', text: '此时电流刚好 0.6 A，再减小 Rₚ 就会烧坏电流表。' },
        { tag: '4. 定结论', focus: 'meter', text: 'Rₚ_min = R总min − R₀ = 7.5 Ω − 5 Ω = 2.5 Ω！选 B。' }
      ]
    },
    {
      id: 'q5_3', level: 5, diagram: 'series-slider',
      title: '接上题（U = 4.5 V，R₀ = 5 Ω，测 Rₚ 的电压表量程 0~3 V），滑动变阻器 Rₚ 允许接入的最大值是（ ）',
      options: ['5.0 Ω', '7.5 Ω', '10.0 Ω', '15.0 Ω'],
      answer: 2,
      demoText: '演示：当 Rₚ 调至 10Ω 时，R₀ 分 1.5V，Rₚ 分 3.0V，刚好到达电压表量程红线！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: 'Rₚ 越大时，Rₚ 分到的电压 Uₚ 越大，最先触碰电压表 3.0 V 红线。' },
        { tag: '2. 看电阻', focus: 'resistor', text: '当 Uₚ_max = 3.0 V 时，定值电阻分压 U₀ = 4.5 V − 3.0 V = 1.5 V。' },
        { tag: '3. 推电流', focus: 'current', text: '此时电路最小电流 I_min = U₀ / R₀ = 1.5 V / 5 Ω = 0.3 A。' },
        { tag: '4. 定结论', focus: 'meter', text: 'Rₚ_max = Uₚ_max / I_min = 3.0 V / 0.3 A = 10.0 Ω！选 C。' }
      ]
    }
  ].concat(app.LEVEL6_QUESTIONS || []);

  const state = {
    mode: 'levels',     // 'levels' | 'wrongbook'
    level: 1,
    qIndex: 0,
    selectedOpt: null,
    showWalkthrough: false,
    wtStep: 0,
    demoActive: false
  };

  function getActivePool() {
    if (state.mode === 'wrongbook') {
      return QUESTIONS.filter(function (q) { return app.progress.wrongIds.includes(q.id); });
    }
    return QUESTIONS.filter(function (q) { return q.level === state.level; });
  }

  /* 题目专属微型电路图（支持分步高亮 focus 和动态演示 demoActive） */
  function renderMiniDiagram(q) {
    const focus = state.showWalkthrough ? q.steps[state.wtStep].focus : null;
    const demo = state.demoActive;

    const hiWire = focus === 'wire' ? '#2563eb' : '#334155';
    const hiRes = focus === 'resistor' ? '#dc2626' : '#7c3aed';
    const hiMeter = focus === 'meter' ? '#dc2626' : '#ea580c';

    /* ---- 第6关全部19道真题专属配图 ---- */
    if (q.level === 6 && app.renderLevel6Diagram) {
      return app.renderLevel6Diagram(q, focus, demo);
    }

    if (q.diagram === 'ui-graph') {
      return `
        <svg viewBox="0 0 320 190" aria-label="I-U 图像比较示意图">
          <line x1="45" y1="160" x2="290" y2="160" stroke="#334155" stroke-width="2"/>
          <line x1="45" y1="160" x2="45" y2="20" stroke="#334155" stroke-width="2"/>
          <text x="292" y="172" font-size="11" font-weight="800" fill="#ea580c">U/V</text>
          <text x="20" y="24" font-size="11" font-weight="800" fill="#2563eb">I/A</text>
          <!-- 甲（更陡，电阻小） -->
          <line x1="45" y1="160" x2="185" y2="30" stroke="#2563eb" stroke-width="3.5"/>
          <text x="190" y="36" font-size="12" font-weight="800" fill="#2563eb">甲（较陡）</text>
          <!-- 乙（较缓，电阻大） -->
          <line x1="45" y1="160" x2="265" y2="85" stroke="#7c3aed" stroke-width="3.5"/>
          <text x="268" y="88" font-size="12" font-weight="800" fill="#7c3aed">乙（较缓）</text>
          ${demo || focus === 'current' || focus === 'meter' ? `
            <!-- 取相同 U 的竖直参考线 -->
            <line x1="165" y1="160" x2="165" y2="48" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>
            <circle cx="165" cy="48" r="5" fill="#2563eb"/>
            <circle cx="165" cy="119" r="5" fill="#7c3aed"/>
            <text x="165" y="176" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">相同电压 U</text>
            <text x="155" y="45" text-anchor="end" font-size="10.5" font-weight="800" fill="#2563eb">I甲 更大</text>
            <text x="155" y="116" text-anchor="end" font-size="10.5" font-weight="800" fill="#7c3aed">I乙 较小</text>
          ` : ''}
        </svg>
      `;
    }

    if (q.diagram === 'parallel-slider') {
      const durP = demo ? '2.4s' : '0.9s';
      return `
        <svg viewBox="0 0 340 190" aria-label="并联动态电路微图">
          <path d="M 40 75 L 40 40 L 300 40 L 300 160 L 40 160 L 40 120" fill="none" stroke="${hiWire}" stroke-width="3"/>
          <path d="M 100 40 L 100 125 L 245 125 L 245 40" fill="none" stroke="${hiWire}" stroke-width="3"/>
          <path d="M 100 40 L 245 40" class="current-particles" style="--flow-dur:1.0s"/>
          <path d="M 100 125 L 245 125" class="current-particles" style="--flow-dur:${durP}"/>
          <rect x="26" y="75" width="28" height="45" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
          <text x="40" y="102" text-anchor="middle" font-size="10" font-weight="800" fill="#ea580c">U</text>
          <rect x="135" y="28" width="54" height="24" rx="5" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/>
          <text x="162" y="44" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">R₁</text>
          <circle cx="215" cy="40" r="14" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
          <text x="215" y="44" text-anchor="middle" font-size="10" font-weight="800" fill="#2563eb">A₁</text>
          <rect x="135" y="113" width="76" height="24" rx="5" fill="#ddd6fe" stroke="${hiRes}" stroke-width="2.5"/>
          <text x="173" y="129" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">${demo ? 'Rₚ 变大↑' : '滑变 Rₚ'}</text>
          <circle cx="300" cy="100" r="16" fill="#eff6ff" stroke="${hiMeter}" stroke-width="2.5"/>
          <text x="300" y="104" text-anchor="middle" font-size="10" font-weight="800" fill="#2563eb">A总</text>
        </svg>
      `;
    }

    if (q.diagram === 'fault-series') {
      const isShortQ = q.id === 'q4_2';
      const isL2Open = q.id === 'q4_3';
      const paused = demo && !isShortQ;
      const dur = demo && isShortQ ? '0.55s' : '1.2s';
      return `
        <svg viewBox="0 0 340 190" aria-label="故障电路微图">
          <path d="M 40 75 L 40 48 L 300 48 L 300 160 L 40 160 L 40 120" fill="none" stroke="${hiWire}" stroke-width="3"/>
          <path d="M 92 48 L 92 115 L 164 115 L 164 48" fill="none" stroke="${hiMeter}" stroke-width="2" stroke-dasharray="4 3"/>
          <path d="M 40 75 L 40 48 L 300 48 L 300 160 L 40 160 L 40 120" class="current-particles ${paused ? 'paused' : ''}" style="--flow-dur:${dur}"/>
          ${demo && isShortQ ? `<path d="M 92 48 L 92 22 L 164 22 L 164 48" fill="none" stroke="#7c3aed" stroke-width="3.5"/>` : ''}
          <rect x="26" y="75" width="28" height="45" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
          <circle cx="128" cy="48" r="16" fill="${demo ? '#e2e8f0' : '#fef08a'}" stroke="${hiRes}" stroke-width="2.5"/>
          <text x="128" y="52" text-anchor="middle" font-size="11" font-weight="800">L₁</text>
          ${demo && q.id === 'q4_1' ? `<text x="128" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#dc2626">✕ 断路</text>` : ''}
          <circle cx="228" cy="48" r="16" fill="${demo && isShortQ ? '#fde047' : (demo ? '#e2e8f0' : '#fef08a')}" stroke="#eab308" stroke-width="2.5"/>
          <text x="228" y="52" text-anchor="middle" font-size="11" font-weight="800">L₂</text>
          ${demo && isL2Open ? `<text x="228" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#dc2626">✕ 断路</text>` : ''}
          <circle cx="128" cy="115" r="16" fill="#fff7ed" stroke="${hiMeter}" stroke-width="2.5"/>
          <text x="128" y="119" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ea580c">${demo ? (q.id === 'q4_1' ? '6V' : '0V') : 'V'}</text>
          <circle cx="300" cy="105" r="16" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>
          <text x="300" y="109" text-anchor="middle" font-size="10.5" font-weight="800" fill="#2563eb">${demo ? (isShortQ ? '变大' : '0A') : 'A'}</text>
        </svg>
      `;
    }

    // 通用串联动态/生活/基础微图
    const isSlowDemo = (q.id === 'q1_3' || q.id === 'q2_1' || q.id === 'q3_3' || q.id === 'q5_3');
    const dur = demo ? (isSlowDemo ? '2.2s' : '0.55s') : '1.15s';
    const px = demo ? (isSlowDemo ? 248 : 202) : 222;
    const rightLabel = q.diagram === 'fuel-gauge' ? (demo ? 'Rₚ→0Ω' : '油量Rₚ')
      : q.diagram === 'pressure-scale' ? (demo ? 'R_F变小' : '压敏R_F')
      : q.diagram === 'photoresistor' ? (demo ? 'R_G变大' : '光敏R_G')
      : q.diagram === 'switch-short' ? (demo ? 'R₂短路' : 'R₂+S₂')
      : q.diagram === 'basic-ohms' ? (demo ? 'R不变' : '电阻 R')
      : (demo ? (isSlowDemo ? 'Rₚ变大' : 'Rₚ最小') : '滑变Rₚ');

    return `
      <svg viewBox="0 0 340 190" aria-label="串联电路分析微图">
        <path d="M 40 75 L 40 48 L 300 48 L 300 160 L 40 160 L 40 120" fill="none" stroke="${hiWire}" stroke-width="3"/>
        <path d="M 40 75 L 40 48 L 300 48 L 300 160 L 40 160 L 40 120" class="current-particles" style="--flow-dur:${dur}"/>

        <!-- 电源 -->
        <rect x="24" y="75" width="32" height="45" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
        <text x="40" y="102" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ea580c">电源</text>

        <!-- 左侧定值电阻 -->
        ${q.diagram !== 'basic-ohms' ? `
          <rect x="86" y="34" width="60" height="28" rx="5" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/>
          <text x="116" y="52" text-anchor="middle" font-size="11.5" font-weight="800" fill="#5b21b6">R₀</text>
        ` : ''}

        <!-- 右侧可变/敏感电阻 -->
        <rect x="184" y="34" width="76" height="28" rx="5" fill="#ddd6fe" stroke="${hiRes}" stroke-width="3"/>
        <text x="222" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">${rightLabel}</text>
        ${q.diagram === 'series-slider' ? `<polygon points="${px - 5},24 ${px + 5},24 ${px},34" fill="${hiRes}"/>` : ''}

        <!-- 电压表 -->
        <path d="${q.diagram === 'pressure-scale' ? 'M 76 48 L 76 112 L 156 112 L 156 48' : 'M 176 48 L 176 112 L 268 112 L 268 48'}"
              fill="none" stroke="${hiMeter}" stroke-width="2" stroke-dasharray="4 3"/>
        <circle cx="${q.diagram === 'pressure-scale' ? 116 : 222}" cy="112" r="16" fill="#fff7ed" stroke="${hiMeter}" stroke-width="2.5"/>
        <text x="${q.diagram === 'pressure-scale' ? 116 : 222}" y="116" text-anchor="middle" font-size="11" font-weight="800" fill="#ea580c">V</text>

        <!-- 电流表 -->
        <circle cx="300" cy="105" r="16" fill="#eff6ff" stroke="${focus === 'current' ? '#dc2626' : '#2563eb'}" stroke-width="2.5"/>
        <text x="300" y="109" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb">A</text>
      </svg>
    `;
  }

  function levelStarsText(levelId) {
    const qs = QUESTIONS.filter(function (q) { return q.level === levelId; });
    const done = qs.filter(function (q) { return app.progress.solvedIds.includes(q.id); }).length;
    if (qs.length > 5) {
      return '★ ' + done + ' / ' + qs.length;
    }
    return '★'.repeat(done) + '☆'.repeat(qs.length - done);
  }

  function render() {
    const container = document.getElementById('view-quiz');
    if (!container) return;

    const pool = getActivePool();
    if (state.qIndex >= pool.length) state.qIndex = 0;
    const q = pool[state.qIndex];
    const wrongCount = app.progress.wrongIds.length;

    container.innerHTML = `
      <!-- 关卡导航条 -->
      <div class="level-grid">
        ${LEVELS.map(function (lv) {
          const active = state.mode === 'levels' && state.level === lv.id;
          return `
            <button class="level-card ${active ? 'active' : ''}" data-quiz-level="${lv.id}">
              <div style="font-size:0.86rem; font-weight:800; color:var(--text-main);">${lv.title}</div>
              <div style="font-size:0.74rem; color:var(--text-soft);">${lv.desc}</div>
              <div class="level-stars">${levelStarsText(lv.id)}</div>
            </button>
          `;
        }).join('')}
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:8px;">
        <div class="segmented">
          <button class="seg-btn ${state.mode === 'levels' ? 'active' : ''}" data-quiz-mode="levels">按关卡闯关</button>
          <button class="seg-btn ${state.mode === 'wrongbook' ? 'active' : ''}" data-quiz-mode="wrongbook">
            错题本复习 (${wrongCount})
          </button>
        </div>
        ${pool.length > 0 ? `<span style="font-size:0.85rem; font-weight:700; color:var(--text-soft);">当前进度：第 ${state.qIndex + 1} / ${pool.length} 题</span>` : ''}
      </div>

      ${pool.length > 3 ? `
        <div class="q-jump-bar" aria-label="题号快速跳转">
          ${pool.map(function (item, i) {
            const isAct = i === state.qIndex;
            const isSolved = app.progress.solvedIds.includes(item.id);
            const isWrong = app.progress.wrongIds.includes(item.id);
            const cls = isAct ? 'active' : (isSolved ? 'solved' : (isWrong ? 'wrong' : ''));
            return `<button class="q-jump-pill ${cls}" data-quiz-jump="${i}" title="${item.title.slice(0, 24)}">${i + 1}</button>`;
          }).join('')}
        </div>
      ` : ''}

      ${!q ? `
        <div class="card" style="text-align:center; padding:36px 20px;">
          <h2 style="margin:0 0 8px; color:var(--color-success);">错题本已经清空啦！太棒了！</h2>
          <p style="color:var(--text-soft); margin:0 0 16px;">目前没有未攻克的错题，去挑战更多关卡收集满 38 颗星吧！</p>
          <button class="btn btn-primary" data-quiz-mode="levels">返回关卡闯关</button>
        </div>
      ` : `
        <div class="grid-2">
          <!-- 左侧：题目与作答区 -->
          <div class="card">
            <div class="card-header">
              <h2 class="card-title">
                ${app.progress.solvedIds.includes(q.id) ? '<span style="color:#f59e0b;">★</span>' : ''}
                题目 ${state.qIndex + 1}
              </h2>
              <div style="display:flex; gap:6px;">
                <button class="btn btn-sm" data-quiz-nav="prev" ${state.qIndex === 0 ? 'disabled' : ''}>← 上一题</button>
                <button class="btn btn-sm btn-primary" data-quiz-nav="next" ${state.qIndex >= pool.length - 1 ? 'disabled' : ''}>下一题 →</button>
              </div>
            </div>

            <div style="font-size:1.02rem; font-weight:700; color:var(--text-main); line-height:1.6;">
              ${q.title}
            </div>

            <div class="option-list">
              ${q.options.map(function (opt, idx) {
                const letters = ['A', 'B', 'C', 'D'];
                let cls = '';
                if (state.selectedOpt !== null) {
                  if (idx === q.answer) cls = 'correct';
                  else if (idx === state.selectedOpt) cls = 'wrong';
                }
                return `
                  <button class="option-btn ${cls}" data-quiz-opt="${idx}" ${state.selectedOpt !== null ? 'disabled' : ''}>
                    <span class="opt-key">${letters[idx]}</span>
                    <span>${opt}</span>
                  </button>
                `;
              }).join('')}
            </div>

            ${state.selectedOpt !== null ? `
              <div class="callout ${state.selectedOpt === q.answer ? 'callout-success' : 'callout-warn'}">
                <strong>${state.selectedOpt === q.answer
                  ? '回答正确！获得 1 颗星 ★'
                  : '哎呀答错了，已自动加入错题本！看看下面的 4 步可视化思路拆解：'}</strong>
              </div>
            ` : ''}

            <div style="display:flex; gap:8px; margin-top:12px; flex-wrap:wrap;">
              <button class="btn btn-sm" data-quiz-act="toggle-wt">
                ${state.showWalkthrough ? '收起分步思路' : '查看 4 步可视化解题思路'}
              </button>
              ${state.selectedOpt !== null ? `<button class="btn btn-sm" data-quiz-act="retry">重做此题</button>` : ''}
            </div>

            <!-- 4 步交互式思路拆解 -->
            ${state.showWalkthrough ? `
              <div class="walkthrough-box">
                <div style="font-size:0.84rem; font-weight:800; margin-bottom:8px; color:var(--text-main);">
                  点击每一步，配套电路图会同步高亮对应的分析区域：
                </div>
                <div class="walkthrough-steps">
                  ${q.steps.map(function (st, i) {
                    return `<button class="wt-step-btn ${state.wtStep === i ? 'active' : ''}" data-wt-step="${i}">${st.tag}</button>`;
                  }).join('')}
                </div>
                <div class="wt-content">
                  <span class="wt-badge">${q.steps[state.wtStep].tag}</span>
                  ${q.steps[state.wtStep].text}
                </div>
              </div>
            ` : ''}
          </div>

          <!-- 右侧：题目配套微型交互电路图 + 一键动态验证 -->
          <div class="card">
            <div class="card-header">
              <h2 class="card-title">配套电路图与动态验证</h2>
              <button class="btn btn-sm ${state.demoActive ? 'btn-orange' : 'btn-primary'}" data-quiz-act="toggle-demo">
                ${state.demoActive ? '↺ 恢复初始状态' : '▶ 在电路上动态演示'}
              </button>
            </div>

            <div class="svg-stage">
              ${renderMiniDiagram(q)}
            </div>

            ${state.demoActive ? `
              <div class="callout callout-orange">
                <strong>动态验证中：</strong>${q.demoText}
              </div>
            ` : `
              <div class="callout">
                <strong>学习小技巧：</strong>做动态电路或故障题卡壳时，点击上方<strong>「▶ 在电路上动态演示」</strong>，亲眼看看电流和电压的变化，再对照 4 步思路，很快就能融会贯通！
              </div>
            `}
          </div>
        </div>
      `}
    `;

    bindEvents(container);
  }

  function bindEvents(container) {
    container.querySelectorAll('[data-quiz-level]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.mode = 'levels';
        state.level = parseInt(btn.getAttribute('data-quiz-level'), 10);
        state.qIndex = 0;
        state.selectedOpt = null;
        state.showWalkthrough = false;
        state.wtStep = 0;
        state.demoActive = false;
        render();
      });
    });

    container.querySelectorAll('[data-quiz-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.mode = btn.getAttribute('data-quiz-mode');
        state.qIndex = 0;
        state.selectedOpt = null;
        state.showWalkthrough = false;
        state.wtStep = 0;
        state.demoActive = false;
        render();
      });
    });

    container.querySelectorAll('[data-quiz-opt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const pool = getActivePool();
        const q = pool[state.qIndex];
        if (!q) return;
        const chosen = parseInt(btn.getAttribute('data-quiz-opt'), 10);
        state.selectedOpt = chosen;
        const ok = chosen === q.answer;
        app.recordAnswer(q.id, ok);
        if (!ok) {
          state.showWalkthrough = true;
          state.wtStep = 0;
        }
        render();
      });
    });

    container.querySelectorAll('[data-quiz-jump]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.qIndex = parseInt(btn.getAttribute('data-quiz-jump'), 10);
        state.selectedOpt = null;
        state.showWalkthrough = false;
        state.wtStep = 0;
        state.demoActive = false;
        render();
      });
    });

    container.querySelectorAll('[data-quiz-nav]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const dir = btn.getAttribute('data-quiz-nav');
        const pool = getActivePool();
        if (dir === 'prev' && state.qIndex > 0) state.qIndex -= 1;
        if (dir === 'next' && state.qIndex < pool.length - 1) state.qIndex += 1;
        state.selectedOpt = null;
        state.showWalkthrough = false;
        state.wtStep = 0;
        state.demoActive = false;
        render();
      });
    });

    container.querySelectorAll('[data-wt-step]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.wtStep = parseInt(btn.getAttribute('data-wt-step'), 10);
        render();
      });
    });

    container.querySelectorAll('[data-quiz-act]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const act = btn.getAttribute('data-quiz-act');
        if (act === 'toggle-wt') {
          state.showWalkthrough = !state.showWalkthrough;
          render();
        } else if (act === 'toggle-demo') {
          state.demoActive = !state.demoActive;
          render();
        } else if (act === 'retry') {
          state.selectedOpt = null;
          state.demoActive = false;
          render();
        }
      });
    });
  }

  app.initQuiz = function () {
    render();
  };

  app.resetQuizView = function () {
    state.selectedOpt = null;
    state.showWalkthrough = false;
    state.wtStep = 0;
    state.demoActive = false;
    render();
  };

  app.openQuiz = function (opts) {
    const o = opts || {};
    state.mode = o.mode || 'levels';
    if (typeof o.level === 'number') state.level = o.level;
    state.qIndex = typeof o.qIndex === 'number' ? o.qIndex : 0;
    state.selectedOpt = null;
    state.showWalkthrough = false;
    state.wtStep = 0;
    state.demoActive = false;
    render();
  };
})(window.OhmLab);
