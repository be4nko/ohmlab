/* ==========================================================================
   电功与电功率 · 模块五：5 关 15 题趣味闯关（4 步可视化思路 + 一键动态演示 + 错题本）
   ========================================================================== */
window.OhmLab = window.OhmLab || {};

(function (app) {
  const LEVELS = [
    { id: 1, title: '第1关：电能表基础', desc: 'W=Pt · 度与焦换算' },
    { id: 2, title: '第2关：铭牌与亮暗', desc: '额定 vs 实际功率' },
    { id: 3, title: '第3关：多档与焦耳', desc: '电饭锅 · Q=I²Rt' },
    { id: 4, title: '第4关：测功率实验', desc: '伏安法高频坑点' },
    { id: 5, title: '第5关：功率极值', desc: '总功率与滑变最值' }
  ];

  const QUESTIONS = [
    /* ---------- 第 1 关：电能表与基础 ---------- */
    {
      id: 'pq1_1', level: 1, diagram: 'kwh-meter',
      title: '某家庭电能表铭牌标有“3000 r/(kW·h)”。只让一台电热水壶单独工作 6 分钟，电能表转盘转了 300 圈，该电热水壶的电功率为（ ）',
      options: ['500 W', '1000 W', '1500 W', '3000 W'],
      answer: 1,
      demoText: '演示：300圈 ÷ 3000 r/(kW·h) = 0.1 kW·h；时间 6min = 0.1h → P = 0.1 / 0.1 = 1 kW = 1000 W！',
      steps: [
        { tag: '1. 看铭牌', focus: 'wire', text: '3000 r/(kW·h) 表示每消耗 1 度电（1 kW·h），转盘转 3000 圈。' },
        { tag: '2. 求电功', focus: 'resistor', text: '转了 300 圈消耗的电能 W = 300 / 3000 kW·h = 0.1 kW·h。' },
        { tag: '3. 换时间', focus: 'current', text: '单位要统一！t = 6 min = 6 / 60 h = 0.1 h。' },
        { tag: '4. 算功率', focus: 'meter', text: 'P = W / t = 0.1 kW·h / 0.1 h = 1 kW = 1000 W！选 B。' }
      ]
    },
    {
      id: 'pq1_2', level: 1, diagram: 'kwh-meter',
      title: '关于电功 W 和电功率 P，下列说法正确的是（ ）',
      options: [
        '用电器电功率越大，消耗的电能一定越多',
        '用电器消耗电能越多，电功率一定越大',
        '电功率是表示电流做功快慢的物理量',
        '1 kW·h 等于 3.6×10³ J'
      ],
      answer: 2,
      demoText: '演示：功率 P 只表示耗电快慢，耗电多少 W = Pt 还取决于时间 t；且 1 kW·h = 3.6×10⁶ J！',
      steps: [
        { tag: '1. 辨概念', focus: 'wire', text: '电功率 P 反映做功快慢，电功 W = Pt 反映做功多少。' },
        { tag: '2. 排 A/B', focus: 'resistor', text: '没说通电时间 t，只凭 P 大不能推出 W 大（A、B 均错）。' },
        { tag: '3. 查换算', focus: 'current', text: '1 kW·h = 1000 W × 3600 s = 3.6×10⁶ J（D 少了 3 个 0，错）。' },
        { tag: '4. 定结论', focus: 'meter', text: '电功率是表示电流做功快慢的物理量！选 C。' }
      ]
    },
    {
      id: 'pq1_3', level: 1, diagram: 'kwh-meter',
      title: '某电能表标有“220V 10(20)A”，则该家庭电路允许同时接入用电器的最大总功率为（ ）',
      options: ['2200 W', '4400 W', '1100 W', '6600 W'],
      answer: 1,
      demoText: '演示：括号里的 20A 是额定最大电流 → Pmax = U × Imax = 220V × 20A = 4400 W！',
      steps: [
        { tag: '1. 看铭牌', focus: 'wire', text: '“10(20)A”中，10A 是标定电流，括号里的 20A 是允许通过的额定最大电流！' },
        { tag: '2. 选公式', focus: 'resistor', text: '计算最大总功率用 Pmax = U · Imax。' },
        { tag: '3. 代数据', focus: 'current', text: 'Pmax = 220 V × 20 A = 4400 W。' },
        { tag: '4. 定结论', focus: 'meter', text: '允许同时接入的最大总功率为 4400 W！选 B。' }
      ]
    },

    /* ---------- 第 2 关：铭牌与串并联亮暗 ---------- */
    {
      id: 'pq2_1', level: 2, diagram: 'bulbs-series',
      title: '把标有“6V 3W”的 L₁ 和“6V 6W”的 L₂ 串联接在 6V 电源上（灯丝电阻不变），下列说法正确的是（ ）',
      options: [
        'L₂ 比 L₁ 更亮',
        'L₁ 比 L₂ 更亮',
        '两灯一样亮',
        '两灯都能正常发光'
      ],
      answer: 1,
      demoText: '演示：R₁=12Ω > R₂=6Ω，串联电流相等，由 P=I²R 知 P₁:P₂ = 2:1 → “6V 3W”的 L₁ 反而更亮！',
      steps: [
        { tag: '1. 算电阻', focus: 'resistor', text: '由 R = U额²/P额 得：R₁ = 36/3 = 12Ω，R₂ = 36/6 = 6Ω（额定功率小的反而电阻大！）。' },
        { tag: '2. 看连接', focus: 'wire', text: '两灯串联，通过两灯的电流 I 处处相等。' },
        { tag: '3. 比功率', focus: 'current', text: '串联用 P = I²R 比较实际功率：R₁ > R₂ → 所以 P₁ > P₂！' },
        { tag: '4. 定亮暗', focus: 'meter', text: '灯泡亮暗由实际功率决定，故 L₁ 比 L₂ 更亮！选 B。' }
      ]
    },
    {
      id: 'pq2_2', level: 2, diagram: 'bulbs-series',
      title: '一只标有“6V 6W”的小灯泡（电阻不变），如果把它接在 3V 的电源上，它的实际电功率是（ ）',
      options: ['6 W', '3 W', '1.5 W', '0.75 W'],
      answer: 2,
      demoText: '演示：电阻 R=6Ω 不变，电压减半（6V→3V），由 P=U²/R 得实际功率变为原来的 1/4（6W→1.5W）！',
      steps: [
        { tag: '1. 算电阻', focus: 'resistor', text: '灯泡电阻 R = U额² / P额 = 6² / 6 = 6 Ω（不变）。' },
        { tag: '2. 选公式', focus: 'wire', text: '已知实际电压 U实 = 3V 和电阻 R = 6Ω，用 P实 = U实² / R。' },
        { tag: '3. 算结果', focus: 'current', text: 'P实 = 3² / 6 = 9 / 6 = 1.5 W。' },
        { tag: '4. 记口诀', focus: 'meter', text: '“电压减半，功率变 1/4”：6W × 1/4 = 1.5 W！选 C。' }
      ]
    },
    {
      id: 'pq2_3', level: 2, diagram: 'bulbs-parallel',
      title: '把“220V 40W”的甲灯和“220V 100W”的乙灯并联接在 220V 家庭电路中，两灯相比（ ）',
      options: [
        '甲灯电阻小，甲灯更亮',
        '乙灯电阻小，乙灯更亮',
        '甲灯电阻大，甲灯更亮',
        '两灯一样亮'
      ],
      answer: 1,
      demoText: '演示：并联接 220V 均正常发光，乙灯电阻更小（484Ω < 1210Ω），实际功率 100W > 40W，乙灯更亮！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: '两灯并联接在 220V 家庭电路中，实际电压都等于额定电压 220V。' },
        { tag: '2. 算电阻', focus: 'resistor', text: '由 R = U²/P 知，额定功率大的乙灯电阻更小（R乙 < R甲）。' },
        { tag: '3. 比功率', focus: 'current', text: '并联时两灯均正常发光，P乙 = 100W > P甲 = 40W。' },
        { tag: '4. 定结论', focus: 'meter', text: '乙灯电阻小、实际功率大，所以乙灯更亮！选 B。' }
      ]
    },

    /* ---------- 第 3 关：多档位与焦耳定律 ---------- */
    {
      id: 'pq3_1', level: 3, diagram: 'rice-cooker',
      title: '电饭锅内部有发热电阻 R₁ = 44Ω 和限流电阻 R₂ = 176Ω 串联，开关 S₂ 并联在 R₂ 两端，接 220V 电源。关于档位说法正确的是（ ）',
      options: [
        'S₂ 断开时为加热档，功率 1100 W',
        'S₂ 闭合时为保温档，功率 220 W',
        'S₂ 闭合时为加热档，功率 1100 W',
        'S₂ 断开时为保温档，功率 1100 W'
      ],
      answer: 2,
      demoText: '演示：S₂ 闭合短路 R₂，总电阻最小（44Ω）→ 功率最大 P=220²/44=1100W，是高温加热档！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: 'S₂ 闭合时 R₂ 被短路，仅 R₁ 接入；S₂ 断开时 R₁ 与 R₂ 串联。' },
        { tag: '2. 判档位', focus: 'resistor', text: '家庭电压 220V 恒定，由 P = U²/R总 知：电阻越小功率越大 → 仅 R₁ 接入（S₂ 闭合）为加热档！' },
        { tag: '3. 算加热', focus: 'current', text: 'P加 = 220² / 44 = 1100 W。' },
        { tag: '4. 算保温', focus: 'meter', text: 'P保 = 220² / (44 + 176) = 220 W。故 S₂ 闭合为加热档 1100W！选 C。' }
      ]
    },
    {
      id: 'pq3_2', level: 3, diagram: 'rice-cooker',
      title: '某三档位电热器有两根相同的发热丝 R₁ = R₂ = R，通过开关切换可实现串联、单接、并联三种状态，则低温档、中温档、高温档的功率之比为（ ）',
      options: ['1 : 2 : 3', '1 : 2 : 4', '4 : 2 : 1', '1 : 1 : 2'],
      answer: 1,
      demoText: '演示：总电阻 2R : R : 0.5R = 4 : 2 : 1 → 由 P=U²/R总 得功率成反比，为 1 : 2 : 4！',
      steps: [
        { tag: '1. 列电阻', focus: 'resistor', text: '串联 R低 = 2R，单接 R中 = R，并联 R高 = R/2。' },
        { tag: '2. 选公式', focus: 'wire', text: '电压 U 恒定，功率 P = U² / R总，功率与总电阻成反比！' },
        { tag: '3. 求比值', focus: 'current', text: 'P低 : P中 : P高 = (1/2R) : (1/R) : (2/R) = 1 : 2 : 4。' },
        { tag: '4. 定结论', focus: 'meter', text: '低温:中温:高温 = 1 : 2 : 4！选 B。' }
      ]
    },
    {
      id: 'pq3_3', level: 3, diagram: 'joule-flask',
      title: '探究焦耳定律时，把 R₁ = 5Ω 和 R₂ = 10Ω 两个电阻丝串联在密闭容器中通电相同时间。关于实验说法正确的是（ ）',
      options: [
        '串联是为了控制两电阻两端的电压相同',
        'R₁ 产生的热量是 R₂ 的 2 倍',
        '若通过电路的电流增大为原来的 2 倍，相同时间产热变为原来的 4 倍',
        '该实验通过电流表示数直接反映产热多少'
      ],
      answer: 2,
      demoText: '演示：由 Q = I²Rt 可知，电流 I 翻倍时，I² 变为 4 倍，U 形管液面差猛增为 4 倍！',
      steps: [
        { tag: '1. 排 A', focus: 'wire', text: '两电阻串联是为了控制“电流 I 和通电时间 t”相同（A 错）。' },
        { tag: '2. 排 B', focus: 'resistor', text: '由 Q = I²Rt，R₂ = 2R₁ → R₂ 产热是 R₁ 的 2 倍（B 错）。' },
        { tag: '3. 排 D', focus: 'meter', text: '实验用 U 形管液面高度差（转换法）反映产热多少（D 错）。' },
        { tag: '4. 定 C', focus: 'current', text: 'Q 与 I² 成正比，电流变 2 倍，产热变 2² = 4 倍！选 C。' }
      ]
    },

    /* ---------- 第 4 关：伏安法测小灯泡功率 ---------- */
    {
      id: 'pq4_1', level: 4, diagram: 'measure-bulb',
      title: '在“测量额定电压为 2.5V 小灯泡的电功率”实验中，闭合开关后发现电压表示数为 2.0V，要测出额定功率，滑动变阻器滑片应向（ ）移动，同时眼睛应注视（ ）',
      options: [
        '阻值变大方向，电流表',
        '阻值变小方向，电压表',
        '阻值变小方向，灯泡亮度',
        '阻值变大方向，电压表'
      ],
      answer: 1,
      demoText: '演示：当前 2.0V < 2.5V，需减小滑变阻值让灯泡分压升高，眼睛紧盯电压表直至示数刚好 2.5V！',
      steps: [
        { tag: '1. 看现状', focus: 'meter', text: '灯泡当前电压 2.0V 小于额定电压 2.5V，需要增大灯泡分压。' },
        { tag: '2. 调滑变', focus: 'resistor', text: '串联分压：要让灯泡分压变大，必须减小滑动变阻器接入阻值！' },
        { tag: '3. 看眼睛', focus: 'wire', text: '调节滑片时，眼睛必须紧盯“电压表”，直到示数刚好等于 2.5V 为止。' },
        { tag: '4. 定结论', focus: 'current', text: '向阻值变小方向移动，眼睛注视电压表！选 B。' }
      ]
    },
    {
      id: 'pq4_2', level: 4, diagram: 'measure-bulb',
      title: '测出小灯泡在 2.0V、2.5V、3.0V 下的三组电功率后，小明把三个功率加起来除以 3 作为灯泡的电功率。这种做法（ ）',
      options: [
        '正确，多次测量求平均值可以减小误差',
        '错误，不同电压下小灯泡的实际功率本来就不同，不能求平均',
        '正确，能算出额定功率的准确值',
        '错误，应该把三组电压和电流分别平均后再相乘'
      ],
      answer: 1,
      demoText: '演示：2.0V(0.52W)、2.5V(0.75W)、3.0V(0.99W) 是不同状态下的实际功率，求平均毫无物理意义！',
      steps: [
        { tag: '1. 辨实验', focus: 'wire', text: '测定值电阻 R 时可以求平均值减小误差，因为 R 是定值。' },
        { tag: '2. 看功率', focus: 'meter', text: '但小灯泡在不同电压下的实际功率 P实 随电压剧烈变化，不是一个固定值！' },
        { tag: '3. 记目的', focus: 'resistor', text: '多次测量的目的是观察不同电压下灯泡的亮暗与实际功率关系，而非求平均。' },
        { tag: '4. 定结论', focus: 'current', text: '绝对不能求电功率的平均值！选 B。' }
      ]
    },
    {
      id: 'pq4_3', level: 4, diagram: 'measure-bulb',
      title: '测小灯泡功率实验中，闭合开关后发现小灯泡不亮，电流表无示数，电压表指针却迅速偏转到接近电源电压，故障可能是（ ）',
      options: [
        '滑动变阻器断路',
        '小灯泡短路',
        '小灯泡灯丝断路',
        '电流表断路'
      ],
      answer: 2,
      demoText: '演示：A=0 说明断路，测灯泡的 V 接近电源电压 → 断路点就在被电压表抱住的小灯泡处！',
      steps: [
        { tag: '1. 看电流', focus: 'current', text: '灯泡不亮且电流表 A = 0，说明电路发生了“断路”。' },
        { tag: '2. 看电压', focus: 'meter', text: '电压表并联在灯泡两端且示数接近电源电压，说明电压表经滑变仍与电源连通。' },
        { tag: '3. 套口诀', focus: 'wire', text: '断路故障口诀：“谁断谁有示数”。' },
        { tag: '4. 定结论', focus: 'resistor', text: '故障必是小灯泡灯丝断路！选 C。' }
      ]
    },

    /* ---------- 第 5 关：动态功率极值 ---------- */
    {
      id: 'pq5_1', level: 5, diagram: 'power-curve',
      title: '电源电压恒为 6V，定值电阻 R₀ = 6Ω 与滑动变阻器 Rₚ（0~20Ω）串联。当滑片移动使 Rₚ 等于（ ）时，滑动变阻器自身消耗的电功率最大，最大值为（ ）。',
      options: [
        '0 Ω，6 W',
        '6 Ω，1.5 W',
        '12 Ω，1.5 W',
        '20 Ω，0.8 W'
      ],
      answer: 1,
      demoText: '演示：红点爬到绿色抛物线最高点 → 当 Rₚ = R₀ = 6Ω 时，Pₚmax = U²/(4R₀) = 36/24 = 1.5 W！',
      steps: [
        { tag: '1. 记模型', focus: 'wire', text: '串联电路中，定值电阻 R₀ 与滑变 Rₚ 串联，滑变功率 Pₚ = I²Rₚ = U²Rₚ/(R₀+Rₚ)²。' },
        { tag: '2. 找极值', focus: 'resistor', text: '配方法压轴结论：当且仅当 Rₚ = R₀ 时，滑动变阻器自身功率最大！故 Rₚ = 6 Ω。' },
        { tag: '3. 算最大', focus: 'current', text: '此时 I = 6 / (6+6) = 0.5A，Pₚmax = 0.5² × 6 = 1.5 W（或直接用 U² / 4R₀ = 36/24 = 1.5W）。' },
        { tag: '4. 定结论', focus: 'meter', text: 'Rₚ = 6 Ω，最大功率 1.5 W！选 B。' }
      ]
    },
    {
      id: 'pq5_2', level: 5, diagram: 'power-curve',
      title: '电源电压 4.5V，R₀ = 5Ω 与滑变 Rₚ 串联。已知安全接入范围为 2.5Ω ~ 10Ω（对应电流 0.3A ~ 0.6A），则整个电路消耗总功率的变化范围是（ ）',
      options: [
        '0.9 W ~ 1.8 W',
        '1.35 W ~ 2.7 W',
        '1.5 W ~ 3.0 W',
        '0.45 W ~ 2.7 W'
      ],
      answer: 1,
      demoText: '演示：总功率 P总 = U·I → 最小 Pmin = 4.5×0.3 = 1.35 W，最大 Pmax = 4.5×0.6 = 2.7 W！',
      steps: [
        { tag: '1. 选公式', focus: 'wire', text: '电源电压 U = 4.5V 恒定，求电路总功率最简单用 P总 = U · I！' },
        { tag: '2. 求最小', focus: 'current', text: '当 Imin = 0.3A 时，总功率最小：Pmin = 4.5V × 0.3A = 1.35 W。' },
        { tag: '3. 求最大', focus: 'meter', text: '当 Imax = 0.6A 时，总功率最大：Pmax = 4.5V × 0.6A = 2.70 W。' },
        { tag: '4. 定结论', focus: 'resistor', text: '总功率变化范围是 1.35 W ~ 2.7 W！选 B。' }
      ]
    },
    {
      id: 'pq5_3', level: 5, diagram: 'bulbs-parallel',
      title: '电源电压 6V，R₁ = 15Ω 与滑变 Rₚ（50Ω 2A）并联，干路电流表量程 0~0.6A。为保证安全，电路消耗的最大总功率与最小总功率分别是（ ）',
      options: [
        '3.6 W，3.12 W',
        '3.6 W，2.4 W',
        '1.2 W，0.72 W',
        '7.2 W，3.6 W'
      ],
      answer: 0,
      demoText: '演示：最大电流 0.6A → Pmax = 6×0.6 = 3.6W；Rₚ最大 50Ω 时 I总 = 0.4+0.12 = 0.52A → Pmin = 6×0.52 = 3.12W！',
      steps: [
        { tag: '1. 求最大', focus: 'current', text: '干路电流表最大允许 Imax = 0.6A → Pmax = U · Imax = 6V × 0.6A = 3.6 W。' },
        { tag: '2. 算支路', focus: 'resistor', text: 'R₁ 支路电流恒定 I₁ = 6/15 = 0.4A；滑变最大 50Ω 时，Iₚmin = 6/50 = 0.12A。' },
        { tag: '3. 求最小', focus: 'wire', text: '最小干路电流 Imin = 0.4 + 0.12 = 0.52A → Pmin = 6V × 0.52A = 3.12 W。' },
        { tag: '4. 定结论', focus: 'meter', text: '最大总功率 3.6 W，最小总功率 3.12 W！选 A。' }
      ]
    }
  ];

  const state = {
    mode: 'levels', // 'levels' | 'wrongbook'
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

  function renderMiniDiagram(q) {
    const focus = state.showWalkthrough ? q.steps[state.wtStep].focus : null;
    const demo = state.demoActive;
    const hiWire = focus === 'wire' ? '#2563eb' : '#334155';
    const hiRes = focus === 'resistor' ? '#dc2626' : '#7c3aed';
    const hiMeter = focus === 'meter' ? '#dc2626' : '#ea580c';

    if (q.diagram === 'kwh-meter') {
      return `
        <svg viewBox="0 0 340 190" aria-label="电能表原理微图">
          <rect x="45" y="14" width="250" height="162" rx="14" fill="#ffffff" stroke="${hiWire}" stroke-width="2.5"/>
          <rect x="75" y="28" width="190" height="32" rx="6" fill="#0f172a"/>
          <text x="170" y="49" text-anchor="middle" font-size="14" font-weight="800" font-family="Consolas,monospace" fill="#38bdf8">${demo ? '0012.1 kW·h' : '0012.0 kW·h'}</text>
          <g transform="translate(115, 96)">
            <circle cx="0" cy="0" r="18" fill="#ecfdf5" stroke="#059669" stroke-width="2.5"/>
            <g class="wheel-spin" style="--wheel-dur:${demo ? '0.45s' : '1.8s'}">
              <line x1="0" y1="-13" x2="0" y2="13" stroke="#059669" stroke-width="3"/>
              <circle cx="0" cy="-9" r="3" fill="#dc2626"/>
            </g>
          </g>
          <text x="148" y="92" font-size="11" font-weight="800" fill="${hiMeter}">${demo ? '转过 300 r → 0.1度' : '3000 r/(kW·h)'}</text>
          <text x="148" y="109" font-size="10.5" font-weight="700" fill="#475569">220V 10(20)A</text>
          <rect x="75" y="132" width="190" height="28" rx="6" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.5"/>
          <text x="170" y="150" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1d4ed8">P = W / t · 1度 = 3.6×10⁶ J</text>
        </svg>
      `;
    }

    if (q.diagram === 'bulbs-series') {
      return `
        <svg viewBox="0 0 340 190" aria-label="两灯泡串联亮暗微图">
          <path d="M 40 75 L 40 48 L 300 48 L 300 155 L 40 155 L 40 120" fill="none" stroke="${hiWire}" stroke-width="3"/>
          <path d="M 40 75 L 40 48 L 300 48 L 300 155 L 40 155 L 40 120" class="current-particles" style="--flow-dur:1.1s"/>
          <rect x="24" y="75" width="32" height="45" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
          <text x="40" y="102" text-anchor="middle" font-size="10" font-weight="800" fill="#ea580c">电源</text>
          ${demo ? `<circle cx="128" cy="48" r="28" fill="#fde047" opacity="0.65"/>` : ''}
          <circle cx="128" cy="48" r="18" fill="#fde047" stroke="${hiRes}" stroke-width="2.5"/>
          <text x="128" y="52" text-anchor="middle" font-size="10.5" font-weight="800">L₁</text>
          <text x="128" y="84" text-anchor="middle" font-size="10" font-weight="800" fill="#059669">${demo ? 'R₁=12Ω 更亮!' : '6V 3W'}</text>
          <circle cx="235" cy="48" r="18" fill="#fef9c3" stroke="#eab308" stroke-width="2.5"/>
          <text x="235" y="52" text-anchor="middle" font-size="10.5" font-weight="800">L₂</text>
          <text x="235" y="84" text-anchor="middle" font-size="10" font-weight="800" fill="#64748b">${demo ? 'R₂=6Ω 较暗' : '6V 6W'}</text>
          <text x="170" y="138" text-anchor="middle" font-size="11" font-weight="800" fill="${hiMeter}">串联 P = I²R → 电阻大者更亮</text>
        </svg>
      `;
    }

    if (q.diagram === 'bulbs-parallel') {
      return `
        <svg viewBox="0 0 340 190" aria-label="并联功率对比微图">
          <path d="M 40 75 L 40 40 L 300 40 L 300 158 L 40 158 L 40 120" fill="none" stroke="${hiWire}" stroke-width="3"/>
          <path d="M 96 40 L 96 112 L 248 112 L 248 40" fill="none" stroke="${hiWire}" stroke-width="3"/>
          <path d="M 96 40 L 248 40" class="current-particles" style="--flow-dur:1.3s"/>
          <path d="M 96 112 L 248 112" class="current-particles" style="--flow-dur:0.65s"/>
          <rect x="24" y="75" width="32" height="45" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
          <text x="40" y="102" text-anchor="middle" font-size="10" font-weight="800" fill="#ea580c">电源</text>
          <circle cx="172" cy="40" r="16" fill="#fef9c3" stroke="#eab308" stroke-width="2.5"/>
          <text x="172" y="44" text-anchor="middle" font-size="10" font-weight="800">甲/R₁</text>
          ${demo ? `<circle cx="172" cy="112" r="24" fill="#fde047" opacity="0.6"/>` : ''}
          <circle cx="172" cy="112" r="16" fill="#fde047" stroke="${hiRes}" stroke-width="2.5"/>
          <text x="172" y="116" text-anchor="middle" font-size="10" font-weight="800">乙/Rₚ</text>
          <text x="172" y="146" text-anchor="middle" font-size="10.5" font-weight="800" fill="#059669">并联等压 P = U²/R → 电阻小者功率大</text>
        </svg>
      `;
    }

    if (q.diagram === 'rice-cooker') {
      return `
        <svg viewBox="0 0 340 190" aria-label="电饭锅多档位微图">
          <path d="M 40 75 L 40 48 L 300 48 L 300 158 L 40 158 L 40 120" fill="none" stroke="${hiWire}" stroke-width="3"/>
          <path d="M 184 48 L 184 108 L 270 108 L 270 48" fill="none" stroke="${demo ? '#dc2626' : '#94a3b8'}" stroke-width="2.5"/>
          <path d="M 40 75 L 40 48 L 300 48 L 300 158 L 40 158 L 40 120" class="current-particles" style="--flow-dur:${demo ? '0.55s' : '1.6s'}"/>
          <rect x="24" y="75" width="32" height="45" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
          <text x="40" y="102" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ea580c">220V</text>
          <rect x="86" y="34" width="64" height="28" rx="5" fill="${demo ? '#fee2e2' : '#ede9fe'}" stroke="${demo ? '#dc2626' : '#7c3aed'}" stroke-width="2.5"/>
          <text x="118" y="52" text-anchor="middle" font-size="10.5" font-weight="800" fill="${demo ? '#b91c1c' : '#5b21b6'}">R₁=44Ω</text>
          <rect x="196" y="34" width="66" height="28" rx="5" fill="${demo ? '#f1f5f9' : '#ddd6fe'}" stroke="${demo ? '#94a3b8' : hiRes}" stroke-width="2.5"/>
          <text x="229" y="52" text-anchor="middle" font-size="10.5" font-weight="800" fill="${demo ? '#94a3b8' : '#5b21b6'}">R₂=176Ω</text>
          <text x="227" y="124" text-anchor="middle" font-size="10.5" font-weight="800" fill="${demo ? '#dc2626' : '#475569'}">${demo ? 'S₂闭合→加热(1100W)' : 'S₂断开→保温(220W)'}</text>
        </svg>
      `;
    }

    if (q.diagram === 'joule-flask') {
      return `
        <svg viewBox="0 0 340 190" aria-label="焦耳定律双烧瓶微图">
          <path d="M 35 140 L 305 140" class="current-particles" style="--flow-dur:${demo ? '0.45s' : '1.3s'}"/>
          <rect x="52" y="64" width="84" height="66" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>
          <text x="94" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">R₁=5Ω</text>
          <rect x="148" y="40" width="12" height="88" rx="4" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
          <rect x="150" y="${demo ? 76 : 102}" width="8" height="${demo ? 50 : 24}" rx="3" fill="#ef4444"/>
          <rect x="192" y="64" width="84" height="66" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2.5"/>
          <text x="234" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#b91c1c">R₂=10Ω</text>
          <rect x="288" y="40" width="12" height="88" rx="4" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
          <rect x="290" y="${demo ? 46 : 82}" width="8" height="${demo ? 80 : 44}" rx="3" fill="#dc2626"/>
          <text x="170" y="172" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">${demo ? '电流变2倍 → Q=I²Rt 产热变4倍！' : '串联控 I、t 相同：Q₂ = 2Q₁'}</text>
        </svg>
      `;
    }

    if (q.diagram === 'power-curve') {
      return `
        <svg viewBox="0 0 320 190" aria-label="滑变最大功率抛物线微图">
          <line x1="45" y1="158" x2="292" y2="158" stroke="#334155" stroke-width="2"/>
          <line x1="45" y1="158" x2="45" y2="20" stroke="#334155" stroke-width="2"/>
          <text x="292" y="174" text-anchor="end" font-size="10.5" font-weight="800" fill="#7c3aed">Rₚ/Ω</text>
          <text x="45" y="14" text-anchor="middle" font-size="10.5" font-weight="800" fill="#059669">P/W</text>
          <!-- 抛物线 -->
          <path d="M 45 158 Q 115 44 155 62 T 285 124" fill="none" stroke="#059669" stroke-width="3"/>
          <line x1="128" y1="158" x2="128" y2="62" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 3"/>
          <circle cx="128" cy="62" r="6" fill="#dc2626" stroke="#fff" stroke-width="2"/>
          <rect x="138" y="42" width="136" height="22" rx="6" fill="#ffffff" stroke="#fecaca" stroke-width="1"/>
          <text x="206" y="57" text-anchor="middle" font-size="10" font-weight="800" fill="#dc2626">${demo ? '峰值 Rₚ=R₀=6Ω (1.5W)' : '滑变自身功率 Pₚ 曲线'}</text>
        </svg>
      `;
    }

    // 默认：伏安法测小灯泡功率微图
    return `
      <svg viewBox="0 0 340 190" aria-label="伏安法测小灯泡功率微图">
        <path d="M 40 75 L 40 48 L 300 48 L 300 158 L 40 158 L 40 120" fill="none" stroke="${hiWire}" stroke-width="3"/>
        <path d="M 40 75 L 40 48 L 300 48 L 300 158 L 40 158 L 40 120" class="current-particles" style="--flow-dur:1.0s"/>
        <rect x="24" y="75" width="32" height="45" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
        <circle cx="118" cy="48" r="17" fill="${demo ? '#fde047' : '#fef9c3'}" stroke="#ca8a04" stroke-width="2.5"/>
        <text x="118" y="52" text-anchor="middle" font-size="10.5" font-weight="800">L</text>
        <path d="M 84 48 L 84 114 L 152 114 L 152 48" fill="none" stroke="${hiMeter}" stroke-width="2" stroke-dasharray="4 3"/>
        <circle cx="118" cy="114" r="17" fill="#fff7ed" stroke="${hiMeter}" stroke-width="2.5"/>
        <text x="118" y="118" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ea580c">${demo ? '2.5V' : 'V'}</text>
        <rect x="192" y="34" width="70" height="28" rx="5" fill="#ddd6fe" stroke="${hiRes}" stroke-width="2.5"/>
        <text x="227" y="52" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">${demo ? 'Rₚ调小' : '滑变Rₚ'}</text>
        <circle cx="300" cy="105" r="16" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>
        <text x="300" y="109" text-anchor="middle" font-size="10.5" font-weight="800" fill="#2563eb">A</text>
      </svg>
    `;
  }

  function levelStarsText(levelId) {
    const qs = QUESTIONS.filter(function (q) { return q.level === levelId; });
    const done = qs.filter(function (q) { return app.progress.solvedIds.includes(q.id); }).length;
    return '★'.repeat(done) + '☆'.repeat(qs.length - done);
  }

  function render() {
    const container = document.getElementById('view-p-quiz');
    if (!container) return;

    const pool = getActivePool();
    if (state.qIndex >= pool.length) state.qIndex = 0;
    const q = pool[state.qIndex];
    const wrongCount = QUESTIONS.filter(function (item) { return app.progress.wrongIds.includes(item.id); }).length;

    container.innerHTML = `
      <div class="level-grid" style="grid-template-columns: repeat(5, 1fr);">
        ${LEVELS.map(function (lv) {
          const active = state.mode === 'levels' && state.level === lv.id;
          return `
            <button class="level-card ${active ? 'active' : ''}" data-pq-level="${lv.id}">
              <div style="font-size:0.86rem; font-weight:800; color:var(--text-main);">${lv.title}</div>
              <div style="font-size:0.74rem; color:var(--text-soft);">${lv.desc}</div>
              <div class="level-stars">${levelStarsText(lv.id)}</div>
            </button>
          `;
        }).join('')}
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:8px;">
        <div class="segmented">
          <button class="seg-btn ${state.mode === 'levels' ? 'active' : ''}" data-pq-mode="levels">按关卡闯关</button>
          <button class="seg-btn ${state.mode === 'wrongbook' ? 'active' : ''}" data-pq-mode="wrongbook">本专题错题本 (${wrongCount})</button>
        </div>
        ${pool.length > 0 ? `<span style="font-size:0.85rem; font-weight:700; color:var(--text-soft);">当前进度：第 ${state.qIndex + 1} / ${pool.length} 题</span>` : ''}
      </div>

      ${!q ? `
        <div class="card" style="text-align:center; padding:36px 20px;">
          <h2 style="margin:0 0 8px; color:var(--color-success);">电功率错题本已清空！</h2>
          <p style="color:var(--text-soft); margin:0 0 16px;">去挑战全部 5 个关卡收集满 15 颗星吧！</p>
          <button class="btn btn-primary" data-pq-mode="levels">返回关卡闯关</button>
        </div>
      ` : `
        <div class="grid-2">
          <div class="card">
            <div class="card-header">
              <h2 class="card-title">
                ${app.progress.solvedIds.includes(q.id) ? '<span style="color:#f59e0b;">★</span>' : ''}
                题目 ${state.qIndex + 1}
              </h2>
              <div style="display:flex; gap:6px;">
                <button class="btn btn-sm" data-pq-nav="prev" ${state.qIndex === 0 ? 'disabled' : ''}>← 上一题</button>
                <button class="btn btn-sm btn-primary" data-pq-nav="next" ${state.qIndex >= pool.length - 1 ? 'disabled' : ''}>下一题 →</button>
              </div>
            </div>

            <div style="font-size:1.02rem; font-weight:700; color:var(--text-main); line-height:1.6;">${q.title}</div>

            <div class="option-list">
              ${q.options.map(function (opt, idx) {
                const letters = ['A', 'B', 'C', 'D'];
                let cls = '';
                if (state.selectedOpt !== null) {
                  if (idx === q.answer) cls = 'correct';
                  else if (idx === state.selectedOpt) cls = 'wrong';
                }
                return `
                  <button class="option-btn ${cls}" data-pq-opt="${idx}" ${state.selectedOpt !== null ? 'disabled' : ''}>
                    <span class="opt-key">${letters[idx]}</span>
                    <span>${opt}</span>
                  </button>
                `;
              }).join('')}
            </div>

            ${state.selectedOpt !== null ? `
              <div class="callout ${state.selectedOpt === q.answer ? 'callout-success' : 'callout-warn'}">
                <strong>${state.selectedOpt === q.answer ? '回答正确！获得 1 颗星 ★' : '答错了，已加入本专题错题本！看看下面的 4 步可视化拆解：'}</strong>
              </div>
            ` : ''}

            <div style="display:flex; gap:8px; margin-top:12px; flex-wrap:wrap;">
              <button class="btn btn-sm" data-pq-act="toggle-wt">${state.showWalkthrough ? '收起分步思路' : '查看 4 步可视化解题思路'}</button>
              ${state.selectedOpt !== null ? `<button class="btn btn-sm" data-pq-act="retry">重做此题</button>` : ''}
            </div>

            ${state.showWalkthrough ? `
              <div class="walkthrough-box">
                <div style="font-size:0.84rem; font-weight:800; margin-bottom:8px; color:var(--text-main);">点击每一步，配套电路图会同步高亮对应的分析区域：</div>
                <div class="walkthrough-steps">
                  ${q.steps.map(function (st, i) {
                    return `<button class="wt-step-btn ${state.wtStep === i ? 'active' : ''}" data-pq-wt="${i}">${st.tag}</button>`;
                  }).join('')}
                </div>
                <div class="wt-content">
                  <span class="wt-badge">${q.steps[state.wtStep].tag}</span>
                  ${q.steps[state.wtStep].text}
                </div>
              </div>
            ` : ''}
          </div>

          <div class="card">
            <div class="card-header">
              <h2 class="card-title">配套示意图与动态验证</h2>
              <button class="btn btn-sm ${state.demoActive ? 'btn-orange' : 'btn-primary'}" data-pq-act="toggle-demo">
                ${state.demoActive ? '↺ 恢复初始状态' : '▶ 在电路上动态演示'}
              </button>
            </div>
            <div class="svg-stage">${renderMiniDiagram(q)}</div>
            ${state.demoActive
              ? `<div class="callout callout-orange"><strong>动态验证中：</strong>${q.demoText}</div>`
              : `<div class="callout"><strong>学习小技巧：</strong>电功率题最容易把“额定功率”和“实际功率”混为一谈，点击上方「▶ 在电路上动态演示」亲眼验证！</div>`
            }
          </div>
        </div>
      `}
    `;

    bindEvents(container);
  }

  function bindEvents(container) {
    container.querySelectorAll('[data-pq-level]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.mode = 'levels';
        state.level = parseInt(btn.getAttribute('data-pq-level'), 10);
        state.qIndex = 0; state.selectedOpt = null; state.showWalkthrough = false; state.wtStep = 0; state.demoActive = false;
        render();
      });
    });
    container.querySelectorAll('[data-pq-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.mode = btn.getAttribute('data-pq-mode');
        state.qIndex = 0; state.selectedOpt = null; state.showWalkthrough = false; state.wtStep = 0; state.demoActive = false;
        render();
      });
    });
    container.querySelectorAll('[data-pq-opt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const q = getActivePool()[state.qIndex];
        if (!q) return;
        const chosen = parseInt(btn.getAttribute('data-pq-opt'), 10);
        state.selectedOpt = chosen;
        const ok = chosen === q.answer;
        app.recordAnswer(q.id, ok);
        if (!ok) { state.showWalkthrough = true; state.wtStep = 0; }
        render();
      });
    });
    container.querySelectorAll('[data-pq-nav]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const dir = btn.getAttribute('data-pq-nav');
        const pool = getActivePool();
        if (dir === 'prev' && state.qIndex > 0) state.qIndex -= 1;
        if (dir === 'next' && state.qIndex < pool.length - 1) state.qIndex += 1;
        state.selectedOpt = null; state.showWalkthrough = false; state.wtStep = 0; state.demoActive = false;
        render();
      });
    });
    container.querySelectorAll('[data-pq-wt]').forEach(function (btn) {
      btn.addEventListener('click', function () { state.wtStep = parseInt(btn.getAttribute('data-pq-wt'), 10); render(); });
    });
    container.querySelectorAll('[data-pq-act]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const act = btn.getAttribute('data-pq-act');
        if (act === 'toggle-wt') { state.showWalkthrough = !state.showWalkthrough; render(); }
        else if (act === 'toggle-demo') { state.demoActive = !state.demoActive; render(); }
        else if (act === 'retry') { state.selectedOpt = null; state.demoActive = false; render(); }
      });
    });
  }

  app.initPowerQuiz = function () { render(); };
  app.resetPowerQuizView = function () {
    state.selectedOpt = null; state.showWalkthrough = false; state.wtStep = 0; state.demoActive = false;
    render();
  };
  app.openPowerQuiz = function (opts) {
    const o = opts || {};
    state.mode = o.mode || 'levels';
    if (typeof o.level === 'number') state.level = o.level;
    state.qIndex = typeof o.qIndex === 'number' ? o.qIndex : 0;
    state.selectedOpt = null; state.showWalkthrough = false; state.wtStep = 0; state.demoActive = false;
    render();
  };
})(window.OhmLab);
