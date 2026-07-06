/* 扩展题库：在已验证的原库基础上，每库补充至正好 20 道真题干。
   新增题不带 next（答题范式不依赖分支）；correct = score 最大项（唯一）。
   单选项的后果分支节点（prep_01c 等）保留在原文件，由引擎 isRealQ 过滤，不计入题库。 */
window.GAME_DATA = window.GAME_DATA || {};

window.GAME_DATA.prep = (window.GAME_DATA.prep || []).concat([
  {
    id: 'prep_13b', stage: '备孕', domain: 'prep_check', img: 'checkup',
    situation: '备孕前，了解夫妻双方家族遗传病史的主要目的是？',
    choices: [
      { text: '评估遗传病风险，必要时做遗传咨询或产前诊断', score: 10,
        feedback: '正确。地贫、染色体病等有家族聚集性，提前评估可规划干预。',
        knowledge: { concept: '家族遗传史是孕前评估的核心内容。', why: '部分遗传病按孟德尔规律遗传，携带者常无症状但可传给孩子；提前知晓能规划产前诊断。', myth: '「双方都健康就无遗传风险」——许多遗传病携带者为无症状表型。', source: '《孕前保健指南》中华医学会' } },
      { text: '没什么用，等怀孕后产检再说', score: 0,
        feedback: '错误。孕后部分干预窗口已关闭。',
        knowledge: { concept: '孕前评估优于孕后补救。', why: '', myth: '', source: '' } },
      { text: '只查女方即可', score: 0,
        feedback: '错误。男方遗传因素同样重要（约占不孕 30–40%）。',
        knowledge: { concept: '不孕需夫妻共同评估。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'prep_14', stage: '备孕', domain: 'prep_nutri', img: 'vitamins',
    situation: '备孕期及孕早期，关于碘摄入哪种做法正确？',
    choices: [
      { text: '选用加碘盐，适量吃海带、紫菜等海产品', score: 10,
        feedback: '正确。碘关乎胎儿脑发育。',
        knowledge: { concept: '碘是胎儿神经系统发育关键微量元素。', why: '孕早期缺碘可影响胎儿脑发育；碘盐＋适量海产可满足需要。', myth: '「海边居民不会缺碘」——现代饮食碘摄入个体差异大。', source: '《中国居民膳食指南》' } },
      { text: '完全不吃碘，避免甲状腺肿', score: 0,
        feedback: '错误。缺碘同样危害胎儿。',
        knowledge: { concept: '碘缺乏比碘过量更常见且危害大。', why: '', myth: '', source: '' } },
      { text: '大量吃海带猛补碘', score: 0,
        feedback: '错误。过量碘也可能干扰甲状腺功能。',
        knowledge: { concept: '碘应适量，非越多越好。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'prep_15', stage: '备孕', domain: 'prep_life', img: 'run',
    situation: '备孕期间的运动建议，正确的是？',
    choices: [
      { text: '保持每周中等强度运动（如快走、游泳），避免极端减肥', score: 10,
        feedback: '正确。适宜体重利于受孕。',
        knowledge: { concept: '适度运动改善生育力。', why: '规律中等强度运动维持健康体重与内分泌平衡；过度运动或体脂过低会抑制排卵。', myth: '「运动越多越好」——过度运动反而降低受孕率。', source: 'ACOG 备孕建议' } },
      { text: '完全不运动静养', score: 0,
        feedback: '错误。久坐与肥胖不利受孕。',
        knowledge: { concept: '久坐有害。', why: '', myth: '', source: '' } },
      { text: '为快速瘦身每天高强度训练', score: 0,
        feedback: '错误。体脂过低可致排卵停止。',
        knowledge: { concept: '过度训练抑制排卵。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'prep_16', stage: '备孕', domain: 'prep_risk', img: 'shield',
    situation: '家里养猫，备孕时要注意？',
    choices: [
      { text: '由他人清理猫砂，自己避免接触猫粪；肉类彻底煮熟', score: 10,
        feedback: '正确。防弓形虫。',
        knowledge: { concept: '弓形虫可通过猫粪和未熟肉传播。', why: '孕期初染弓形虫可致胎儿畸形；孕前注意防护可降低风险。', myth: '「养猫就必须送走」——做好防护即可，不必弃养。', source: 'CDC 弓形虫预防' } },
      { text: '自己每天铲猫砂没关系', score: 0,
        feedback: '错误。猫粪是主要传染源。',
        knowledge: { concept: '猫粪含卵囊。', why: '', myth: '', source: '' } },
      { text: '生肉更营养，多吃半熟肉', score: 0,
        feedback: '错误。未熟肉有弓形虫与致病菌风险。',
        knowledge: { concept: '肉类须煮熟。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'prep_17', stage: '备孕', domain: 'prep_nutri', img: 'pill',
    situation: '关于叶酸补充剂量，正确的是？',
    choices: [
      { text: '无高危因素者 0.4mg/天；有神经管缺陷生育史等高风险者遵医嘱用 4mg', score: 10,
        feedback: '正确。分层补充。',
        knowledge: { concept: '叶酸剂量因风险分层。', why: '普通人群 0.4mg 可预防大部分神经管缺陷；高风险者需更高剂量，须医生指导。', myth: '「所有人都要吃 4mg」——高剂量仅限高风险人群。', source: '《围受孕期增补叶酸指南》' } },
      { text: '所有人一律吃 4mg', score: 0,
        feedback: '错误。普通人群 0.4mg 足够。',
        knowledge: { concept: '普通人群 0.4mg。', why: '', myth: '', source: '' } },
      { text: '怀孕后再开始吃就行', score: 0,
        feedback: '错误。神经管在怀孕 28 天内闭合，须提前补。',
        knowledge: { concept: '须孕前 3 个月开始。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'prep_18', stage: '备孕', domain: 'prep_life', img: 'warning',
    situation: '备孕期间咖啡因摄入，建议是？',
    choices: [
      { text: '控制咖啡因 <200mg/天（约 1–2 杯咖啡），最好逐步减少', score: 10,
        feedback: '正确。过量咖啡因不利受孕。',
        knowledge: { concept: '咖啡因过量影响受孕与妊娠。', why: '高剂量咖啡因与受孕延迟、流产风险升高相关；建议 <200mg/天。', myth: '「茶不算咖啡因」——茶、可乐、巧克力也含咖啡因。', source: 'ACOG' } },
      { text: '随便喝，不影响', score: 0,
        feedback: '错误。过量不利。',
        knowledge: { concept: '需限量。', why: '', myth: '', source: '' } },
      { text: '完全靠功能饮料提神', score: 0,
        feedback: '错误。功能饮料咖啡因与糖都高。',
        knowledge: { concept: '功能饮料不适合备孕。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'prep_19', stage: '备孕', domain: 'prep_risk', img: 'shield',
    situation: '备孕及孕早期，关于环境毒物（染发、装修、农药）的做法？',
    choices: [
      { text: '尽量避免染发剂/油漆/农药等化学暴露，新房充分通风后再入住', score: 10,
        feedback: '正确。减少致畸暴露。',
        knowledge: { concept: '减少环境化学物暴露。', why: '部分有机溶剂、重金属有潜在致畸或内分泌干扰作用，孕前尽量减少接触。', myth: '「闻一下没关系」——累积与个体敏感需谨慎。', source: '环境优生学建议' } },
      { text: '照常频繁染发', score: 0,
        feedback: '错误。化学成分经皮吸收。',
        knowledge: { concept: '减少染发。', why: '', myth: '', source: '' } },
      { text: '装修后立即入住', score: 0,
        feedback: '错误。甲醛等需通风散发。',
        knowledge: { concept: '通风后再入住。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'prep_20', stage: '备孕', domain: 'prep_risk', img: 'shield',
    situation: '备孕及孕早期用药，正确的做法是？',
    choices: [
      { text: '不自行服药，任何用药先咨询医生，并告知备孕计划', score: 10,
        feedback: '正确。许多药物影响卵子/胚胎。',
        knowledge: { concept: '备孕用药须谨慎。', why: '部分药物（某些抗生素、解热镇痛、精神类药）可能致畸或影响受孕；就医时主动说明备孕计划。', myth: '「感冒吃点药没关系」——部分药可影响生殖或经胎盘。', source: 'FDA 妊娠用药分级' } },
      { text: '照常自己买药吃', score: 0,
        feedback: '错误。自行用药风险高。',
        knowledge: { concept: '勿自行用药。', why: '', myth: '', source: '' } },
      { text: '等症状重了再去医院', score: 0,
        feedback: '错误。延误可能增加风险。',
        knowledge: { concept: '早咨询。', why: '', myth: '', source: '' } }
    ]
  }
]);

window.GAME_DATA.pregnancy = (window.GAME_DATA.pregnancy || []).concat([
  {
    id: 'pg_14', stage: '孕期', domain: 'pg_health', img: 'test',
    situation: '孕早期 NT（颈项透明层）筛查的最佳检查孕周是？',
    choices: [
      { text: '孕 11–13⁺⁶ 周', score: 10,
        feedback: '正确。此窗期测值最准。',
        knowledge: { concept: 'NT 在 11–13⁺⁶ 周做。', why: '此时胎儿大小合适、淋巴回流未建立，NT 增厚与染色体异常相关；过早过晚都不可靠。', myth: '「任何孕周都能做 NT」——超过 14 周淋巴已回流，意义下降。', source: '母体血清学筛查规范' } },
      { text: '孕 6–8 周', score: 0,
        feedback: '错误。胎儿过小无法评估。',
        knowledge: { concept: '过早不可行。', why: '', myth: '', source: '' } },
      { text: '孕 20 周以后', score: 0,
        feedback: '错误。已错过最佳窗。',
        knowledge: { concept: '过晚失效。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pg_15', stage: '孕期', domain: 'pg_nutri', img: 'plate',
    situation: '孕期预防缺铁性贫血，正确的是？',
    choices: [
      { text: '多吃红肉、动物血、深绿蔬菜，必要时补铁剂（遵医嘱）', score: 10,
        feedback: '正确。铁需求随孕周大增。',
        knowledge: { concept: '孕期需增加铁摄入。', why: '胎儿造血与母体血容量扩张使铁需求翻倍；缺铁致贫血、乏力、早产风险升。', myth: '「贫血靠红糖水就行」——植物性铁吸收率低，必要时需铁剂。', source: '《中国居民膳食指南》孕期' } },
      { text: '只喝红糖水补铁', score: 0,
        feedback: '错误。吸收差，难达标。',
        knowledge: { concept: '红糖非补铁良方。', why: '', myth: '', source: '' } },
      { text: '完全不吃肉', score: 0,
        feedback: '错误。动物性铁吸收率高。',
        knowledge: { concept: '适量红肉有益。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pg_16', stage: '孕期', domain: 'pg_safety', img: 'support',
    situation: '孕期乘坐汽车，安全带正确系法是？',
    choices: [
      { text: '腰带置于大腿与髋部（腹下）、肩带跨胸肩，不压腹部', score: 10,
        feedback: '正确。既安全又不压胎。',
        knowledge: { concept: '孕期安全带避开腹部。', why: '正确系法在急刹时由骨盆与胸廓受力，保护胎儿；腰带压腹反而危险。', myth: '「怕勒着就不系」——不系带事故风险更高。', source: 'NHTSA 孕期乘车' } },
      { text: '腰带直接勒在肚子上', score: 0,
        feedback: '错误。撞击时伤胎儿。',
        knowledge: { concept: '腰带不可压腹。', why: '', myth: '', source: '' } },
      { text: '为舒服不系安全带', score: 0,
        feedback: '错误。极度危险。',
        knowledge: { concept: '必须系带。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pg_17', stage: '孕期', domain: 'pg_danger', img: 'warning',
    situation: '孕期出现阴道出血，正确处理是？',
    choices: [
      { text: '无论孕周都及时就医评估', score: 10,
        feedback: '正确。出血可能是流产、胎盘等问题信号。',
        knowledge: { concept: '孕期阴道出血须就医。', why: '早孕期出血需排除宫外孕/流产；中晚孕需排查胎盘前置/早剥等，均不可大意。', myth: '「一点点血没事」——任何量出血都应评估。', source: '妇产科学诊疗规范' } },
      { text: '在家观察不去医院', score: 0,
        feedback: '错误。可能延误病情。',
        knowledge: { concept: '须就医。', why: '', myth: '', source: '' } },
      { text: '自行吃保胎药', score: 0,
        feedback: '错误。先查明原因再处理。',
        knowledge: { concept: '勿自行用药。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pg_18', stage: '孕期', domain: 'pg_monitor', img: 'pulse',
    situation: '孕晚期数胎动，推荐做法是？',
    choices: [
      { text: '固定时间数，2 小时内感受到 ≥10 次胎动通常正常；明显减少及时就医', score: 10,
        feedback: '正确。胎动减少提示缺氧风险。',
        knowledge: { concept: '胎动是胎儿安危的简易信号。', why: '足月后胎儿活动有节律；2 小时 <10 次或较平日减半提示需评估，防宫内缺氧。', myth: '「晚上不动就是在睡觉没关系」——持续明显减弱仍需关注。', source: '胎心胎动监测指南' } },
      { text: '从不数，等产检', score: 0,
        feedback: '错误。数胎动能早发现异常。',
        knowledge: { concept: '应主动数。', why: '', myth: '', source: '' } },
      { text: '胎动多就是健康，少了也没事', score: 0,
        feedback: '错误。明显减少或剧烈后骤停都危险。',
        knowledge: { concept: '减少更需警惕。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pg_19', stage: '孕期', domain: 'pg_nutri', img: 'plate',
    situation: '关于孕期 DHA（Omega-3）补充，正确的是？',
    choices: [
      { text: '每周吃 2–3 次低汞鱼类（如三文鱼、沙丁鱼），必要时补 DHA', score: 10,
        feedback: '正确。DHA 助胎儿脑眼发育。',
        knowledge: { concept: 'DHA 支持胎儿神经与视觉发育。', why: 'DHA 是脑与视网膜重要成分；低汞鱼类安全，高汞鱼（鲨鱼、剑鱼）应避免。', myth: '「吃鱼越多越好」——高汞大型鱼反而有害。', source: '《中国居民膳食指南》' } },
      { text: '多吃鲨鱼、剑鱼补 DHA', score: 0,
        feedback: '错误。这些鱼汞含量高。',
        knowledge: { concept: '避高汞鱼。', why: '', myth: '', source: '' } },
      { text: '完全不吃鱼虾', score: 0,
        feedback: '错误。错失优质 DHA 与蛋白。',
        knowledge: { concept: '适量鱼虾有益。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pg_20', stage: '孕期', domain: 'pg_danger', img: 'warning',
    situation: '孕期出现持续或剧烈腹痛，正确处理是？',
    choices: [
      { text: '及时就医评估，区分生理性牵拉痛与急腹症', score: 10,
        feedback: '正确。腹痛原因多样需鉴别。',
        knowledge: { concept: '孕期腹痛须警惕。', why: '圆韧带牵拉可致短暂隐痛，但持续/剧烈痛可能提示胎盘早剥、阑尾炎等急症，须尽快就诊。', myth: '「忍忍就过去了」——剧烈腹痛勿拖延。', source: '妇产科学诊疗规范' } },
      { text: '自己热敷忍着', score: 0,
        feedback: '错误。可能掩盖急症。',
        knowledge: { concept: '勿自行处理。', why: '', myth: '', source: '' } },
      { text: '吃止痛药压一压', score: 0,
        feedback: '错误。未明原因前勿用药。',
        knowledge: { concept: '勿盲目用药。', why: '', myth: '', source: '' } }
    ]
  }
]);

window.GAME_DATA.delivery = (window.GAME_DATA.delivery || []).concat([
  {
    id: 'dl_13b', stage: '分娩', domain: 'dl_sign', img: 'labor',
    situation: '区分真宫缩与假宫缩，正确的是？',
    choices: [
      { text: '真宫缩规律且渐强、休息不缓解、常伴见红或宫颈变化', score: 10,
        feedback: '正确。真宫缩推动产程。',
        knowledge: { concept: '真宫缩规律渐进。', why: '真宫缩间隔渐短、强度增加、始于后背向前腹，改变体位不缓解；假宫缩不规则、休息可减轻。', myth: '「肚子一紧就要去医院」——假宫缩常休息后好转。', source: '产程管理指南' } },
      { text: '肚子偶尔发紧就是马上生了', score: 0,
        feedback: '错误。可能为布拉克斯顿假宫缩。',
        knowledge: { concept: '假宫缩非临产。', why: '', myth: '', source: '' } },
      { text: '只有破水才算宫缩', score: 0,
        feedback: '错误。破水与宫缩是两回事。',
        knowledge: { concept: '破水≠宫缩。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'dl_13c', stage: '分娩', domain: 'dl_water', img: 'water',
    situation: '怀疑破水（羊水流出）后，正确做法是？',
    choices: [
      { text: '立即平躺/侧卧、垫高臀部，尽快就医，不盆浴', score: 10,
        feedback: '正确。防脐带脱垂与感染。',
        knowledge: { concept: '破水后应减少直立活动。', why: '羊水流出后脐带可能随重力脱垂压迫胎儿；平卧并尽快入院可降低风险、防逆行感染。', myth: '「破水了先洗个澡」——盆浴增加感染风险，应直接就医。', source: '产科急症处理' } },
      { text: '继续走动做家务', score: 0,
        feedback: '错误。增加脐带脱垂风险。',
        knowledge: { concept: '避免走动。', why: '', myth: '', source: '' } },
      { text: '先泡个热水澡再去医院', score: 0,
        feedback: '错误。盆浴易感染。',
        knowledge: { concept: '禁盆浴。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'dl_13d', stage: '分娩', domain: 'dl_mode', img: 'birth',
    situation: '关于顺产侧切（会阴切开），正确的是？',
    choices: [
      { text: '非常规进行，仅在胎儿窘迫、肩难产等医学指征时由医生决定', score: 10,
        feedback: '正确。避免滥用侧切。',
        knowledge: { concept: '侧切应有医学指征。', why: '常规侧切并无益处，过度切割延长恢复；仅在需尽快结束分娩或保护母婴时实施。', myth: '「顺产都要侧切」——现代产科提倡保护性会阴，减少不必要切开。', source: 'WHO 正常分娩监测' } },
      { text: '每个顺产都必须侧切', score: 0,
        feedback: '错误。非常规操作。',
        knowledge: { concept: '非必须。', why: '', myth: '', source: '' } },
      { text: '自己要求切小点', score: 0,
        feedback: '错误。由指征决定，非个人尺寸。',
        knowledge: { concept: '依指征。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'dl_13e', stage: '分娩', domain: 'dl_baby', img: 'skin',
    situation: '新生儿 Apgar 评分主要评估什么？',
    choices: [
      { text: '出生后 1 和 5 分钟评估心率、呼吸、肌张力、反射、肤色，7 分以上通常良好', score: 10,
        feedback: '正确。快速判断新生儿状态。',
        knowledge: { concept: 'Apgar 是新生儿即刻评估。', why: '五项各 0–2 分共 10 分；低分提示需复苏干预，动态复评反映恢复情况。', myth: '「评分低就是脑瘫」——单项低分受多种因素短时影响，需结合随访。', source: '新生儿复苏指南' } },
      { text: '只数心跳就行', score: 0,
        feedback: '错误。需多维度评估。',
        knowledge: { concept: '多维评估。', why: '', myth: '', source: '' } },
      { text: '出生后评一次即可', score: 0,
        feedback: '错误。常评 1 分与 5 分（必要时 10 分）。',
        knowledge: { concept: '多次复评。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'dl_13f', stage: '分娩', domain: 'dl_recover', img: 'blood',
    situation: '产后恶露（阴道出血）正常的描述是？',
    choices: [
      { text: '由红转淡最终白色，总量渐少，通常持续 4–6 周；若突然增多或有臭味就医', score: 10,
        feedback: '正确。恶露是子宫恢复过程。',
        knowledge: { concept: '恶露分阶段消退。', why: '早期血性、渐变浆液与白色；异常臭味的增多提示感染或残留，需就诊。', myth: '「干净几天又出血就是月经」——早期反复大量出血需排查残留。', source: '产后护理常规' } },
      { text: '一周内就该完全干净', score: 0,
        feedback: '错误。通常需数周。',
        knowledge: { concept: '持续数周。', why: '', myth: '', source: '' } },
      { text: '恶露有臭味是正常的', score: 0,
        feedback: '错误。臭味提示感染。',
        knowledge: { concept: '臭味异常。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'dl_13g', stage: '分娩', domain: 'dl_sign', img: 'warning',
    situation: '「见红」与「破水」的区别，正确的是？',
    choices: [
      { text: '见红是宫颈黏液混少量血，常先于临产；破水是羊水不受控流出，需尽快就医', score: 10,
        feedback: '正确。两者处理不同。',
        knowledge: { concept: '见红与破水性质不同。', why: '见红多为临产先兆可观察；破水意味着胎膜已破，需防感染与脱垂，应入院。', myth: '「见红就要立刻冲医院」——单纯见红无规律宫缩可暂观察。', source: '产程识别' } },
      { text: '见红和破水是一回事', score: 0,
        feedback: '错误。处理不同。',
        knowledge: { concept: '不同。', why: '', myth: '', source: '' } },
      { text: '破水可以慢慢等', score: 0,
        feedback: '错误。破水应尽早入院。',
        knowledge: { concept: '破水紧迫。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'dl_13h', stage: '分娩', domain: 'dl_recover', img: 'shield',
    situation: '顺产后排尿，建议是？',
    choices: [
      { text: '产后 4–6 小时内尽早排尿，排尿困难及时告知医护', score: 10,
        feedback: '正确。防尿潴留。',
        knowledge: { concept: '产后尽早排尿。', why: '分娩后膀胱受压感觉迟钝，尿潴留可影响子宫收缩致出血；及时排空很重要。', myth: '「没尿意就不用排」——产后应定时尝试排尿。', source: '产后护理常规' } },
      { text: '有尿意也憋着', score: 0,
        feedback: '错误。尿潴留危险。',
        knowledge: { concept: '勿憋尿。', why: '', myth: '', source: '' } },
      { text: '产后一天不排尿正常', score: 0,
        feedback: '错误。超时应干预。',
        knowledge: { concept: '须及时排。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'dl_14', stage: '分娩', domain: 'dl_mode', img: 'birth',
    situation: '关于无痛分娩（硬膜外镇痛），正确的是？',
    choices: [
      { text: '是安全成熟的镇痛方式，可显著减轻产痛，多数不明显延长产程', score: 10,
        feedback: '正确。现代无痛分娩很成熟。',
        knowledge: { concept: '无痛分娩安全有效。', why: '硬膜外镇痛阻断痛觉传导，产妇可休息蓄力；规范操作下对胎儿影响小，不必然延长产程。', myth: '「打无痛会腰疼/傻孩子」——无证据支持，获益明确。', source: '产科镇痛指南' } },
      { text: '打了就完全不能用力', score: 0,
        feedback: '错误。镇痛不剥夺用力能力。',
        knowledge: { concept: '仍可配合用力。', why: '', myth: '', source: '' } },
      { text: '尽量忍着别打', score: 0,
        feedback: '错误。过度疼痛不利产程与母婴。',
        knowledge: { concept: '不必硬忍。', why: '', myth: '', source: '' } }
    ]
  }
]);

window.GAME_DATA.parenting = (window.GAME_DATA.parenting || []).concat([
  {
    id: 'pr_14', stage: '育儿', domain: 'pr_feed', img: 'breast',
    situation: '挤出的母乳如何安全储存？',
    choices: [
      { text: '室温 ≤4 小时，冷藏(4℃) ≤4 天，冷冻(-18℃) 约 3–6 个月；解冻后 24 小时内喝完且不复冻', score: 10,
        feedback: '正确。分层储存有讲究。',
        knowledge: { concept: '母乳储存有温度时限。', why: '细菌随温度时间增殖；冷藏/冷冻延长安全期，解冻后复冻破坏营养且增菌。', myth: '「冻过的母乳没营养」——正确冷冻营养损失很小。', source: 'CDC 母乳储存' } },
      { text: '室温放一整天也行', score: 0,
        feedback: '错误。室温易变质。',
        knowledge: { concept: '室温限时。', why: '', myth: '', source: '' } },
      { text: '解冻后再次冷冻', score: 0,
        feedback: '错误。复冻增菌损营养。',
        knowledge: { concept: '不复冻。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pr_15', stage: '育儿', domain: 'pr_safe', img: 'crib',
    situation: '婴儿睡眠安全，正确的是？',
    choices: [
      { text: '仰卧睡、硬质平面、不加枕头软被，与父母同房不同床', score: 10,
        feedback: '正确。显著降低猝死风险。',
        knowledge: { concept: '仰卧、硬质床面防 SIDS。', why: '仰卧减少口鼻遮挡；软物与俯睡是婴儿猝死综合征(SIDS)风险因素；同房不同床兼顾安全与便利。', myth: '「侧睡也行」——侧睡易翻成俯卧，不如仰卧安全。', source: 'AAP 婴儿睡眠安全' } },
      { text: '趴睡更踏实', score: 0,
        feedback: '错误。增加猝死风险。',
        knowledge: { concept: '禁趴睡。', why: '', myth: '', source: '' } },
      { text: '床上堆满软玩具', score: 0,
        feedback: '错误。遮挡口鼻风险。',
        knowledge: { concept: '床面简洁。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pr_16', stage: '育儿', domain: 'pr_screen', img: 'test',
    situation: '新生儿听力筛查应在何时做？',
    choices: [
      { text: '出生后出院前完成初筛，未过者 42 天内复筛，仍异常转诊断', score: 10,
        feedback: '正确。早筛早干预。',
        knowledge: { concept: '听力筛查在新生儿期。', why: '早发型听力损失影响语言发育；初筛-复筛-诊断路径可尽早干预，抓住语言关键期。', myth: '「听不见等大点再看」——延误错过语言发育窗口。', source: '新生儿疾病筛查规范' } },
      { text: '等 1 岁再查', score: 0,
        feedback: '错误。错过语言关键期。',
        knowledge: { concept: '须早筛。', why: '', myth: '', source: '' } },
      { text: '不查也没事', score: 0,
        feedback: '错误。隐匿性损失常见。',
        knowledge: { concept: '需筛查。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pr_17', stage: '育儿', domain: 'pr_develop', img: 'play',
    situation: '关于「俯趴时间（tummy time）」，正确的是？',
    choices: [
      { text: '清醒时每天多次、每次数分钟俯趴，锻炼颈肩臂力，预防扁头', score: 10,
        feedback: '正确。促进运动发育。',
        knowledge: { concept: '俯趴助运动与头型。', why: '俯趴增强颈背肌肉、促双侧发育，并减少长期仰卧致扁头；须在清醒有人看护时进行。', myth: '「怕累就不趴」——适度俯趴有益且安全（非睡眠时）。', source: 'AAP 发育建议' } },
      { text: '睡觉时也俯趴锻炼', score: 0,
        feedback: '错误。睡眠须仰卧。',
        knowledge: { concept: '仅清醒时。', why: '', myth: '', source: '' } },
      { text: '完全不需要俯趴', score: 0,
        feedback: '错误。不利肌发育。',
        knowledge: { concept: '需俯趴。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pr_18', stage: '育儿', domain: 'pr_recover', img: 'mood',
    situation: '产后避孕与排卵恢复，正确的是？',
    choices: [
      { text: '即使哺乳、月经未复潮，也可能已恢复排卵，需避孕；剖宫产后一般间隔 18–24 个月再孕', score: 10,
        feedback: '正确。排卵可早于月经。',
        knowledge: { concept: '产后排卵可先于月经。', why: '哺乳期闭经不等于无排卵，意外妊娠风险存在；子宫瘢痕愈合需时间，短间隔再孕增风险。', myth: '「喂奶就不会怀孕」——纯哺乳闭经避孕法失败率不低。', source: '产后避孕共识' } },
      { text: '没来月经就不会怀孕', score: 0,
        feedback: '错误。排卵可先恢复。',
        knowledge: { concept: '排卵先于月经。', why: '', myth: '', source: '' } },
      { text: '剖完半年就能再怀', score: 0,
        feedback: '错误。瘢痕愈合需更久。',
        knowledge: { concept: '间隔需足够。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pr_19', stage: '育儿', domain: 'pr_feed', img: 'growth',
    situation: '怎样判断母乳是否够吃？',
    choices: [
      { text: '看体重稳步增长、每天 ≥6 次湿尿裤、排便正常；而非仅凭乳房胀感', score: 10,
        feedback: '正确。客观指标为准。',
        knowledge: { concept: '以体重与尿量判断摄入。', why: '婴儿体重曲线与排尿数是摄入的客观证据；乳房胀感受体质影响，不能单独判断不足。', myth: '「不胀就是没奶」——奶量靠供需调节，胀感非唯一指标。', source: '母乳喂养评估' } },
      { text: '只凭妈妈乳房胀不胀', score: 0,
        feedback: '错误。不客观。',
        knowledge: { concept: '不以胀感判断。', why: '', myth: '', source: '' } },
      { text: '宝宝哭就是没吃饱', score: 0,
        feedback: '错误。哭因很多（困、不适）。',
        knowledge: { concept: '哭≠饿。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pr_20', stage: '育儿', domain: 'pr_safe', img: 'crib',
    situation: '带婴儿乘车，正确的做法是？',
    choices: [
      { text: '使用后排反向安装的儿童安全座椅，绝不坐前排安全气囊旁', score: 10,
        feedback: '正确。安全座椅大幅降低伤亡。',
        knowledge: { concept: '婴儿须坐安全座椅。', why: '儿童安全座椅显著降低交通事故伤亡；反向安装更好保护头颈，前排气囊对婴儿致命。', myth: '「抱着就行」——急刹时成人根本抱不住。', source: 'AAP 乘车安全' } },
      { text: '大人抱着坐前排', score: 0,
        feedback: '错误。气囊与急刹都极危险。',
        knowledge: { concept: '禁抱坐前排。', why: '', myth: '', source: '' } },
      { text: '系成人安全带即可', score: 0,
        feedback: '错误。成人带不适合婴儿体型。',
        knowledge: { concept: '须专用座椅。', why: '', myth: '', source: '' } }
    ]
  }
]);
