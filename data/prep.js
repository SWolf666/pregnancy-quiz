window.GAME_DATA = window.GAME_DATA || {};
window.GAME_DATA.prep = [
  {
    id: 'prep_01',
    domain: 'prep_check',
    img: 'checkup',
    situation: '你和伴侣决定开始备孕。今天走进妇幼保健院的孕前门诊，医生问你们：准备从哪一步开始？',
    choices: [
      { text: '夫妻双方一起做孕前优生健康检查', next: 'prep_02', score: 10, feedback: '非常专业！孕前检查是科学备孕的第一步。',
        knowledge: { concept: '夫妻双方一起做孕前优生健康检查', why: '孕前检查能提前发现叶酸代谢、地中海贫血、传染病、精液异常等可干预风险，把问题挡在怀上之前。', myth: '误区：备孕只是女方的事，男方不用查。', source: '《孕前保健指南》' } },
      { text: '只让女方去做检查', next: 'prep_02', score: 0, feedback: '不孕因素中男方约占30–40%，只查一方会漏掉问题。',
        knowledge: { concept: '正确做法：夫妻双方同步检查，男方精液检查同样重要。', why: '男性因素约占不孕的30–40%，只查女方会漏掉精子质量、精索静脉曲张等问题。' } },
      { text: '不检查，直接试孕', next: 'prep_01c', score: 0, feedback: '跳过检查可能错过可干预的风险。',
        knowledge: { concept: '正确做法：先检查再试孕。', why: '部分遗传病、Torch感染、甲状腺问题在孕前干预效果最好，跳过检查可能错过干预窗口。' } }
    ]
  },
  {
    id: 'prep_01c',
    domain: 'prep_check',
    img: 'warning',
    situation: '半年后一直没怀上，复查才发现是男方精索静脉曲张导致精子质量差，错过了更早干预的时机……',
    choices: [
      { text: '明白了，下次一定双方同步检查', next: 'prep_02', score: 0, feedback: '吃一堑长一智，科学备孕从检查开始。',
        knowledge: { concept: '不孕不育需夫妻共同评估，早发现早干预能少走弯路。', why: '男方因素占比高，双方同步检查才能快速定位问题、尽早处理。' } }
    ]
  },
  {
    id: 'prep_02',
    domain: 'prep_nutri',
    img: 'pill',
    situation: '确定要补叶酸了。关于叶酸，正确的做法是什么？',
    choices: [
      { text: '女方提前3个月每天补0.4mg叶酸，持续到孕早期', next: 'prep_03', score: 10, feedback: '正确！叶酸能有效预防神经管缺陷。',
        knowledge: { concept: '女方提前3个月每天补0.4mg叶酸，持续至孕早期。', why: '胎儿神经管在孕早期（约28天内）快速闭合，叶酸参与DNA合成，需提前储备才能预防神经管缺陷。', myth: '误区：等怀孕后再补叶酸也来得及。', source: '《中国居民膳食指南》' } },
      { text: '等怀孕后再吃也来得及', next: 'prep_03', score: 0, feedback: '神经管在孕早期（约28天内）就闭合，等发现怀孕常已错过。',
        knowledge: { concept: '正确做法：备孕阶段就开始补叶酸。', why: '发现怀孕时常已错过神经管闭合窗口，临时补来不及。' } },
      { text: '多吃绿叶菜就够了，不用吃药', next: 'prep_03', score: 0, feedback: '食补叶酸吸收率低，难以稳定达到预防剂量。',
        knowledge: { concept: '正确做法：食补+制剂补充。', why: '天然食物叶酸生物利用率约50%，仅靠饮食难以满足预防剂量需求。' } }
    ]
  },
  {
    id: 'prep_03',
    domain: 'prep_life',
    img: 'scale',
    situation: '备孕期间，体重管理该怎么做？',
    choices: [
      { text: '把BMI调整到18.5–24的正常范围，均衡饮食', next: 'prep_04', score: 10, feedback: '体重达标能显著改善排卵和妊娠结局。',
        knowledge: { concept: '把BMI调整到18.5–24的正常范围再备孕。', why: '过胖或过瘦都会扰乱激素和排卵，健康体重能改善受孕率与妊娠结局。', myth: '误区：备孕要猛吃增肥。', source: '《中国居民膳食指南》' } },
      { text: '拼命进补、猛吃增肥', next: 'prep_04', score: 0, feedback: '过度肥胖会增加妊娠糖尿病、巨大儿风险。',
        knowledge: { concept: '正确做法：均衡营养而非暴饮暴食。', why: '过度肥胖会干扰代谢与排卵，增加妊娠糖尿病、巨大儿风险。' } },
      { text: '节食减肥到很瘦', next: 'prep_04', score: 0, feedback: '体重过低会引起闭经、排卵障碍。',
        knowledge: { concept: '正确做法：体重过低也需纠正。', why: '体脂过低会抑制下丘脑功能，导致月经不调甚至不排卵。' } }
    ]
  },
  {
    id: 'prep_04',
    domain: 'prep_life',
    img: 'nosmoke',
    situation: '生活作息方面，你们要怎么调整？',
    choices: [
      { text: '双方都戒烟戒酒，咖啡因控制在每天一杯以内', next: 'prep_05', score: 10, feedback: '烟酒和过量咖啡因都会影响卵子和精子质量。',
        knowledge: { concept: '双方戒烟酒，咖啡因<200mg/天（约1杯中杯咖啡）。', why: '烟草酒精损伤卵子和精子DNA，过量咖啡因关联流产风险升高。', myth: '误区：只让女方戒就行，男方照常。', source: 'WHO生育健康建议' } },
      { text: '只让女方戒，男方照常', next: 'prep_05', score: 5, feedback: '男方烟酒同样会损伤精子DNA，影响受孕和胚胎质量。',
        knowledge: { concept: '正确做法：夫妻双方共同戒除。', why: '烟草酒精会降低精子活力、升高畸形率，影响受孕与胚胎质量。' } },
      { text: '和平时一样，没影响', next: 'prep_05', score: 0, feedback: '烟酒是明确的生殖毒性因素，不能忽视。',
        knowledge: { concept: '正确做法：严格避免烟酒。', why: '烟酒可致配子质量下降、流产风险升高，是明确生殖毒性因素。' } }
    ]
  },
  {
    id: 'prep_05',
    domain: 'prep_risk',
    img: 'vaccine',
    situation: '用药和疫苗，你要注意什么？',
    choices: [
      { text: '停用可能致畸的药，并查风疹抗体，阴性先接种', next: 'prep_06', score: 10, feedback: '很周全！有些药和感染在孕前就要处理。',
        knowledge: { concept: '停用可能致畸的药，查风疹抗体，阴性先接种（接种后避孕1个月）。', why: '部分药物（如异维A酸）和风疹病毒感染在孕早期可致胎儿畸形，孕前处理最安全。', myth: '误区：感冒随便吃点药就行。', source: '《孕前保健指南》' } },
      { text: '感冒了随便吃点药就行', next: 'prep_06', score: 0, feedback: '很多常用药孕期禁用，备孕也要谨慎。',
        knowledge: { concept: '正确做法：备孕期用药先咨询医生。', why: '很多复方感冒药含孕期慎用成分，自行服用有风险。' } },
      { text: '疫苗没必要，平时很健康', next: 'prep_06', score: 0, feedback: '风疹等病毒感染在孕早期可致胎儿畸形。',
        knowledge: { concept: '正确做法：孕前核查风疹等疫苗接种史。', why: '风疹等病毒感染在孕早期可致胎儿畸形，缺乏保护者需提前补种。' } }
    ]
  },
  {
    id: 'prep_06',
    domain: 'prep_check',
    img: 'calendar',
    situation: '想提高受孕概率，同房频率怎么安排？',
    choices: [
      { text: '用排卵试纸/基础体温找到排卵期，每2–3天同房一次', next: 'prep_07', score: 10, feedback: '科学又可持续，精子质量也有保障。',
        knowledge: { concept: '用排卵试纸/基础体温找排卵期，每2–3天同房一次。', why: '规律排卵者排卵期约在下次月经前14天；适度频率既覆盖排卵期又保证精子质量。', myth: '误区：每天同房次数越多概率越高。', source: '妇产科学（第9版）' } },
      { text: '每天同房，次数越多概率越高', next: 'prep_07', score: 5, feedback: '过频反而会降低精子浓度和活力。',
        knowledge: { concept: '正确做法：适度频率，约每2–3天一次。', why: '每日同房会使精子数量和活力下降，适度更有利受孕。' } },
      { text: '顺其自然，从不计算', next: 'prep_07', score: 0, feedback: '如果对周期不了解，可能错过排卵期。',
        knowledge: { concept: '正确做法：了解自身周期、抓住排卵期。', why: '月经不规律者更需监测排卵，盲目顺其自然易错过窗口。' } }
    ]
  },
  {
    id: 'prep_07',
    domain: 'prep_risk',
    img: 'heart',
    situation: '如果你有慢性病（如甲亢、糖尿病），备孕前应怎么办？',
    choices: [
      { text: '先到专科把病情控制稳定，再开始备孕', next: 'prep_08', score: 10, feedback: '负责任的决定，慢病稳定后妊娠更安全。',
        knowledge: { concept: '慢性病（甲亢/糖尿病）先控制稳定再备孕。', why: '未控制的慢病会增加流产、畸形、早产风险，达标后妊娠更安全。', myth: '误区：带着药直接怀，应该没事。', source: '妇产科学（第9版）' } },
      { text: '带着药直接怀，应该没事', next: 'prep_08', score: 0, feedback: '部分药物和未控制的慢病会增加母胎风险。',
        knowledge: { concept: '正确做法：先治疗达标再备孕。', why: '高血糖、甲亢未控制会危害母胎，需专科评估后调整方案。' } },
      { text: '我没觉得不舒服，应该没病', next: 'prep_08', score: 0, feedback: '很多慢病早期无症状，备孕检查能早发现。',
        knowledge: { concept: '正确做法：备孕时筛查甲状腺、血糖等指标。', why: '亚临床甲功/血糖异常也影响妊娠，早筛早治。' } }
    ]
  },
  {
    id: 'prep_08',
    domain: 'prep_risk',
    img: 'tooth',
    situation: '备孕时，你的口腔健康该注意什么？',
    choices: [
      { text: '提前看牙医，治疗龋齿和牙龈炎', next: 'prep_09', score: 10, feedback: '很细心！孕期牙病处理受限。',
        knowledge: { concept: '提前看牙医，治疗龋齿和牙龈炎。', why: '孕期雌激素升高易致牙龈炎、牙周炎，孕前治疗可避免孕期受限与感染。', myth: '误区：孕期牙疼随便治就行。', source: '《口腔预防适宜技术指南》' } },
      { text: '牙疼再说，孕期也能随便治', next: 'prep_09', score: 0, feedback: '孕期很多治疗（尤其拍片、用药）受限。',
        knowledge: { concept: '正确做法：孕前搞定牙病。', why: '孕期口腔治疗窗口窄，急症才处理，孕前治疗最稳妥。' } },
      { text: '刷牙出血正常，不用管', next: 'prep_09', score: 0, feedback: '出血常是牙龈炎信号，别忽视。',
        knowledge: { concept: '正确做法：出血也需清洁和就医。', why: '孕期牙龈出血多为激素性牙龈炎，放任会加重感染。' } }
    ]
  },
  {
    id: 'prep_09',
    domain: 'prep_risk',
    img: 'shield',
    situation: '工作和生活环境里，备孕要注意什么？',
    choices: [
      { text: '远离化学毒物、辐射和高温环境，必要时调整岗位', next: 'prep_10', score: 10, feedback: '环境风险常被忽略，做得很对。',
        knowledge: { concept: '远离化学毒物、辐射和高温环境，必要时调整岗位。', why: '有机溶剂、重金属、放射线、长期高温可损伤配子质量与胎儿发育。', myth: '误区：只注意女方环境就行。', source: '职业卫生与生殖健康指南' } },
      { text: '照常接触，没关系', next: 'prep_10', score: 0, feedback: '部分职业暴露确有生殖毒性。',
        knowledge: { concept: '正确做法：做好防护或调岗。', why: '长期接触某些化学物质、辐射、农药会增加不良妊娠风险。' } },
      { text: '只注意女方环境就行', next: 'prep_10', score: 5, feedback: '男方同样受环境毒素影响精子。',
        knowledge: { concept: '正确做法：双方都注意防护。', why: '环境毒素可损伤精子DNA，备孕需双方防护。' } }
    ]
  },
  {
    id: 'prep_10',
    domain: 'prep_life',
    img: 'mind',
    situation: '备孕压力大、月经都乱了，你该？',
    choices: [
      { text: '规律作息、适度放松，必要时寻求心理疏导', next: 'prep_11', score: 10, feedback: '身心同调，很科学。',
        knowledge: { concept: '规律作息、适度放松，必要时寻求心理疏导。', why: '长期压力、焦虑会干扰下丘脑-垂体-卵巢轴，影响排卵；睡眠运动放松有助月经规律。', myth: '误区：熬夜刷手机能解压。', source: '《孕产妇心理健康管理指南》' } },
      { text: '压力大就熬夜刷手机解压', next: 'prep_11', score: 0, feedback: '熬夜反而加重内分泌紊乱。',
        knowledge: { concept: '正确做法：规律作息、限制屏幕时间。', why: '睡眠不足会进一步扰乱激素，加重内分泌紊乱。' } },
      { text: '顺其自然但完全不运动不社交', next: 'prep_11', score: 5, feedback: '适度社交和运动有助于减压。',
        knowledge: { concept: '正确做法：保持运动与社会支持。', why: '运动和社会支持是有效减压方式，孤立自己不利情绪。' } }
    ]
  },
  {
    id: 'prep_11',
    domain: 'prep_life',
    img: 'run',
    situation: '备孕期运动怎么安排？',
    choices: [
      { text: '每周规律有氧+力量，保持健康体能', next: 'prep_12', score: 10, feedback: '好体能让孕期更轻松。',
        knowledge: { concept: '每周规律有氧+力量，保持健康体能。', why: '中等强度运动改善代谢和情绪，为妊娠打底。', myth: '误区：备孕前突击猛练。', source: '《中国居民膳食指南》' } },
      { text: '平时不练，备孕前猛练', next: 'prep_12', score: 0, feedback: '突然高强度运动易受伤。',
        knowledge: { concept: '正确做法：循序渐进。', why: '突然高强度训练易受伤、致过度疲劳。' } },
      { text: '完全不运动养着', next: 'prep_12', score: 5, feedback: '适度活动有益，不必卧床养着。',
        knowledge: { concept: '正确做法：适度活动。', why: '缺乏运动不利体重和代谢，适度活动更利备孕。' } }
    ]
  },
  {
    id: 'prep_12',
    domain: 'prep_nutri',
    img: 'vitamins',
    situation: '除了叶酸，备孕还要关注哪些营养素？',
    choices: [
      { text: '关注碘、铁、维D，饮食均衡，必要时查血补充', next: '__STAGE_END__', score: 10, feedback: '全面营养观，点赞。',
        knowledge: { concept: '关注碘、铁、维D，饮食均衡，必要时查血补充。', why: '碘缺乏影响胎儿脑发育、缺铁致贫血、维D关乎钙吸收与免疫。', myth: '误区：只补叶酸就够；或各种保健品堆着吃。', source: '《中国居民膳食指南》' } },
      { text: '只补叶酸就够', next: '__STAGE_END__', score: 0, feedback: '其他微量营养素同样关键。',
        knowledge: { concept: '正确做法：全面评估碘铁维D等。', why: '单靠叶酸不够，其他微量营养素也影响妊娠结局。' } },
      { text: '各种保健品堆着吃', next: '__STAGE_END__', score: 0, feedback: '过量补充也有风险。',
        knowledge: { concept: '正确做法：在医生指导下补充。', why: '营养素并非越多越好，过量（如维A）可能致畸。' } }
    ]
  }
];
