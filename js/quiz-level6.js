/* ==========================================================================
   第 6 关：真题拓展 — 完整收录 3 页九年级动态电路专题试卷全部 19 题及还原配图
   - P91（第1~6题）：类型一 两表一器变化
   - P92（第7~11题）：类型二 敏感电阻传感器 & 类型三 多开关改变电路状态
   - P90（第8~15题）：综合与拓展（含非线性曲线、电表互换、联动开关等）
   ========================================================================== */
window.OhmLab = window.OhmLab || {};

(function (app) {
  app.LEVEL6_QUESTIONS = [
    /* ==================== P91：类型一 两表一器变化 (1~6) ==================== */
    {
      id: 'p91_1', level: 6, diagram: 'p91_1',
      title: '【P91·第1题】如图所示电路，电源电压不变，灯泡 L 的电阻不变，当闭合开关，滑动变阻器的滑片 P 从右端向左端移动的过程中，电流表和电压表的示数变化情况是（ ）',
      options: [
        '电流表示数减小，电压表 V₁ 示数不变，电压表 V₂ 示数减小',
        '电流表示数增大，电压表 V₁ 示数不变，电压表 V₂ 示数减小',
        '电流表示数减小，电压表 V₁ 示数增大，电压表 V₂ 示数增大',
        '电流表示数减小，电压表 V₁ 示数减小，电压表 V₂ 示数增大'
      ],
      answer: 1,
      demoText: '演示：滑片 P 从右向左移 → R 接入阻值变小 → 电流加快（A增大），V₁ 测电源不变，V₂ 测 R 分压减小！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: '滑动变阻器 R 与灯泡 L 串联；V₁ 测电源总电压，V₂ 测滑动变阻器 R 两端电压，A 测总电流。' },
        { tag: '2. 看电阻', focus: 'resistor', text: '滑片 P 从右端向左端移动，接入电路的电阻丝变短 → R 变小 → 总电阻变小。' },
        { tag: '3. 推电流', focus: 'current', text: '电源电压不变，总电阻变小 → 电流表 A 示数增大。' },
        { tag: '4. 定结论', focus: 'meter', text: 'V₁ 测电源示数不变；灯泡电压 U_L = I·R_L 增大，故 V₂ = U − U_L 减小！选 B。' }
      ]
    },
    {
      id: 'p91_2', level: 6, diagram: 'p91_2',
      title: '【P91·第2题】如图所示，电源电压保持不变，闭合开关 S，当滑动变阻器的滑片 P 向左滑动时，则电压表、电流表示数变化情况是（ ）',
      options: [
        '电流表 A₁ 示数变小，电压表 V 示数不变',
        '电流表 A₁ 示数不变，电压表 V 示数变大',
        '电流表 A 示数变小，电压表 V 示数变大',
        '电流表 A 示数变大，电压表 V 示数变大'
      ],
      answer: 0,
      demoText: '演示：R₁ 与 R₂ 并联，滑片左移使 R₂ 接入变长（阻值变大）→ 下支路 A₁ 变小，电压表 V 测电源始终不变！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: 'R₁ 与滑动变阻器 R₂ 并联，V 测电源电压，A₁ 测 R₂ 支路电流，A 测干路电流。' },
        { tag: '2. 看电阻', focus: 'resistor', text: 'R₂ 右下接线柱接入，滑片 P 向左滑动，有效电阻丝变长 → R₂ 阻值变大。' },
        { tag: '3. 推电流', focus: 'current', text: '并联各支路电压恒等于电源电压，R₂ 变大 → A₁ = U / R₂ 示数变小，干路 A 也变小。' },
        { tag: '4. 定结论', focus: 'meter', text: '电压表 V 测电源电压保持不变，A₁ 示数变小！选 A。' }
      ]
    },
    {
      id: 'p91_3', level: 6, diagram: 'p91_3',
      title: '【P91·第3题】在如图所示的电路中，电源两端的电压保持不变，闭合开关 S，在滑动变阻器的滑片 P 向右滑动的过程中，电压表、电流表示数的变化情况是（ ）',
      options: [
        '电压表、电流表示数均变大',
        '电压表、电流表示数均变小',
        '电压表示数变大，电流表示数变小',
        '电压表示数变小，电流表示数变大'
      ],
      answer: 2,
      demoText: '演示：滑片 P 向右滑动 → 接入电阻丝变长 → 电流粒子变慢（A变小），滑变两端电压升高（V变大）！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: '定值电阻 R₀ 与滑动变阻器串联，电压表并联在滑动变阻器两端，电流表测总电流。' },
        { tag: '2. 看电阻', focus: 'resistor', text: '滑片 P 向右滑动，接入电阻丝变长 → 变阻器阻值变大 → 总电阻变大。' },
        { tag: '3. 推电流', focus: 'current', text: '电源电压不变，总电阻变大 → 电流表示数变小。' },
        { tag: '4. 定结论', focus: 'meter', text: '串联“大阻分大压”，变阻器阻值变大，其两端电压表示数变大！选 C。' }
      ]
    },
    {
      id: 'p91_4', level: 6, diagram: 'p91_4',
      title: '【P91·第4题】在如图所示的电路中，电源电压不变，当 S 闭合，滑动变阻器的滑片由左向右滑动时，三个电表示数的变化情况是（ ）',
      options: [
        'A 增大，V₁ 增大，V₂ 减小',
        'A 减小，V₁ 减小，V₂ 增大',
        'A 不变，V₁ 不变，V₂ 增大',
        'A 不变，V₁ 不变，V₂ 不变'
      ],
      answer: 2,
      demoText: '演示：电压表相当于断路，滑片 P 右移不改变总电阻！电流速度不变（A不变），V₁不变，但 V₂ 圈住的电阻丝变长（V₂增大）！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: '陷阱识别！电压表内阻极大相当于断路，所以电流只能流过 R₂ 的全部电阻丝，R₁ 与 R₂(全) 串联。' },
        { tag: '2. 看电阻', focus: 'resistor', text: '滑片 P 向右滑动时，电路总电阻 R₁ + R₂(全) 完全不变！' },
        { tag: '3. 推电流', focus: 'current', text: '总电阻不变 → 电流表 A 示数不变，测电源的 V₁ 示数也不变。' },
        { tag: '4. 定结论', focus: 'meter', text: 'V₂ 测滑片左侧电阻丝电压 U₂ = I·R左，滑片右移使 R左 变长，故 V₂ 增大！选 C。' }
      ]
    },
    {
      id: 'p91_5', level: 6, diagram: 'p91_5',
      title: '【P91·第5题】如图是测定油箱内油量的装置，R 是滑动变阻器电阻片，滑片跟滑杆连接。要求：当油箱内油量减少时，油量表示数随之减小；当油量为零时，油量表零刻度与电表零刻度刚好重合。可以实现上述要求的是（ ）',
      options: [
        'A 图：电流表串联在电路中（油空时仍有微弱电流）',
        'B 图：电压表并联在保护电阻 R₀ 两端（油空时 U₀ 不为 0）',
        'C 图：电压表测滑变 R 上端与滑片间电阻（油空时滑片在最上端，V=0）',
        'D 图：电流表串联且油少时 R 变小（油少示数反而变大）'
      ],
      answer: 2,
      demoText: '演示 C 图：油量减少 → 浮标下降 → 滑片上移 → 电压表所测电阻段缩短 → 油量为零时滑片顶到最上端，V 示数刚好归零！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: '关键条件有两个：① 油量减少 → 示数减小；② 油量为 0 → 电表示数刚好为 0！' },
        { tag: '2. 看电阻', focus: 'resistor', text: 'A、B 图中油量为 0 时电路仍通电，电流表和 R₀ 的电压表都不可能为 0，直接排除！' },
        { tag: '3. 推电流', focus: 'current', text: 'C 图中 R 全部接入电路，电流恒定不变，电压表接在滑片与电阻片上端之间。' },
        { tag: '4. 定结论', focus: 'meter', text: '油量减少→浮标下沉→滑片上移→V 测得电阻段变短，油空时滑片到顶，V 示数刚好为 0！选 C。' }
      ]
    },
    {
      id: 'p91_6', level: 6, diagram: 'p91_6',
      title: '【P91·第6题】如图所示，将定值电阻 R₁ 与滑动变阻器 R₂ 接入电源电压不变的电路中，闭合开关 S，各表均有一定示数，滑动变阻器的滑片向右滑动到某一位置，电压表 V₁、V₂ 示数的变化量分别为 ΔU₁、ΔU₂。下列说法正确的是（ ）',
      options: [
        'V₁ 示数变大，V₂ 示数不变',
        'V₁ 示数变大，ΔU₁ > ΔU₂',
        'V₂ 示数变小，V₂ 示数和电流表示数之比不变',
        'V₂ 示数变大，V₂ 示数和电流表示数之比变大'
      ],
      answer: 3,
      demoText: '演示：滑片右移 → R₂ 变大 → 电流变小、V₁ 变小、V₂ 变大；且 V₂/A = R₂ 随滑片右移而变大！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: 'R₁ 与 R₂ 串联，V₁ 测定值电阻 R₁，V₂ 测滑动变阻器 R₂，A 测总电流。' },
        { tag: '2. 看电阻', focus: 'resistor', text: '滑片向右滑动，R₂ 接入电阻丝变长 → R₂ 阻值变大 → 总电阻变大。' },
        { tag: '3. 推电流', focus: 'current', text: '电流 A 变小 → V₁ = I·R₁ 变小 → V₂ = U − V₁ 变大；且因为 U₁ + U₂ 恒定，恒有 ΔU₁ = ΔU₂。' },
        { tag: '4. 定结论', focus: 'meter', text: 'V₂ 与 A 的比值就是 R₂ 的阻值，R₂ 变大所以该比值变大！选 D。' }
      ]
    },

    /* ==================== P92：类型二 敏感电阻 & 类型三 多开关 (7~11) ==================== */
    {
      id: 'p92_7', level: 6, diagram: 'p92_7',
      title: '【P92·第7题】如图甲所示是高铁上烟雾报警器的简化原理图，其中电源电压保持不变，R₀ 为定值电阻，R 为光敏电阻，R 的阻值与光照强度的关系如图乙所示（光照越强阻值越小）。射向光敏电阻的激光被烟雾遮挡时，下列说法正确的是（ ）',
      options: [
        '光敏电阻 R 的阻值减小',
        '电流表的示数增大',
        '电压表的示数增大',
        '电压表的示数不变'
      ],
      answer: 2,
      demoText: '演示：烟雾遮挡激光 → 光照变弱 → R 阻值增大 → 电流粒子变慢（A减小），光敏电阻分压增大（V增大）！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: '定值电阻 R₀ 与光敏电阻 R 串联，电压表 V 测光敏电阻 R 两端电压，A 测电流。' },
        { tag: '2. 看电阻', focus: 'resistor', text: '由图乙可知光照越弱阻值越大，烟雾遮挡激光后光照减弱 → R 阻值增大。' },
        { tag: '3. 推电流', focus: 'current', text: '总电阻增大 → 电路电流 I 减小（电流表示数减小）。' },
        { tag: '4. 定结论', focus: 'meter', text: 'R₀ 分压减小，所以光敏电阻分压（电压表示数）增大！选 C。' }
      ]
    },
    {
      id: 'p92_8', level: 6, diagram: 'p92_8',
      title: '【P92·第8题】某款手持式电子测温仪如图甲，图乙是它工作的原理图，电源电压保持不变，R 是热敏电阻，定值电阻 R₀ 为保护电阻，显示仪并联在 R₀ 两端。测量体温时显示仪示数会随体温升高而变大，则下列分析正确的是（ ）',
      options: [
        '测温仪通过感知人体辐射出的紫外线测体温',
        '图乙中的显示仪是由电流表改装成的',
        '热敏电阻 R 的阻值随着温度的升高而减小',
        '将 R₀ 更换为阻值更小的电阻，测相同温度，显示仪示数变大'
      ],
      answer: 2,
      demoText: '演示：体温升高 → 显示仪（电压表测 R₀）示数变大 → 说明电流变大 → 必是热敏电阻 R 阻值减小！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: '显示仪并联在 R₀ 两端，因此是由“电压表”改装的（B 错）；测温仪感知的是红外线而非紫外线（A 错）。' },
        { tag: '2. 看电阻', focus: 'resistor', text: '体温升高时 U₀ 变大 → 说明电流 I = U₀ / R₀ 变大 → 电路总电阻变小 → 热敏电阻 R 变小！' },
        { tag: '3. 推电流', focus: 'current', text: '若将 R₀ 换成更小电阻，根据串联分压，R₀ 分到的电压反而变小（D 错）。' },
        { tag: '4. 定结论', focus: 'meter', text: '唯一正确的分析是：热敏电阻 R 的阻值随温度升高而减小！选 C。' }
      ]
    },
    {
      id: 'p92_9', level: 6, diagram: 'p92_9',
      title: '【P92·第9题】某兴趣小组为了研究电子温控装置，将热敏电阻 R₁、定值电阻 R₂ 以及电压表和电流表连入如图所示电路，热敏电阻的阻值随温度的升高而减小，闭合开关，当温度升高时，电压表和电流表的示数变化情况是（ ）',
      options: [
        '电流表和电压表示数均变大',
        '电流表和电压表示数的比值变小',
        '电流表示数变小，电压表示数变大',
        '电流表示数变大，电压表示数变小'
      ],
      answer: 3,
      demoText: '演示：温度升高 → R₁ 变小 → 电流加快（A变大），但 V 测的是变小的 R₁，分压反而减小（V变小）！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: 'R₁ 与 R₂ 串联，注意看清电压表 V 并联在热敏电阻 R₁ 两端，A 测总电流。' },
        { tag: '2. 看电阻', focus: 'resistor', text: '温度升高 → 热敏电阻 R₁ 阻值变小 → 总电阻变小。' },
        { tag: '3. 推电流', focus: 'current', text: '总电阻变小 → 电流表示数变大；电流与电压比值 I/U₁ = 1/R₁ 变大（B 错）。' },
        { tag: '4. 定结论', focus: 'meter', text: 'R₂ 分压变大，故 R₁ 分压（电压表示数）变小！选 D。' }
      ]
    },
    {
      id: 'p92_10', level: 6, diagram: 'p92_10',
      title: '【P92·第10题】如图所示电路，电源电压保持不变，滑动变阻器 R 的滑片 P 处于中间位置，随着开关 S₁、S₂、S₃ 的断开和闭合，电路的连接情况发生变化，下列说法正确的是（ ）',
      options: [
        '当 S₁ 断开，S₂、S₃ 闭合时，滑动变阻器和灯泡并联，电流表测干路电流',
        '当 S₁ 闭合，S₂、S₃ 断开时，滑动变阻器和灯泡串联，电流表测灯泡的电流',
        '当 S₁、S₃ 闭合，S₂ 断开时，滑动变阻器和灯泡并联，电流表测灯泡电流',
        '当 S₁、S₂、S₃ 同时闭合时，会造成电源短路，电流表会被烧坏'
      ],
      answer: 3,
      demoText: '演示：S₁、S₂、S₃ 全部闭合时，红色短路电流直接从正极经 S₁→S₂→S₃→A 冲回负极，烧毁电流表！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: '逐项排查开关组合：A 中 S₁ 断、S₂S₃ 合时，滑变被 S₃ 短路，只有灯泡工作（错）。' },
        { tag: '2. 看电阻', focus: 'resistor', text: 'B 中 S₁ 合、S₂S₃ 断时，只有灯泡 L 接入（错）；C 中 S₁S₃ 合、S₂ 断时，R 与 L 并联，但 A 在干路测总电流（错）。' },
        { tag: '3. 推电流', focus: 'current', text: '当 S₁、S₂、S₃ 同时闭合时，导线与闭合开关形成零电阻通路直接连电源两极。' },
        { tag: '4. 定结论', focus: 'meter', text: '造成电源短路，极大电流通过电流表 A 会将其烧坏！选 D。' }
      ]
    },
    {
      id: 'p92_11', level: 6, diagram: 'p92_11',
      title: '【P92·第11题】如图所示，电源电压不变，同时闭合开关 S、S₁，待电路稳定后再断开 S₁，则（ ）',
      options: [
        '电流表 A 的示数减小，电流表 A₁ 的示数不变，电压表 V 的示数不变',
        '电流表 A 的示数不变，电流表 A₁ 的示数增大，电压表 V 的示数减小',
        '电流表 A 的示数、电流表 A₁ 的示数、电压表 V 的示数均不变',
        '电流表 A 的示数、电流表 A₁ 的示数、电压表 V 的示数均增大'
      ],
      answer: 0,
      demoText: '演示：断开 S₁ 后，R₁ 支路断开熄灭，干路 A 示数减小；但 R₂ 支路 A₁ 与电源电压 V 均不受影响保持不变！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: 'S、S₁ 都闭合时，R₁ 与 R₂ 并联；A 测干路电流，A₁ 测 R₂ 支路电流，V 测电源电压。' },
        { tag: '2. 看电阻', focus: 'resistor', text: '断开 S₁ 后，R₁ 支路断开，电路只剩 R₂ 支路，并联支路减少，总电阻变大。' },
        { tag: '3. 推电流', focus: 'current', text: '干路电流 A = I₁ + I₂ 变为只有 I₂，所以 A 示数减小；而 R₂ 支路电压电阻均不变，A₁ 不变。' },
        { tag: '4. 定结论', focus: 'meter', text: 'V 测电源电压始终不变，所以 A 减小、A₁ 不变、V 不变！选 A。' }
      ]
    },

    /* ==================== P90：综合与拓展 (8~15) ==================== */
    {
      id: 'p90_8', level: 6, diagram: 'p90_8',
      title: '【P90·第8题】如图所示并联电路（L₁、L₂ 并联，A₁ 测干路，A₂ 测 L₂ 支路），闭合开关后两电流表指针偏转角度相同（分别对应 1.5A 和 0.3A），下列说法正确的是（ ）',
      options: [
        '此时 L₁ 和 L₂ 的电阻之比为 1:4',
        '若某时刻只有灯泡 L₁ 断路，A₁ 的示数变化 0.3A',
        '取下灯泡 L₂，电流表 A₁ 的示数变为 0',
        '若 L₁ 被短路，L₂ 会更亮'
      ],
      answer: 0,
      demoText: '演示：干路 A₁=1.5A，L₂ 支路 A₂=0.3A → 所以 L₁ 支路 I₁=1.2A → 并联反比得 R₁:R₂ = I₂:I₁ = 0.3:1.2 = 1:4！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: 'L₁ 与 L₂ 并联，A₁ 在干路示数大（用 0~3A 量程读 1.5A），A₂ 测 L₂ 支路（用 0~0.6A 量程读 0.3A）。' },
        { tag: '2. 看电阻', focus: 'resistor', text: '算出 L₁ 支路电流：I₁ = I总 − I₂ = 1.5A − 0.3A = 1.2A。' },
        { tag: '3. 推电流', focus: 'current', text: '并联电路各支路电压相等，电阻与电流成反比：R₁:R₂ = I₂:I₁ = 0.3A : 1.2A = 1:4！' },
        { tag: '4. 定结论', focus: 'meter', text: 'A 正确！（B 错：L₁ 断路变化 1.2A；C 错：A₁ 变为 1.2A；D 错：电源短路 L₂ 熄灭）。选 A。' }
      ]
    },
    {
      id: 'p90_9', level: 6, diagram: 'p90_9',
      title: '【P90·第9题】如图所示为某种灯泡的 I-U 关系图像（U=1V 时 I=0.2A，U=3V 时 I=0.4A）。若有 6 只这种灯泡串联接在 6V 电源上，通过灯泡的电流为____；若把一只这种灯泡与一电阻并联接在 3V 电源上，总电流为 0.6A，则该电阻阻值为____。（ ）',
      options: [
        '0.2 A，15 Ω',
        '0.2 A，7.5 Ω',
        '0.4 A，15 Ω',
        '0.5 A，10 Ω'
      ],
      answer: 0,
      demoText: '演示：① 6只串联接 6V → 每只分 1V → 查曲线得 I=0.2A；② 并联接 3V → 查曲线 I_L=0.4A → I_R=0.2A → R=15Ω！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: '第一问：6 只相同灯泡串联在 6V 电源上，每只分压 U = 6V / 6 = 1V。' },
        { tag: '2. 看电阻', focus: 'resistor', text: '从非线性 I-U 曲线上直接查得：U = 1V 时，I = 0.2 A！' },
        { tag: '3. 推电流', focus: 'current', text: '第二问：灯泡与电阻并联接 3V，查曲线 U=3V 时 I_L = 0.4A，故电阻支路 I_R = 0.6A − 0.4A = 0.2A。' },
        { tag: '4. 定结论', focus: 'meter', text: '电阻 R = U / I_R = 3V / 0.2A = 15 Ω！两空为 0.2 A、15 Ω，选 A。' }
      ]
    },
    {
      id: 'p90_10', level: 6, diagram: 'p90_10',
      title: '【P90·第10题】如图所示，a、b、c 分别是三只电表，R₁ = 10Ω，R₂ = 20Ω，电源电压恒为 12V，闭合开关 S。当 a、b 为电流表、c 为电压表时，a 的示数为____；当 a、b 为电压表、c 为电流表时，b 的示数为____。（ ）',
      options: [
        '0.6 A，8 V',
        '1.2 A，4 V',
        '1.8 A，8 V',
        '0.6 A，4 V'
      ],
      answer: 0,
      demoText: '演示：态1（a、b为A表）R₁∥R₂，a 测 R₂ 支路得 12/20=0.6A；态2（a、b为V表）R₁串R₂，b 测 R₂ 分压得 8V！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: '态1（a、b 为电流表，c 为电压表）：R₁ 与 R₂ 并联，a 串联在 R₂ 支路中，b 测干路。' },
        { tag: '2. 看电阻', focus: 'resistor', text: '态1 中 a 的示数 I_a = U / R₂ = 12V / 20Ω = 0.6 A。' },
        { tag: '3. 推电流', focus: 'current', text: '态2（a、b 为电压表，c 为电流表）：R₁ 与 R₂ 串联，总电阻 30Ω，电流 I = 12V / 30Ω = 0.4 A。' },
        { tag: '4. 定结论', focus: 'meter', text: '态2 中 b 并联在 R₂ 两端，U_b = I·R₂ = 0.4A × 20Ω = 8 V！选 A。' }
      ]
    },
    {
      id: 'p90_11', level: 6, diagram: 'p90_11',
      title: '【P90·第11题】如图，电源电压不变，S₁、S₂ 是联动开关，R₁ = 8Ω。两开关同时处于某状态时，R₃ 电压为 2V；同时处于另一状态时，电流表示数为 1A，R₂ 电流为 0.5A。则电源电压、R₂、R₃ 分别为（ ）',
      options: [
        '4 V，8 Ω，8 Ω',
        '4 V，4 Ω，8 Ω',
        '6 V，8 Ω，4 Ω',
        '8 V，16 Ω，8 Ω'
      ],
      answer: 0,
      demoText: '演示：S₁S₂ 闭合时 R₃ 被短路，R₁∥R₂，I₁=0.5A → U=4V、R₂=8Ω；断开时 R₁串R₃ 且 U₃=2V=U/2 → R₃=8Ω！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: 'S₁、S₂ 闭合时：R₃ 被 S₂ 短路，R₁ 与 R₂ 并联；S₁、S₂ 断开时：R₁ 与 R₃ 串联（R₂ 不接入）。' },
        { tag: '2. 看电阻', focus: 'resistor', text: '闭合并联时干路 I=1A、I₂=0.5A → 则 I₁ = 1−0.5 = 0.5A → 电源电压 U = I₁·R₁ = 0.5×8 = 4 V！' },
        { tag: '3. 推电流', focus: 'current', text: '由 U = 4V、I₂ = 0.5A 得：R₂ = 4V / 0.5A = 8 Ω。' },
        { tag: '4. 定结论', focus: 'meter', text: '断开串联时 U₃ = 2V，则 U₁ = 4−2 = 2V，串联等压即等阻，故 R₃ = R₁ = 8 Ω！选 A。' }
      ]
    },
    {
      id: 'p90_12', level: 6, diagram: 'p90_12',
      title: '【P90·第12题】如图所示的电路中，电源电压不变，将滑片 P 向左移动的过程中（R₂ 右端接入），示数始终不变的电表是____；电压表 V 示数与电流表 A 示数的比值将____。（ ）',
      options: [
        'V 和 A₁，变大',
        'V 和 A₁，变小',
        '只有 V，变大',
        'V 和 A，不变'
      ],
      answer: 0,
      demoText: '演示：R₁ 与 R₂ 并联，滑片左移使 R₂ 阻值变大 → A₁ 和 V 纹丝不动，干路 A 变小 → 比值 V/A（即总电阻）变大！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: 'R₁ 与滑动变阻器 R₂ 并联；V 测电源电压，A₁ 测 R₁ 支路，A 测干路电流。' },
        { tag: '2. 看电阻', focus: 'resistor', text: '并联各支路互不影响，所以电源电压 V 和定值支路 A₁ 的示数始终不变！' },
        { tag: '3. 推电流', focus: 'current', text: 'R₂ 右端接入，滑片 P 左移使有效长度变长 → R₂ 变大 → I₂ 变小 → 干路电流 A 变小。' },
        { tag: '4. 定结论', focus: 'meter', text: 'V 不变、A 变小，所以比值 V / A（等于电路总电阻）变大！选 A。' }
      ]
    },
    {
      id: 'p90_13', level: 6, diagram: 'p90_13',
      title: '【P90·第13题】在如图所示的电路中，电源电压保持不变，开关 S₁ 闭合，如果 S₂ 从断开到闭合，则电流表 A 的示数、电压表 V 的示数以及灯泡 L₁ 的亮度变化分别是（ ）',
      options: [
        '变大，变大，变亮',
        '变小，变小，变暗',
        '变大，不变，不变',
        '不变，变大，变亮'
      ],
      answer: 0,
      demoText: '演示：S₂ 闭合后直接将 L₂ 短路！总电阻变小 → 电流表 A 变大，L₁ 独享电源电压（V变大），L₁ 明显变亮！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: 'S₂ 断开时 L₁ 与 L₂ 串联，V 测 L₁；S₂ 并联在 L₂ 两端。' },
        { tag: '2. 看电阻', focus: 'resistor', text: 'S₂ 闭合后 L₂ 被短路，电路只剩 L₁ 接入，总电阻变小。' },
        { tag: '3. 推电流', focus: 'current', text: '总电阻变小 → 电流表 A 示数变大。' },
        { tag: '4. 定结论', focus: 'meter', text: 'L₁ 两端电压由部分分压升至电源电压（V 变大），功率增大，L₁ 变亮！选 A。' }
      ]
    },
    {
      id: 'p90_14', level: 6, diagram: 'p90_14',
      title: '【P90·第14题】如图所示，先闭合开关 S₁，电流表 A₁ 和 A₂ 的示数都是 0.2A；再闭合开关 S₂，电压表的示数为 3V，电流表 A₁ 的示数为 0.5A。此时电源电压、流过 L₁ 的电流、灯泡 L₂ 的电阻分别是（ ）',
      options: [
        '3 V，0.2 A，10 Ω',
        '3 V，0.3 A，10 Ω',
        '3 V，0.2 A，15 Ω',
        '6 V，0.2 A，10 Ω'
      ],
      answer: 0,
      demoText: '演示：闭合 S₂ 后 L₂ 并入，L₁ 支路不受影响仍为 0.2A；多出的 0.3A 流过 L₂，故 R_L2 = 3V / 0.3A = 10Ω！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: 'S₁、S₂ 都闭合后 L₁ 与 L₂ 并联；电压表测电源电压 U = 3V，A₁ 测干路电流。' },
        { tag: '2. 看电阻', focus: 'resistor', text: '并联支路互不影响，再闭合 S₂ 不会改变 L₁ 支路的电流。' },
        { tag: '3. 推电流', focus: 'current', text: '流过 L₁ 的电流仍为 I₁ = 0.2A；流过 L₂ 的电流 I₂ = 0.5A − 0.2A = 0.3A。' },
        { tag: '4. 定结论', focus: 'meter', text: 'L₂ 电阻 R₂ = U / I₂ = 3V / 0.3A = 10 Ω！选 A。' }
      ]
    },
    {
      id: 'p90_15', level: 6, diagram: 'p90_15',
      title: '【P90·第15题】如图所示的电路，电源电压恒定，开关 S₀ 闭合。当开关 S 闭合，甲、乙两表为电压表时，U甲:U乙 = 3:1；当开关 S 断开，甲、乙两表为电流表时，I甲:I乙 与 R₁:R₂ 分别为（ ）',
      options: [
        '1:3 和 2:1',
        '2:3 和 2:1',
        '2:3 和 1:2',
        '1:2 和 3:1'
      ],
      answer: 1,
      demoText: '演示：切换电表！串联时 U₁:U₂ = 2:1 → R₁:R₂ = 2:1；换电流表并联后 I₁:I₂ = 1:2 → I甲(I₂):I乙(I总) = 2:3！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: '态1（电压表+S合）：R₁、R₂ 串联，甲测总压 U，乙测 R₂；态2（电流表+S断）：R₁、R₂ 并联。' },
        { tag: '2. 看电阻', focus: 'resistor', text: '串联时 U总:U₂ = 3:1 → U₁:U₂ = 2:1 → 串联分压正比得 R₁:R₂ = 2:1！' },
        { tag: '3. 推电流', focus: 'current', text: '并联时电流与电阻成反比：I₁:I₂ = R₂:R₁ = 1:2。' },
        { tag: '4. 定结论', focus: 'meter', text: '甲表测 R₂（2 份），乙表测干路（1+2=3 份），所以 I甲:I乙 = 2:3！选 B。' }
      ]
    },

    /* ==================== 专项突破：滑动变阻器安全阻值范围 (20~23) ==================== */
    {
      id: 'range_1', level: 6, diagram: 'range_1',
      title: '【极值范围① · V测滑变】电源电压 6V，定值电阻 R₀ = 6Ω 与滑动变阻器 Rₚ（20Ω 1A）串联，电流表量程 0~0.6A，电压表（测 Rₚ）量程 0~3V。为保证电路安全，Rₚ 允许接入的阻值范围是（ ）',
      options: [
        '4 Ω ~ 6 Ω',
        '4 Ω ~ 20 Ω',
        '6 Ω ~ 20 Ω',
        '0 Ω ~ 6 Ω'
      ],
      answer: 0,
      demoText: '安全区间 4Ω~6Ω：左边界受电流表 0.6A 限制（R总min=10Ω→Rₚmin=4Ω）；右边界受电压表 3V 限制（U₀=3V→Imin=0.5A→Rₚmax=6Ω）！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: 'R₀ 与 Rₚ 串联，电压表测 Rₚ。Rₚ 变小时电流变大（易超 A 表）；Rₚ 变大时 Rₚ 分压变大（易超 V 表）。' },
        { tag: '2. 求最小', focus: 'current', text: '限流比较：A 表 0.6A < 滑变 1A → 取 Imax = 0.6A。R总min = U / Imax = 6 / 0.6 = 10Ω → Rₚmin = 10 − 6 = 4Ω。' },
        { tag: '3. 求最大', focus: 'meter', text: 'V 表测 Rₚ 满偏 Uₚmax = 3V → 此时 U₀ = 6 − 3 = 3V → Imin = 3 / 6 = 0.5A → Rₚmax = 3 / 0.5 = 6Ω（≤20Ω）。' },
        { tag: '4. 定范围', focus: 'resistor', text: '综合左右两个安全红线，滑动变阻器允许接入范围是 4 Ω ~ 6 Ω！选 A。' }
      ]
    },
    {
      id: 'range_2', level: 6, diagram: 'range_2',
      title: '【极值范围② · V测定值电阻反转】电源电压 9V，R₀ = 10Ω 与滑变 Rₚ（30Ω 1A）串联，电流表量程 0~0.6A，电压表改测 R₀ 两端电压（量程 0~3V）。为保证安全，Rₚ 允许接入的阻值范围是（ ）',
      options: [
        '5 Ω ~ 30 Ω',
        '20 Ω ~ 30 Ω',
        '10 Ω ~ 20 Ω',
        '5 Ω ~ 20 Ω'
      ],
      answer: 1,
      demoText: '反转陷阱！V 测 R₀ 时，A 表和 V 表都限制 Rₚ 最小值（V 满偏 3V 只允许 0.3A < 0.6A → Rₚmin=20Ω）；Rₚ 变大越安全，最大可到 30Ω！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: '注意方向反转！V 测 R₀，Rₚ 减小时电流 I 和 U₀ 同时增大；Rₚ 增大时两表读数都减小，绝不会超量程！' },
        { tag: '2. 求最小', focus: 'meter', text: '两重限流取小值：A 表限 0.6A；V 测 R₀ 限 U₀max=3V → I_V = 3/10 = 0.3A！故 Imax = 0.3A → R总min = 9/0.3 = 30Ω → Rₚmin = 20Ω。' },
        { tag: '3. 求最大', focus: 'resistor', text: 'Rₚ 越大电流和 U₀ 越小，始终安全，因此最大值就是滑变自身最大阻值 30Ω！' },
        { tag: '4. 定范围', focus: 'current', text: '综合得出安全阻值范围是 20 Ω ~ 30 Ω！选 B。' }
      ]
    },
    {
      id: 'range_3', level: 6, diagram: 'range_3',
      title: '【极值范围③ · 含小灯泡多重限制】电源电压 4.5V，小灯泡 L 标有“2.5V 0.5A”（电阻不变 5Ω）与滑变 Rₚ（20Ω 1A）串联，电流表量程 0~0.6A，电压表（测 Rₚ）量程 0~3V。保证各元件安全，Rₚ 允许范围是（ ）',
      options: [
        '2.5 Ω ~ 10 Ω',
        '4 Ω ~ 10 Ω',
        '4 Ω ~ 20 Ω',
        '5 Ω ~ 10 Ω'
      ],
      answer: 1,
      demoText: '三重限流取最小：灯泡 0.5A < A表 0.6A < 滑变 1A → Imax=0.5A（Rₚmin=4Ω）；右限由 V表 3V 卡住（U_L=1.5V→Imin=0.3A→Rₚmax=10Ω）！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: '先算灯泡电阻 R_L = U额 / I额 = 2.5V / 0.5A = 5Ω。串联电路有“灯泡、A表、滑变”三重电流上限！' },
        { tag: '2. 求最小', focus: 'current', text: '三重限流取最小值：min(0.5A, 0.6A, 1A) = 0.5A（由灯泡保护决定）→ R总min = 4.5 / 0.5 = 9Ω → Rₚmin = 9 − 5 = 4Ω。' },
        { tag: '3. 求最大', focus: 'meter', text: 'V 测 Rₚ 最大 3V → 此时 U_L = 4.5 − 3 = 1.5V（≤2.5V安全）→ Imin = 1.5 / 5 = 0.3A → Rₚmax = 3 / 0.3 = 10Ω（≤20Ω）。' },
        { tag: '4. 定范围', focus: 'resistor', text: '安全阻值范围是 4 Ω ~ 10 Ω！（切记不要误用 0.6A 算成 2.5Ω 而烧坏灯泡！）选 B。' }
      ]
    },
    {
      id: 'range_4', level: 6, diagram: 'range_4',
      title: '【极值范围④ · 并联干路限流】电源电压 6V，定值电阻 R₁ = 15Ω 与滑动变阻器 Rₚ（50Ω 2A）并联，干路电流表 A 量程为 0~0.6A。为保证电路安全，Rₚ 允许接入的阻值范围是（ ）',
      options: [
        '10 Ω ~ 50 Ω',
        '15 Ω ~ 50 Ω',
        '30 Ω ~ 50 Ω',
        '3 Ω ~ 50 Ω'
      ],
      answer: 2,
      demoText: '并联先算定值支路 I₁=6/15=0.4A → 干路限 0.6A，只剩 0.2A 给 Rₚ → Rₚmin=6/0.2=30Ω；阻值越大电流越小，最大可到 50Ω！',
      steps: [
        { tag: '1. 看连接', focus: 'wire', text: 'R₁ 与 Rₚ 并联，各支路电压恒为 6V，互不影响；电流表在干路，量程 0~0.6A。' },
        { tag: '2. 求最小', focus: 'current', text: '先算 R₁ 支路恒定电流 I₁ = 6V / 15Ω = 0.4A → 滑变支路最大允许电流 Iₚmax = 0.6A − 0.4A = 0.2A（≤2A）。' },
        { tag: '3. 算下限', focus: 'resistor', text: '由欧姆定律得滑变最小阻值：Rₚmin = U / Iₚmax = 6V / 0.2A = 30 Ω。' },
        { tag: '4. 定范围', focus: 'meter', text: '并联时 Rₚ 越大支路电流越小，干路越安全，最大可调至铭牌上限 50Ω → 安全范围 30 Ω ~ 50 Ω！选 C。' }
      ]
    }
  ];

  /* -------------------- 19 道真题的专属还原配图 SVG 渲染器 -------------------- */
  app.renderLevel6Diagram = function (q, focus, demo) {
    const hiWire = focus === 'wire' ? '#2563eb' : '#334155';
    const hiRes = focus === 'resistor' ? '#dc2626' : '#7c3aed';
    const hiMeter = focus === 'meter' ? '#dc2626' : '#ea580c';
    const hiCurr = focus === 'current' ? '#dc2626' : '#2563eb';

    switch (q.diagram) {
      case 'p91_1': {
        const px = demo ? 115 : 165;
        return `
          <svg viewBox="0 0 340 195" aria-label="P91第1题原题电路图">
            <path d="M 40 80 L 40 48 L 300 48 L 300 164 L 40 164 L 40 124" fill="none" stroke="${hiWire}" stroke-width="3"/>
            <path d="M 40 80 L 40 48 L 300 48 L 300 164 L 40 164 L 40 124" class="current-particles" style="--flow-dur:${demo ? '0.6s' : '1.3s'}"/>
            <!-- V1 测电源总压 -->
            <path d="M 40 48 L 40 20 L 300 20 L 300 48" fill="none" stroke="#ea580c" stroke-width="2" stroke-dasharray="4 3"/>
            <rect x="145" y="8" width="50" height="24" rx="12" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
            <text x="170" y="24" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ea580c">${demo ? 'V₁不变' : 'V₁'}</text>
            <!-- 电源 -->
            <rect x="24" y="80" width="32" height="44" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
            <text x="40" y="106" text-anchor="middle" font-size="10" font-weight="800" fill="#ea580c">电源</text>
            <!-- 滑变 R -->
            <rect x="92" y="36" width="88" height="24" rx="5" fill="#f1f5f9" stroke="${hiRes}" stroke-width="2.5"/>
            <rect x="92" y="36" width="${px - 92}" height="24" rx="5" fill="#ddd6fe" stroke="${hiRes}" stroke-width="2.5"/>
            <polygon points="${px - 5},68 ${px + 5},68 ${px},60" fill="${hiRes}"/>
            <text x="136" y="52" text-anchor="middle" font-size="10" font-weight="800" fill="#5b21b6">${demo ? 'R变小↓' : '滑变R'}</text>
            <!-- V2 测 R -->
            <path d="M 86 48 L 86 116 L 186 116 L 186 48" fill="none" stroke="${hiMeter}" stroke-width="2" stroke-dasharray="4 3"/>
            <circle cx="136" cy="116" r="16" fill="#fff7ed" stroke="${hiMeter}" stroke-width="2.5"/>
            <text x="136" y="120" text-anchor="middle" font-size="10" font-weight="800" fill="#ea580c">${demo ? 'V₂↓' : 'V₂'}</text>
            <!-- 灯泡 L -->
            <circle cx="242" cy="48" r="16" fill="${demo ? '#fde047' : '#fef08a'}" stroke="#eab308" stroke-width="2.5"/>
            <text x="242" y="52" text-anchor="middle" font-size="11" font-weight="800">L</text>
            <!-- 电流表 A -->
            <circle cx="300" cy="108" r="16" fill="#eff6ff" stroke="${hiCurr}" stroke-width="2.5"/>
            <text x="300" y="112" text-anchor="middle" font-size="10" font-weight="800" fill="#2563eb">${demo ? 'A↑' : 'A'}</text>
          </svg>
        `;
      }

      case 'p91_2':
      case 'p90_12': {
        const isP90 = q.diagram === 'p90_12';
        const px = demo ? 132 : 178;
        return `
          <svg viewBox="0 0 340 195" aria-label="并联滑变电路图">
            <path d="M 40 78 L 40 36 L 300 36 L 300 166 L 40 166 L 40 122" fill="none" stroke="${hiWire}" stroke-width="3"/>
            <path d="M 92 36 L 92 118 L 256 118 L 256 36" fill="none" stroke="${hiWire}" stroke-width="3"/>
            <path d="M 92 36 L 256 36" class="current-particles" style="--flow-dur:1.0s"/>
            <path d="M 92 118 L 256 118" class="current-particles" style="--flow-dur:${demo ? '2.2s' : '0.9s'}"/>
            <rect x="24" y="78" width="32" height="44" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
            <text x="40" y="104" text-anchor="middle" font-size="10" font-weight="800" fill="#ea580c">电源</text>
            <!-- R1 上支路 -->
            <rect x="135" y="24" width="54" height="24" rx="5" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/>
            <text x="162" y="40" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">R₁</text>
            ${isP90 ? `<circle cx="220" cy="36" r="14" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
                       <text x="220" y="40" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2563eb">A₁</text>` : ''}
            <!-- V 并联测电源 -->
            <circle cx="174" cy="76" r="15" fill="#fff7ed" stroke="${hiMeter}" stroke-width="2.5"/>
            <text x="174" y="80" text-anchor="middle" font-size="10" font-weight="800" fill="#ea580c">${demo ? 'V不变' : 'V'}</text>
            <!-- R2 下支路（右端接入，左移变大） -->
            ${!isP90 ? `<circle cx="116" cy="118" r="14" fill="#eff6ff" stroke="${hiCurr}" stroke-width="2"/>
                        <text x="116" y="122" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2563eb">${demo ? 'A₁↓' : 'A₁'}</text>` : ''}
            <rect x="142" y="106" width="88" height="24" rx="5" fill="#f1f5f9" stroke="${hiRes}" stroke-width="2.5"/>
            <rect x="${px}" y="106" width="${230 - px}" height="24" rx="5" fill="#ddd6fe" stroke="${hiRes}" stroke-width="2.5"/>
            <polygon points="${px - 5},96 ${px + 5},96 ${px},106" fill="${hiRes}"/>
            <text x="186" y="144" text-anchor="middle" font-size="10" font-weight="800" fill="#6d28d9">${demo ? '滑片左移 R₂↑' : '滑变 R₂(右接)'}</text>
            <!-- 干路 A -->
            <circle cx="300" cy="102" r="16" fill="#eff6ff" stroke="${hiCurr}" stroke-width="2.5"/>
            <text x="300" y="106" text-anchor="middle" font-size="10" font-weight="800" fill="#2563eb">${demo ? 'A↓' : 'A'}</text>
          </svg>
        `;
      }

      case 'p91_3':
      case 'p91_6': {
        const px = demo ? 248 : 206;
        return `
          <svg viewBox="0 0 340 195" aria-label="串联滑变右移图">
            <path d="M 40 78 L 40 48 L 300 48 L 300 162 L 40 162 L 40 122" fill="none" stroke="${hiWire}" stroke-width="3"/>
            <path d="M 40 78 L 40 48 L 300 48 L 300 162 L 40 162 L 40 122" class="current-particles" style="--flow-dur:${demo ? '2.2s' : '1.0s'}"/>
            <rect x="24" y="78" width="32" height="44" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
            <text x="40" y="104" text-anchor="middle" font-size="10" font-weight="800" fill="#ea580c">电源</text>
            <rect x="82" y="34" width="56" height="28" rx="5" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/>
            <text x="110" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">${q.diagram === 'p91_6' ? 'R₁' : 'R₀'}</text>
            ${q.diagram === 'p91_6' ? `
              <path d="M 74 48 L 74 114 L 146 114 L 146 48" fill="none" stroke="#ea580c" stroke-width="2" stroke-dasharray="4 3"/>
              <circle cx="110" cy="114" r="15" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
              <text x="110" y="118" text-anchor="middle" font-size="10" font-weight="800" fill="#ea580c">${demo ? 'V₁↓' : 'V₁'}</text>
            ` : ''}
            <rect x="176" y="34" width="90" height="28" rx="5" fill="#f1f5f9"/>
            <rect x="176" y="34" width="${px - 176}" height="28" rx="5" fill="#ddd6fe"/>
            <rect x="176" y="34" width="90" height="28" rx="5" fill="none" stroke="${hiRes}" stroke-width="2.5"/>
            <polygon points="${px - 5},24 ${px + 5},24 ${px},34" fill="${hiRes}"/>
            <text x="221" y="52" text-anchor="middle" font-size="10" font-weight="800" fill="#5b21b6">${demo ? 'R₂↑' : '滑变R₂'}</text>
            <path d="M 170 48 L 170 114 L 272 114 L 272 48" fill="none" stroke="${hiMeter}" stroke-width="2" stroke-dasharray="4 3"/>
            <circle cx="221" cy="114" r="16" fill="#fff7ed" stroke="${hiMeter}" stroke-width="2.5"/>
            <text x="221" y="118" text-anchor="middle" font-size="10" font-weight="800" fill="#ea580c">${demo ? (q.diagram === 'p91_6' ? 'V₂↑' : 'V↑') : (q.diagram === 'p91_6' ? 'V₂' : 'V')}</text>
            <circle cx="300" cy="105" r="16" fill="#eff6ff" stroke="${hiCurr}" stroke-width="2.5"/>
            <text x="300" y="109" text-anchor="middle" font-size="10" font-weight="800" fill="#2563eb">${demo ? 'A↓' : 'A'}</text>
          </svg>
        `;
      }

      case 'p91_4': {
        const px = demo ? 248 : 206;
        return `
          <svg viewBox="0 0 340 195" aria-label="P91第4题滑片假变化图">
            <path d="M 38 75 L 38 48 L 302 48 L 302 162 L 38 162 L 38 120" fill="none" stroke="${hiWire}" stroke-width="3"/>
            <path d="M 38 75 L 38 48 L 302 48 L 302 162 L 38 162 L 38 120" class="current-particles" style="--flow-dur:1.1s"/>
            <rect x="22" y="75" width="32" height="45" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
            <text x="38" y="102" text-anchor="middle" font-size="10" font-weight="800" fill="#ea580c">电源</text>
            <rect x="78" y="34" width="54" height="28" rx="5" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/>
            <text x="105" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">R₁</text>
            <rect x="172" y="34" width="96" height="28" rx="5" fill="#f1f5f9"/>
            <rect x="172" y="34" width="${px - 172}" height="28" rx="5" fill="#ddd6fe"/>
            <rect x="172" y="34" width="96" height="28" rx="5" fill="none" stroke="${hiRes}" stroke-width="2.5"/>
            <text x="220" y="25" text-anchor="middle" font-size="10" font-weight="800" fill="#5b21b6">R₂(全接入)</text>
            <path d="M 172 48 L 172 114 L ${px} 114 L ${px} 62" fill="none" stroke="${hiMeter}" stroke-width="2.2" stroke-dasharray="4 3"/>
            <polygon points="${px - 5},70 ${px + 5},70 ${px},62" fill="${hiMeter}"/>
            <circle cx="${Math.round((172 + px) / 2)}" cy="114" r="16" fill="#fff7ed" stroke="${hiMeter}" stroke-width="2.5"/>
            <text x="${Math.round((172 + px) / 2)}" y="118" text-anchor="middle" font-size="10" font-weight="800" fill="#ea580c">${demo ? 'V₂↑' : 'V₂'}</text>
            <circle cx="302" cy="105" r="16" fill="#eff6ff" stroke="${hiCurr}" stroke-width="2.5"/>
            <text x="302" y="109" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2563eb">${demo ? 'A不变' : 'A'}</text>
          </svg>
        `;
      }

      case 'p91_5': {
        const floatY = demo ? 152 : 112;
        const sliderY = demo ? 52 : 94;
        return `
          <svg viewBox="0 0 340 195" aria-label="P91第5题油量表C图原理">
            <!-- 油箱与浮标 -->
            <rect x="24" y="68" width="84" height="102" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="2.5"/>
            <rect x="27" y="${floatY}" width="78" height="${167 - floatY}" rx="4" fill="#fbbf24" opacity="0.72"/>
            <ellipse cx="66" cy="${floatY}" rx="15" ry="7" fill="#ea580c"/>
            <line x1="66" y1="${floatY}" x2="210" y2="${sliderY}" stroke="#334155" stroke-width="3.5"/>
            <circle cx="138" cy="103" r="4.5" fill="#0f172a"/>
            <text x="66" y="58" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">${demo ? '油量为零!' : '半箱油'}</text>
            <!-- 竖直全接入电阻片 R -->
            <rect x="212" y="48" width="22" height="114" rx="5" fill="#f1f5f9" stroke="${hiRes}" stroke-width="2.5"/>
            <rect x="212" y="48" width="22" height="${Math.max(2, sliderY - 48)}" rx="4" fill="#ddd6fe" stroke="${hiRes}" stroke-width="2"/>
            <polygon points="200,${sliderY - 5} 200,${sliderY + 5} 212,${sliderY}" fill="${hiMeter}"/>
            <!-- V 测上端到滑片之间 -->
            <path d="M 223 48 L 296 48 L 296 ${sliderY} L 234 ${sliderY}" fill="none" stroke="${hiMeter}" stroke-width="2.2" stroke-dasharray="4 3"/>
            <circle cx="296" cy="${Math.max(76, Math.round((48 + sliderY) / 2) + 22)}" r="17" fill="#fff7ed" stroke="${hiMeter}" stroke-width="2.5"/>
            <text x="296" y="${Math.max(80, Math.round((48 + sliderY) / 2) + 26)}" text-anchor="middle" font-size="10" font-weight="800" fill="#ea580c">${demo ? 'V=0!' : 'V表'}</text>
            <text x="223" y="182" text-anchor="middle" font-size="10" font-weight="800" fill="#059669">C图：滑片到顶时 V 被短接归零</text>
          </svg>
        `;
      }

      case 'p92_7': {
        const dur = demo ? '2.2s' : '0.8s';
        return `
          <svg viewBox="0 0 340 195" aria-label="P92第7题高铁烟雾报警器">
            <path d="M 42 75 L 42 48 L 300 48 L 300 162 L 42 162 L 42 120" fill="none" stroke="${hiWire}" stroke-width="3"/>
            <path d="M 42 75 L 42 48 L 300 48 L 300 162 L 42 162 L 42 120" class="current-particles" style="--flow-dur:${dur}"/>
            <rect x="26" y="75" width="32" height="45" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
            <text x="42" y="102" text-anchor="middle" font-size="10" font-weight="800" fill="#ea580c">电源</text>
            <rect x="86" y="34" width="56" height="28" rx="5" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/>
            <text x="114" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">R₀</text>
            <rect x="184" y="34" width="76" height="28" rx="5" fill="#ddd6fe" stroke="${hiRes}" stroke-width="3"/>
            <text x="222" y="52" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">${demo ? '光敏R↑' : '光敏R'}</text>
            <line x1="205" y1="8" x2="220" y2="30" stroke="${demo ? '#94a3b8' : '#ef4444'}" stroke-width="2.5" stroke-dasharray="${demo ? '3 3' : 'none'}"/>
            <text x="255" y="20" font-size="10" font-weight="800" fill="${demo ? '#64748b' : '#dc2626'}">${demo ? '烟雾遮挡!' : '激光照射'}</text>
            <path d="M 176 48 L 176 114 L 268 114 L 268 48" fill="none" stroke="${hiMeter}" stroke-width="2" stroke-dasharray="4 3"/>
            <circle cx="222" cy="114" r="16" fill="#fff7ed" stroke="${hiMeter}" stroke-width="2.5"/>
            <text x="222" y="118" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ea580c">${demo ? 'V↑' : 'V'}</text>
            <circle cx="300" cy="105" r="16" fill="#eff6ff" stroke="${hiCurr}" stroke-width="2.5"/>
            <text x="300" y="109" text-anchor="middle" font-size="10.5" font-weight="800" fill="#2563eb">${demo ? 'A↓' : 'A'}</text>
          </svg>
        `;
      }

      case 'p92_8':
      case 'p92_9': {
        const isVOnR0 = q.diagram === 'p92_8';
        const dur = demo ? '0.55s' : '1.35s';
        return `
          <svg viewBox="0 0 340 195" aria-label="热敏电阻电路图">
            <path d="M 42 75 L 42 48 L 300 48 L 300 162 L 42 162 L 42 120" fill="none" stroke="${hiWire}" stroke-width="3"/>
            <path d="M 42 75 L 42 48 L 300 48 L 300 162 L 42 162 L 42 120" class="current-particles" style="--flow-dur:${dur}"/>
            <rect x="26" y="75" width="32" height="45" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
            <text x="42" y="102" text-anchor="middle" font-size="10" font-weight="800" fill="#ea580c">电源</text>
            <rect x="82" y="34" width="76" height="28" rx="5" fill="#ddd6fe" stroke="${hiRes}" stroke-width="3"/>
            <text x="120" y="52" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">${demo ? '热敏R↓' : (isVOnR0 ? '热敏R' : '热敏R₁')}</text>
            <rect x="196" y="34" width="60" height="28" rx="5" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/>
            <text x="226" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">${isVOnR0 ? '保护R₀' : '定值R₂'}</text>
            ${isVOnR0 ? `
              <path d="M 188 48 L 188 114 L 264 114 L 264 48" fill="none" stroke="${hiMeter}" stroke-width="2" stroke-dasharray="4 3"/>
              <circle cx="226" cy="114" r="18" fill="#fff7ed" stroke="${hiMeter}" stroke-width="2.5"/>
              <text x="226" y="118" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ea580c">${demo ? '显示↑' : '显示仪'}</text>
            ` : `
              <path d="M 74 48 L 74 114 L 166 114 L 166 48" fill="none" stroke="${hiMeter}" stroke-width="2" stroke-dasharray="4 3"/>
              <circle cx="120" cy="114" r="16" fill="#fff7ed" stroke="${hiMeter}" stroke-width="2.5"/>
              <text x="120" y="118" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ea580c">${demo ? 'V↓' : 'V'}</text>
            `}
            <circle cx="300" cy="105" r="16" fill="#eff6ff" stroke="${hiCurr}" stroke-width="2.5"/>
            <text x="300" y="109" text-anchor="middle" font-size="10.5" font-weight="800" fill="#2563eb">${demo ? 'A↑' : 'A'}</text>
          </svg>
        `;
      }

      case 'p92_10': {
        return `
          <svg viewBox="0 0 340 195" aria-label="P92第10题三开关短路图">
            <path d="M 40 78 L 40 44 L 300 44 L 300 162 L 40 162 L 40 122" fill="none" stroke="${hiWire}" stroke-width="3"/>
            <path d="M 80 124 L 260 124 L 260 44 M 80 44 L 80 124" fill="none" stroke="${hiWire}" stroke-width="2.5"/>
            <path d="M 155 44 L 155 124" fill="none" stroke="${demo ? '#dc2626' : '#94a3b8'}" stroke-width="3"/>
            ${demo ? `
              <path d="M 40 78 L 40 44 L 80 44 L 80 124 L 155 124 L 155 44 L 300 44 L 300 162 L 40 162 L 40 122"
                    class="current-particles overload" style="--flow-dur:0.25s"/>
            ` : ''}
            <rect x="24" y="78" width="32" height="44" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
            <text x="40" y="104" text-anchor="middle" font-size="10" font-weight="800" fill="#ea580c">电源</text>
            <rect x="176" y="30" width="68" height="26" rx="5" fill="#ddd6fe" stroke="#7c3aed" stroke-width="2.5"/>
            <text x="210" y="47" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">滑变R</text>
            <circle cx="116" cy="124" r="15" fill="#fef08a" stroke="#eab308" stroke-width="2.5"/>
            <text x="116" y="128" text-anchor="middle" font-size="10.5" font-weight="800">L</text>
            <rect x="68" y="76" width="24" height="17" rx="4" fill="#ffffff" stroke="${demo ? '#dc2626' : '#059669'}" stroke-width="1.5"/>
            <text x="80" y="88" text-anchor="middle" font-size="10" font-weight="800" fill="${demo ? '#dc2626' : '#059669'}">S₁</text>
            <rect x="143" y="76" width="24" height="17" rx="4" fill="#ffffff" stroke="${demo ? '#dc2626' : '#059669'}" stroke-width="1.5"/>
            <text x="155" y="88" text-anchor="middle" font-size="10" font-weight="800" fill="${demo ? '#dc2626' : '#059669'}">S₂</text>
            <rect x="248" y="76" width="24" height="17" rx="4" fill="#ffffff" stroke="${demo ? '#dc2626' : '#059669'}" stroke-width="1.5"/>
            <text x="260" y="88" text-anchor="middle" font-size="10" font-weight="800" fill="${demo ? '#dc2626' : '#059669'}">S₃</text>
            <circle cx="300" cy="105" r="17" fill="${demo ? '#fef2f2' : '#eff6ff'}" stroke="${demo ? '#dc2626' : '#2563eb'}" stroke-width="2.5"/>
            <text x="300" y="109" text-anchor="middle" font-size="10" font-weight="800" fill="${demo ? '#dc2626' : '#2563eb'}">${demo ? '烧坏!' : 'A'}</text>
          </svg>
        `;
      }

      case 'p92_11': {
        return `
          <svg viewBox="0 0 340 195" aria-label="P92第11题断开S1并联图">
            <path d="M 40 78 L 40 42 L 300 42 L 300 162 L 40 162 L 40 122" fill="none" stroke="${hiWire}" stroke-width="3"/>
            <path d="M 96 42 L 96 116 L 252 116 L 252 42" fill="none" stroke="${demo ? '#cbd5e1' : hiWire}" stroke-width="3"/>
            <path d="M 96 42 L 252 42" class="current-particles" style="--flow-dur:1.0s"/>
            ${!demo ? `<path d="M 96 116 L 252 116" class="current-particles" style="--flow-dur:1.0s"/>` : ''}
            <rect x="24" y="78" width="32" height="44" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
            <rect x="135" y="28" width="54" height="26" rx="5" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/>
            <text x="162" y="45" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">R₂</text>
            <circle cx="222" cy="42" r="14" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
            <text x="222" y="46" text-anchor="middle" font-size="9" font-weight="800" fill="#2563eb">${demo ? 'A₁稳' : 'A₁'}</text>
            <rect x="135" y="103" width="54" height="26" rx="5" fill="${demo ? '#f1f5f9' : '#ddd6fe'}" stroke="${demo ? '#94a3b8' : '#7c3aed'}" stroke-width="2.5"/>
            <text x="162" y="120" text-anchor="middle" font-size="11" font-weight="800" fill="${demo ? '#94a3b8' : '#5b21b6'}">R₁</text>
            <text x="222" y="112" text-anchor="middle" font-size="10" font-weight="800" fill="${demo ? '#dc2626' : '#059669'}">${demo ? 'S₁断开' : 'S₁闭合'}</text>
            <circle cx="300" cy="102" r="16" fill="#eff6ff" stroke="${hiCurr}" stroke-width="2.5"/>
            <text x="300" y="106" text-anchor="middle" font-size="10" font-weight="800" fill="#2563eb">${demo ? 'A↓' : 'A'}</text>
          </svg>
        `;
      }

      case 'p90_8': {
        return `
          <svg viewBox="0 0 340 195" aria-label="P90第8题双量程电流表并联图">
            <path d="M 40 78 L 40 42 L 300 42 L 300 162 L 40 162 L 40 122" fill="none" stroke="${hiWire}" stroke-width="3"/>
            <path d="M 96 42 L 96 116 L 252 116 L 252 42" fill="none" stroke="${hiWire}" stroke-width="3"/>
            <path d="M 96 42 L 252 42" class="current-particles" style="--flow-dur:0.55s"/>
            <path d="M 96 116 L 252 116" class="current-particles" style="--flow-dur:1.8s"/>
            <rect x="24" y="78" width="32" height="44" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
            <circle cx="165" cy="42" r="16" fill="#fde047" stroke="#eab308" stroke-width="2.5"/>
            <text x="165" y="46" text-anchor="middle" font-size="10.5" font-weight="800">L₁</text>
            <text x="165" y="20" text-anchor="middle" font-size="10" font-weight="800" fill="#2563eb">${demo ? 'I₁=1.2A (R₁=1份)' : 'L₁支路'}</text>
            <circle cx="150" cy="116" r="16" fill="#fef08a" stroke="#eab308" stroke-width="2.5"/>
            <text x="150" y="120" text-anchor="middle" font-size="10.5" font-weight="800">L₂</text>
            <circle cx="216" cy="116" r="16" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
            <text x="216" y="114" text-anchor="middle" font-size="9" font-weight="800" fill="#2563eb">A₂</text>
            <text x="216" y="125" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1d4ed8">0.3A</text>
            <circle cx="300" cy="102" r="18" fill="#eff6ff" stroke="${hiMeter}" stroke-width="2.5"/>
            <text x="300" y="100" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2563eb">A₁</text>
            <text x="300" y="112" text-anchor="middle" font-size="9" font-weight="800" fill="#1d4ed8">1.5A</text>
          </svg>
        `;
      }

      case 'p90_9': {
        return `
          <svg viewBox="0 0 320 198" aria-label="P90第9题小灯泡非线性I-U曲线图">
            ${[1, 2, 3, 4, 5, 6].map(function (u) {
              const x = 45 + u * 40;
              return `<line x1="${x}" y1="36" x2="${x}" y2="164" stroke="#e2e8f0" stroke-width="1"/>
                      <text x="${x}" y="179" text-anchor="middle" font-size="10" fill="#64748b">${u}</text>`;
            }).join('')}
            ${[0.1, 0.2, 0.3, 0.4, 0.5].map(function (iv) {
              const y = 164 - iv * 256;
              return `<line x1="45" y1="${y}" x2="285" y2="${y}" stroke="#e2e8f0" stroke-width="1"/>
                      <text x="39" y="${y + 3}" text-anchor="end" font-size="10" fill="#64748b">${iv.toFixed(1)}</text>`;
            }).join('')}
            <line x1="45" y1="164" x2="295" y2="164" stroke="#334155" stroke-width="2"/>
            <line x1="45" y1="164" x2="45" y2="22" stroke="#334155" stroke-width="2"/>
            <text x="296" y="179" font-size="10.5" font-weight="800" fill="#ea580c">U/V</text>
            <text x="45" y="15" text-anchor="middle" font-size="10.5" font-weight="800" fill="#2563eb">I/A</text>
            <path d="M 45 164 Q 95 80 165 62 T 285 36" fill="none" stroke="#2563eb" stroke-width="3"/>
            ${demo || focus === 'current' || focus === 'meter' ? `
              <circle cx="85" cy="113" r="5" fill="#059669" stroke="#fff" stroke-width="1.5"/>
              <rect x="93" y="106" width="58" height="16" rx="4" fill="#ffffff" stroke="#a7f3d0" stroke-width="1"/>
              <text x="122" y="117" text-anchor="middle" font-size="9.5" font-weight="800" fill="#059669">(1V, 0.2A)</text>
              <line x1="165" y1="164" x2="165" y2="62" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 3"/>
              <line x1="45" y1="62" x2="165" y2="62" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 3"/>
              <circle cx="165" cy="62" r="5.5" fill="#dc2626" stroke="#fff" stroke-width="1.5"/>
              <rect x="173" y="68" width="60" height="16" rx="4" fill="#ffffff" stroke="#fecaca" stroke-width="1"/>
              <text x="203" y="79" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">(3V, 0.4A)</text>
            ` : ''}
          </svg>
        `;
      }

      case 'p90_10': {
        return `
          <svg viewBox="0 0 340 195" aria-label="P90第10题三电表abc互换图">
            <rect x="10" y="6" width="180" height="22" rx="6" fill="${demo ? '#ffedd5' : '#dbeafe'}"/>
            <text x="18" y="21" font-size="10" font-weight="800" fill="${demo ? '#c2410c' : '#1d4ed8'}">
              ${demo ? '态2：a,b=V表, c=A表（串联）' : '态1：a,b=A表, c=V表（并联）'}
            </text>
            <path d="M 40 80 L 40 46 L 300 46 L 300 162 L 40 162 L 40 124" fill="none" stroke="${hiWire}" stroke-width="3"/>
            <path d="M 96 46 L 96 112 L 260 112 L 260 46" fill="none" stroke="${hiWire}" stroke-width="2.5"/>
            <path d="M 40 80 L 40 46 L 300 46 L 300 162 L 40 162 L 40 124" class="current-particles" style="--flow-dur:${demo ? '1.4s' : '0.8s'}"/>
            <rect x="24" y="80" width="32" height="44" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
            <text x="40" y="106" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ea580c">12V</text>
            <rect x="148" y="32" width="60" height="26" rx="5" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/>
            <text x="178" y="49" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">R₁=10Ω</text>
            <rect x="148" y="99" width="60" height="26" rx="5" fill="#ddd6fe" stroke="${hiRes}" stroke-width="2.5"/>
            <text x="178" y="116" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">R₂=20Ω</text>
            <circle cx="96" cy="112" r="15" fill="${demo ? '#fff7ed' : '#eff6ff'}" stroke="${demo ? '#ea580c' : '#2563eb'}" stroke-width="2.5"/>
            <text x="96" y="116" text-anchor="middle" font-size="9.5" font-weight="800" fill="${demo ? '#ea580c' : '#2563eb'}">${demo ? 'a(V)' : 'a(A)'}</text>
            <circle cx="300" cy="104" r="15" fill="${demo ? '#fff7ed' : '#eff6ff'}" stroke="${demo ? '#ea580c' : '#2563eb'}" stroke-width="2.5"/>
            <text x="300" y="108" text-anchor="middle" font-size="9.5" font-weight="800" fill="${demo ? '#ea580c' : '#2563eb'}">${demo ? 'b:8V' : 'b(A)'}</text>
            <circle cx="178" cy="162" r="15" fill="${demo ? '#eff6ff' : '#fff7ed'}" stroke="${demo ? '#2563eb' : '#ea580c'}" stroke-width="2.5"/>
            <text x="178" y="166" text-anchor="middle" font-size="9.5" font-weight="800" fill="${demo ? '#2563eb' : '#ea580c'}">${demo ? 'c(A)' : 'c(V)'}</text>
          </svg>
        `;
      }

      case 'p90_11': {
        return `
          <svg viewBox="0 0 340 195" aria-label="P90第11题联动开关S1S2图">
            <rect x="10" y="6" width="195" height="22" rx="6" fill="${demo ? '#dbeafe' : '#ede9fe'}"/>
            <text x="18" y="21" font-size="10" font-weight="800" fill="${demo ? '#1d4ed8' : '#6d28d9'}">
              ${demo ? 'S₁S₂闭合：R₁∥R₂（R₃被短路）' : 'S₁S₂断开：R₁与R₃串联（U₃=2V）'}
            </text>
            <path d="M 40 80 L 40 48 L 300 48 L 300 162 L 40 162 L 40 124" fill="none" stroke="${hiWire}" stroke-width="3"/>
            <path d="M 40 116 L 300 116" fill="none" stroke="${demo ? '#2563eb' : '#cbd5e1'}" stroke-width="2.5"/>
            <path d="M 40 80 L 40 48 L 300 48 L 300 162 L 40 162 L 40 124" class="current-particles" style="--flow-dur:${demo ? '0.7s' : '1.4s'}"/>
            <rect x="24" y="80" width="32" height="44" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
            <text x="40" y="106" text-anchor="middle" font-size="10" font-weight="800" fill="#ea580c">4V</text>
            <rect x="88" y="34" width="60" height="26" rx="5" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/>
            <text x="118" y="51" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">R₁=8Ω</text>
            <rect x="200" y="34" width="60" height="26" rx="5" fill="${demo ? '#f1f5f9' : '#ddd6fe'}" stroke="${demo ? '#94a3b8' : '#7c3aed'}" stroke-width="2.5"/>
            <text x="230" y="51" text-anchor="middle" font-size="10.5" font-weight="800" fill="${demo ? '#94a3b8' : '#5b21b6'}">R₃=8Ω</text>
            <rect x="135" y="103" width="60" height="26" rx="5" fill="${demo ? '#ddd6fe' : '#f1f5f9'}" stroke="${demo ? '#7c3aed' : '#94a3b8'}" stroke-width="2.5"/>
            <text x="165" y="120" text-anchor="middle" font-size="10.5" font-weight="800" fill="${demo ? '#5b21b6' : '#94a3b8'}">R₂=8Ω</text>
            <circle cx="300" cy="105" r="16" fill="#eff6ff" stroke="${hiCurr}" stroke-width="2.5"/>
            <text x="300" y="109" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2563eb">${demo ? '1.0A' : 'A'}</text>
          </svg>
        `;
      }

      case 'p90_13': {
        return `
          <svg viewBox="0 0 340 195" aria-label="P90第13题S2短路L2图">
            <path d="M 40 78 L 40 48 L 300 48 L 300 162 L 40 162 L 40 122" fill="none" stroke="${hiWire}" stroke-width="3"/>
            <path d="M 192 48 L 192 108 L 268 108 L 268 48" fill="none" stroke="${demo ? '#2563eb' : '#cbd5e1'}" stroke-width="2.5"/>
            <path d="M 40 78 L 40 48 L 300 48 L 300 162 L 40 162 L 40 122" class="current-particles" style="--flow-dur:${demo ? '0.6s' : '1.3s'}"/>
            <rect x="24" y="78" width="32" height="44" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
            <circle cx="118" cy="48" r="17" fill="${demo ? '#fde047' : '#fef08a'}" stroke="#eab308" stroke-width="2.5"/>
            <text x="118" y="52" text-anchor="middle" font-size="10.5" font-weight="800">L₁</text>
            <path d="M 84 48 L 84 114 L 152 114 L 152 48" fill="none" stroke="${hiMeter}" stroke-width="2" stroke-dasharray="4 3"/>
            <circle cx="118" cy="114" r="15" fill="#fff7ed" stroke="${hiMeter}" stroke-width="2.5"/>
            <text x="118" y="118" text-anchor="middle" font-size="10" font-weight="800" fill="#ea580c">${demo ? 'V↑' : 'V'}</text>
            <circle cx="230" cy="48" r="17" fill="${demo ? '#e2e8f0' : '#fef08a'}" stroke="${demo ? '#94a3b8' : '#eab308'}" stroke-width="2.5"/>
            <text x="230" y="52" text-anchor="middle" font-size="10.5" font-weight="800">L₂</text>
            <text x="230" y="124" text-anchor="middle" font-size="10" font-weight="800" fill="${demo ? '#059669' : '#dc2626'}">${demo ? 'S₂闭合(短路L₂)' : 'S₂断开'}</text>
            <circle cx="300" cy="105" r="16" fill="#eff6ff" stroke="${hiCurr}" stroke-width="2.5"/>
            <text x="300" y="109" text-anchor="middle" font-size="10" font-weight="800" fill="#2563eb">${demo ? 'A↑' : 'A'}</text>
          </svg>
        `;
      }

      case 'p90_14': {
        return `
          <svg viewBox="0 0 340 195" aria-label="P90第14题双开关并联计算图">
            <path d="M 40 75 L 40 40 L 300 40 L 300 162 L 40 162 L 40 120" fill="none" stroke="${hiWire}" stroke-width="3"/>
            <path d="M 100 40 L 100 116 L 250 116 L 250 40" fill="none" stroke="${demo ? hiWire : '#cbd5e1'}" stroke-width="3"/>
            <path d="M 100 40 L 250 40" class="current-particles" style="--flow-dur:1.3s"/>
            ${demo ? `<path d="M 100 116 L 250 116" class="current-particles" style="--flow-dur:0.95s"/>` : ''}
            <rect x="24" y="75" width="32" height="45" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
            <text x="40" y="102" text-anchor="middle" font-size="10" font-weight="800" fill="#ea580c">3V</text>
            <circle cx="165" cy="40" r="15" fill="#fef08a" stroke="#eab308" stroke-width="2.5"/>
            <text x="165" y="44" text-anchor="middle" font-size="10.5" font-weight="800">L₁</text>
            <circle cx="150" cy="116" r="15" fill="${demo ? '#fef08a' : '#e2e8f0'}" stroke="${demo ? '#eab308' : '#94a3b8'}" stroke-width="2.5"/>
            <text x="150" y="120" text-anchor="middle" font-size="10.5" font-weight="800">L₂</text>
            <text x="212" y="110" text-anchor="middle" font-size="10" font-weight="800" fill="${demo ? '#059669' : '#dc2626'}">${demo ? 'S₂闭合' : 'S₂断开'}</text>
            <circle cx="300" cy="100" r="17" fill="#eff6ff" stroke="${hiMeter}" stroke-width="2.5"/>
            <text x="300" y="98" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2563eb">A₁</text>
            <text x="300" y="110" text-anchor="middle" font-size="9" font-weight="800" fill="#1d4ed8">${demo ? '0.5A' : '0.2A'}</text>
          </svg>
        `;
      }

      case 'p90_15':
      default: {
        return `
          <svg viewBox="0 0 340 195" aria-label="P90第15题甲乙电表互换图">
            <rect x="8" y="6" width="180" height="22" rx="6" fill="${demo ? '#dbeafe' : '#ffedd5'}"/>
            <text x="16" y="21" font-size="10" font-weight="800" fill="${demo ? '#1d4ed8' : '#c2410c'}">
              ${demo ? '态2：甲乙=电流表（R₁∥R₂）' : '态1：甲乙=电压表（R₁串R₂）'}
            </text>
            <path d="M 40 80 L 40 48 L 300 48 L 300 162 L 40 162 L 40 125" fill="none" stroke="${hiWire}" stroke-width="3"/>
            <path d="M 40 80 L 40 48 L 300 48 L 300 162 L 40 162 L 40 125" class="current-particles" style="--flow-dur:${demo ? '0.7s' : '1.3s'}"/>
            ${demo ? `<path d="M 165 48 L 165 118 L 270 118 L 270 48" fill="none" stroke="#2563eb" stroke-width="2.5"/>` : ''}
            <rect x="24" y="80" width="32" height="45" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
            <text x="40" y="106" text-anchor="middle" font-size="10" font-weight="800" fill="#ea580c">电源</text>
            <rect x="86" y="34" width="54" height="28" rx="5" fill="#ede9fe" stroke="${hiRes}" stroke-width="2.5"/>
            <text x="113" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">R₁(2份)</text>
            <rect x="190" y="34" width="54" height="28" rx="5" fill="#ddd6fe" stroke="${hiRes}" stroke-width="2.5"/>
            <text x="217" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">R₂(1份)</text>
            <circle cx="135" cy="118" r="18" fill="${demo ? '#eff6ff' : '#fff7ed'}" stroke="${demo ? '#2563eb' : '#ea580c'}" stroke-width="2.5"/>
            <text x="135" y="116" text-anchor="middle" font-size="10" font-weight="800" fill="${demo ? '#2563eb' : '#ea580c'}">${demo ? '甲(A)' : '甲(V)'}</text>
            <text x="135" y="128" text-anchor="middle" font-size="8.5" font-weight="800" fill="#475569">${demo ? '测R₂' : '测总'}</text>
            <circle cx="235" cy="118" r="18" fill="${demo ? '#eff6ff' : '#fff7ed'}" stroke="${demo ? '#2563eb' : '#ea580c'}" stroke-width="2.5"/>
            <text x="235" y="116" text-anchor="middle" font-size="10" font-weight="800" fill="${demo ? '#2563eb' : '#ea580c'}">${demo ? '乙(A)' : '乙(V)'}</text>
            <text x="235" y="128" text-anchor="middle" font-size="8.5" font-weight="800" fill="#475569">${demo ? '测干路' : '测R₂'}</text>
          </svg>
        `;
      }

      /* ---- 4 道滑动变阻器安全阻值范围题专属配图（含红-绿-红安全区间条） ---- */
      case 'range_1':
      case 'range_2':
      case 'range_3': {
        const cfg = {
          range_1: {
            U: '6V', leftName: 'R₀=6Ω', rpSpec: 'Rₚ(20Ω 1A)', vOnLeft: false,
            minLabel: '左限 4Ω (A表0.6A)', safeText: '安全区 4Ω ~ 6Ω', maxLabel: '右限 6Ω (V表3V)',
            leftW: 78, greenW: 112, rightW: 100, hasRightRed: true
          },
          range_2: {
            U: '9V', leftName: 'R₀=10Ω', rpSpec: 'Rₚ(30Ω 1A)', vOnLeft: true,
            minLabel: '左限 20Ω (V表3V)', safeText: '安全区 20Ω ~ 30Ω', maxLabel: '右限 30Ω (滑变上限)',
            leftW: 120, greenW: 170, rightW: 0, hasRightRed: false
          },
          range_3: {
            U: '4.5V', leftName: 'L(2.5V 0.5A)', rpSpec: 'Rₚ(20Ω 1A)', vOnLeft: false,
            minLabel: '左限 4Ω (灯0.5A)', safeText: '安全区 4Ω ~ 10Ω', maxLabel: '右限 10Ω (V表3V)',
            leftW: 78, greenW: 124, rightW: 88, hasRightRed: true
          }
        }[q.diagram];

        const barX = 25;
        const barY = 166;
        const showBar = demo || focus === 'resistor' || focus === 'meter';

        return `
          <svg viewBox="0 0 340 218" aria-label="串联安全阻值范围配图">
            <!-- 主回路 -->
            <path d="M 40 72 L 40 42 L 300 42 L 300 144 L 40 144 L 40 112" fill="none" stroke="${hiWire}" stroke-width="3"/>
            <path d="M 40 72 L 40 42 L 300 42 L 300 144 L 40 144 L 40 112" class="current-particles" style="--flow-dur:1.0s"/>

            <!-- 电源 -->
            <rect x="22" y="72" width="36" height="40" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
            <text x="40" y="96" text-anchor="middle" font-size="10" font-weight="800" fill="#ea580c">${cfg.U}</text>

            <!-- 左侧固定元件 R0 或 灯泡 L -->
            <rect x="74" y="28" width="84" height="28" rx="5" fill="${q.diagram === 'range_3' ? '#fef9c3' : '#ede9fe'}" stroke="${q.diagram === 'range_3' ? '#ca8a04' : '#7c3aed'}" stroke-width="2.5"/>
            <text x="116" y="46" text-anchor="middle" font-size="9.5" font-weight="800" fill="${q.diagram === 'range_3' ? '#854d0e' : '#5b21b6'}">${cfg.leftName}</text>

            <!-- 右侧滑动变阻器 Rp -->
            <rect x="180" y="28" width="88" height="28" rx="5" fill="#f1f5f9"/>
            <rect x="180" y="28" width="52" height="28" rx="5" fill="#ddd6fe"/>
            <rect x="180" y="28" width="88" height="28" rx="5" fill="none" stroke="${hiRes}" stroke-width="2.5"/>
            <polygon points="227,18 237,18 232,28" fill="${hiRes}"/>
            <text x="224" y="46" text-anchor="middle" font-size="9.5" font-weight="800" fill="#5b21b6">${cfg.rpSpec}</text>

            <!-- 电压表 V (0~3V) -->
            ${cfg.vOnLeft ? `
              <path d="M 68 42 L 68 104 L 164 104 L 164 42" fill="none" stroke="${hiMeter}" stroke-width="2" stroke-dasharray="4 3"/>
              <rect x="86" y="90" width="60" height="26" rx="13" fill="#fff7ed" stroke="${hiMeter}" stroke-width="2"/>
              <text x="116" y="107" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ea580c">V(0~3V)</text>
            ` : `
              <path d="M 174 42 L 174 104 L 274 104 L 274 42" fill="none" stroke="${hiMeter}" stroke-width="2" stroke-dasharray="4 3"/>
              <rect x="194" y="90" width="60" height="26" rx="13" fill="#fff7ed" stroke="${hiMeter}" stroke-width="2"/>
              <text x="224" y="107" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ea580c">V(0~3V)</text>
            `}

            <!-- 电流表 A (0~0.6A) -->
            <rect x="266" y="80" width="66" height="26" rx="13" fill="#eff6ff" stroke="${hiCurr}" stroke-width="2"/>
            <text x="299" y="97" text-anchor="middle" font-size="9" font-weight="800" fill="#2563eb">A(0~0.6A)</text>

            <!-- 底部红-绿-红安全阻值区间条 -->
            ${showBar ? `
              <rect x="${barX}" y="${barY}" width="${cfg.leftW}" height="18" rx="4" fill="#fca5a5"/>
              <rect x="${barX + cfg.leftW}" y="${barY}" width="${cfg.greenW}" height="18" rx="3" fill="#10b981"/>
              ${cfg.hasRightRed ? `<rect x="${barX + cfg.leftW + cfg.greenW}" y="${barY}" width="${cfg.rightW}" height="18" rx="4" fill="#fca5a5"/>` : ''}
              <text x="${barX + cfg.leftW + cfg.greenW / 2}" y="${barY + 13}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">${cfg.safeText}</text>
              <text x="${barX + 2}" y="${barY + 34}" text-anchor="start" font-size="9" font-weight="800" fill="#dc2626">${cfg.minLabel}</text>
              <text x="${barX + 288}" y="${barY + 34}" text-anchor="end" font-size="9" font-weight="800" fill="${cfg.hasRightRed ? '#dc2626' : '#059669'}">${cfg.maxLabel}</text>
            ` : `
              <rect x="25" y="166" width="290" height="26" rx="8" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>
              <text x="170" y="183" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">点击「▶ 在电路上动态演示」查看安全阻值区间条</text>
            `}
          </svg>
        `;
      }

      case 'range_4': {
        const showBar = demo || focus === 'resistor' || focus === 'meter';
        return `
          <svg viewBox="0 0 340 218" aria-label="并联干路限流安全阻值范围配图">
            <!-- 干路与并联支路 -->
            <path d="M 40 72 L 40 36 L 300 36 L 300 144 L 40 144 L 40 112" fill="none" stroke="${hiWire}" stroke-width="3"/>
            <path d="M 90 36 L 90 104 L 246 104 L 246 36" fill="none" stroke="${hiWire}" stroke-width="3"/>
            <path d="M 90 36 L 246 36" class="current-particles" style="--flow-dur:1.0s"/>
            <path d="M 90 104 L 246 104" class="current-particles" style="--flow-dur:1.4s"/>

            <!-- 电源 6V -->
            <rect x="22" y="72" width="36" height="40" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
            <text x="40" y="96" text-anchor="middle" font-size="10" font-weight="800" fill="#ea580c">6V</text>

            <!-- 上支路 R1=15Ω -->
            <rect x="128" y="22" width="80" height="28" rx="5" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/>
            <text x="168" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#5b21b6">R₁=15Ω</text>
            ${showBar ? `<text x="168" y="16" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2563eb">恒定 I₁=0.4A</text>` : ''}

            <!-- 下支路 Rp(50Ω 2A) -->
            <rect x="120" y="90" width="96" height="28" rx="5" fill="#f1f5f9"/>
            <rect x="120" y="90" width="60" height="28" rx="5" fill="#ddd6fe"/>
            <rect x="120" y="90" width="96" height="28" rx="5" fill="none" stroke="${hiRes}" stroke-width="2.5"/>
            <text x="168" y="108" text-anchor="middle" font-size="9.5" font-weight="800" fill="#5b21b6">Rₚ(50Ω 2A)</text>
            ${showBar ? `<text x="168" y="132" text-anchor="middle" font-size="9.5" font-weight="800" fill="#7c3aed">Iₚmax=0.2A → Rₚmin=30Ω</text>` : ''}

            <!-- 干路电流表 A(0~0.6A) -->
            <rect x="266" y="76" width="66" height="26" rx="13" fill="#eff6ff" stroke="${hiCurr}" stroke-width="2"/>
            <text x="299" y="93" text-anchor="middle" font-size="9" font-weight="800" fill="#2563eb">A(0~0.6A)</text>

            <!-- 底部红-绿安全阻值区间条 -->
            ${showBar ? `
              <rect x="25" y="166" width="135" height="18" rx="4" fill="#fca5a5"/>
              <rect x="160" y="166" width="155" height="18" rx="4" fill="#10b981"/>
              <text x="237" y="179" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">安全区 30Ω ~ 50Ω</text>
              <text x="27" y="200" text-anchor="start" font-size="9" font-weight="800" fill="#dc2626">左限 30Ω (干路A表0.6A)</text>
              <text x="313" y="200" text-anchor="end" font-size="9" font-weight="800" fill="#059669">右限 50Ω (滑变上限)</text>
            ` : `
              <rect x="25" y="166" width="290" height="26" rx="8" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>
              <text x="170" y="183" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">点击「▶ 在电路上动态演示」查看安全阻值区间条</text>
            `}
          </svg>
        `;
      }
    }
  };
})(window.OhmLab);
