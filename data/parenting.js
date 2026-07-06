window.GAME_DATA = window.GAME_DATA || {};
window.GAME_DATA.parenting = [
  {
    id: 'pr_01',
    domain: 'pr_feed',
    img: 'breast',
    situation: '宝宝出生第一天，母乳喂养怎么开始？',
    choices: [
      { text: '出生后1小时内早接触、按需喂养（每天8–12次）', next: 'pr_02', score: 10, feedback: '开奶黄金期抓得准！',
        knowledge: { concept: '出生后1小时内早接触、按需喂养（每天8–12次）。', why: '母乳是首选，正确含接防皲裂；早期频繁吸吮才能建立奶量。', myth: '误区：母乳不够先喂奶粉代替。', source: 'WHO婴幼儿喂养指南' } },
      { text: '母乳不够，先喂奶粉代替', next: 'pr_02', score: 0, feedback: '过早加奶粉会减少吸吮、影响泌乳。',
        knowledge: { concept: '正确做法：无医学指征不随意加奶粉。', why: '过早加奶粉减少吸吮、影响泌乳建立。' } },
      { text: '按钟表每4小时喂一次', next: 'pr_02', score: 0, feedback: '新生儿胃小，应按需而非严格按时。',
        knowledge: { concept: '正确做法：新生儿按需喂养。', why: '胃小需按需，按时可能摄入不足。' } }
    ]
  },
  {
    id: 'pr_02',
    domain: 'pr_screen',
    img: 'jaundice',
    situation: '宝宝出生第3天皮肤发黄，你该？',
    choices: [
      { text: '区分生理/病理：若24h内出现、进展快、嗜睡拒奶，立即就医', next: 'pr_03', score: 10, feedback: '警惕病理性黄疸，判断很到位。',
        knowledge: { concept: '区分生理/病理黄疸：24h内出现、进展快、嗜睡拒奶立即就医。', why: '病理性黄疸需照光，延误可致胆红素脑病。', myth: '误区：黄疸都有，晒晒太阳就行。', source: '儿科学（第9版）' } },
      { text: '黄疸都有，晒晒太阳就行', next: 'pr_03', score: 0, feedback: '日光退黄效果有限，病理性会耽误治疗。',
        knowledge: { concept: '正确做法：病理性黄疸需医疗干预。', why: '晒太阳退黄不彻底，耽误治疗。' } },
      { text: '多喂糖水就能退黄', next: 'pr_03', score: 0, feedback: '糖水不能退黄，还可能影响吃奶。',
        knowledge: { concept: '正确做法：不要喂糖水退黄。', why: '糖水占胃容量减少奶量，无退黄作用。' } }
    ]
  },
  {
    id: 'pr_03',
    domain: 'pr_safe',
    img: 'crib',
    situation: '新生儿睡觉，最安全的方式是？',
    choices: [
      { text: '仰卧睡、单独睡婴儿床、床上无枕头软物（同房不同床）', next: 'pr_04', score: 10, feedback: '标准婴儿睡眠安全姿势，点赞！',
        knowledge: { concept: '仰卧睡、单独睡婴儿床、床上无软物（同房不同床）。', why: '降低婴儿猝死综合征（SIDS）风险：始终仰卧、坚实床垫、无杂物。', myth: '误区：趴睡更安稳，用软枕头抱着睡。', source: 'AAP安全睡眠指南' } },
      { text: '趴睡更安稳，用软枕头抱着睡', next: 'pr_03c', score: 0, feedback: '趴睡和软床物是SIDS高危因素，必须避免。',
        knowledge: { concept: '正确做法：仰卧、睡坚实平面、无杂物。', why: '趴睡、软床垫、床上杂物增加窒息和SIDS风险。' } },
      { text: '和大人同床睡方便喂奶', next: 'pr_03c', score: 0, feedback: '同床睡眠有被压/被捂风险。',
        knowledge: { concept: '正确做法：同房不同床。', why: '同床睡增加窒息、捂热风险，尤其大人疲惫时。' } }
    ]
  },
  {
    id: 'pr_03c',
    domain: 'pr_safe',
    img: 'crib',
    situation: '你图省事让宝宝趴睡还垫了软枕，夜里差点被褥捂住口鼻，吓得你再也不敢了……',
    choices: [
      { text: '以后一定仰卧、床上清空软物', next: 'pr_04', score: 0, feedback: '安全睡眠环境是底线，马虎不得。',
        knowledge: { concept: '睡眠安全三原则：仰卧、坚实床垫、无杂物；同房不同床。', why: '这是降低SIDS风险的底线。' } }
    ]
  },
  {
    id: 'pr_04',
    domain: 'pr_safe',
    img: 'navel',
    situation: '脐带护理怎么做？',
    choices: [
      { text: '保持干燥清洁，尿布低于脐带，用酒精/碘伏由内向外消毒至脱落', next: 'pr_05', score: 10, feedback: '规范护理，脐带很快会好。',
        knowledge: { concept: '保持干燥清洁，尿布折到脐下，酒精/碘伏由内向外消毒至脱落。', why: '残端约1–2周脱落，红肿渗液就医。', myth: '误区：用爽身粉捂着、别碰水。', source: '新生儿护理指南' } },
      { text: '用爽身粉捂着、别碰水', next: 'pr_05', score: 0, feedback: '爽身粉和闷捂反易感染。',
        knowledge: { concept: '正确做法：保持干燥通风。', why: '爽身粉不利愈合，闷捂增加感染风险。' } },
      { text: '脐带快掉时用力扯掉', next: 'pr_05', score: 0, feedback: '强行扯会出血、留伤。',
        knowledge: { concept: '正确做法：自然脱落，勿牵拉。', why: '人为牵拉会出血或继发感染。' } }
    ]
  },
  {
    id: 'pr_05',
    domain: 'pr_screen',
    img: 'vaccine',
    situation: '疫苗接种，正确的是？',
    choices: [
      { text: '出生24h内接种卡介苗和首剂乙肝，并按时完成计划免疫', next: 'pr_06', score: 10, feedback: '按计划免疫走，防护最稳。',
        knowledge: { concept: '出生24h内接种卡介苗和首剂乙肝，按时完成计划免疫。', why: '疫苗获益远大于风险，延迟接种增加感染窗口。', myth: '误区：疫苗有副作用，能拖就拖。', source: '国家免疫规划' } },
      { text: '疫苗有副作用，能拖就拖', next: 'pr_06', score: 0, feedback: '拖延会让宝宝暴露在被传染风险中。',
        knowledge: { concept: '正确做法：按程序及时接种。', why: '延迟增加感染窗口。' } },
      { text: '只打免费的，自费的都没用', next: 'pr_06', score: 0, feedback: '自费疫苗也针对重要疾病，按需选择。',
        knowledge: { concept: '正确做法：二类疫苗按需选择。', why: '自费疫苗同样预防重大疾病。' } }
    ]
  },
  {
    id: 'pr_06',
    domain: 'pr_screen',
    img: 'fever',
    situation: '宝宝发烧了，怎么办？',
    choices: [
      { text: '3个月内体温≥38℃立即就医；观察精神、食欲、呼吸', next: 'pr_07', score: 10, feedback: '小婴儿发热不能轻视，处理正确。',
        knowledge: { concept: '3个月内体温≥38℃立即就医；观察精神、食欲、呼吸。', why: '小婴儿发热可能是严重感染信号，且禁用阿司匹林。', myth: '误区：捂汗发汗；成人退烧药减半。', source: 'AAP发热指南' } },
      { text: '先捂汗，发汗就好', next: 'pr_07', score: 0, feedback: '捂汗可致高热惊厥和脱水，危险。',
        knowledge: { concept: '正确做法：散热补水、尽快就医。', why: '捂汗可致高热惊厥和脱水。' } },
      { text: '给点成人退烧药减半就行', next: 'pr_07', score: 0, feedback: '儿童用药剂量和种类与成人不同，乱用危险。',
        knowledge: { concept: '正确做法：按体重年龄用儿童药。', why: '成人药减半不合适，尤其阿司匹林儿童禁用。' } }
    ]
  },
  {
    id: 'pr_07',
    domain: 'pr_recover',
    img: 'mood',
    situation: '产后妈妈自己的恢复，你关注什么？',
    choices: [
      { text: '观察恶露量和情绪，识别产后抑郁，及早寻求支持', next: 'pr_08', score: 10, feedback: '母婴都要照顾，妈妈的状态同样重要。',
        knowledge: { concept: '观察恶露量和情绪，识别产后抑郁，及早寻求支持。', why: '持续情绪低落超2周可能是产后抑郁，可干预；恶露异常提示子宫复旧不良。', myth: '误区：只管孩子，妈妈累点正常。', source: '《孕产妇心理健康管理指南》' } },
      { text: '只管孩子，妈妈累点正常', next: 'pr_08', score: 0, feedback: '忽视产妇身心，小问题会拖成大问题。',
        knowledge: { concept: '正确做法：关注产妇身心。', why: '产后抑郁常见且可干预，家人支持关键。' } },
      { text: '恶露多也不用管，会自己停', next: 'pr_08', score: 0, feedback: '异常出血可能是宫缩不良或残留，要查。',
        knowledge: { concept: '正确做法：恶露异常及时就医。', why: '提示子宫复旧不良、残留等。' } }
    ]
  },
  {
    id: 'pr_08',
    domain: 'pr_feed',
    img: 'burp',
    situation: '喂奶后宝宝常吐奶、哭闹，你怎么处理？',
    choices: [
      { text: '竖抱拍嗝、少量多次喂养，吐奶后侧卧防呛', next: 'pr_09', score: 10, feedback: '拍嗝+防呛，标准操作。',
        knowledge: { concept: '竖抱拍嗝、少量多次喂养，吐奶后侧卧防呛。', why: '婴儿胃呈水平位易吐奶，防呛奶误吸；频繁剧烈呕吐或体重不增需就医。', myth: '误区：吐奶平放就行。', source: '新生儿护理指南' } },
      { text: '吐奶正常，平放就行', next: 'pr_09', score: 0, feedback: '平放易呛奶。',
        knowledge: { concept: '正确做法：竖抱拍嗝后再安置。', why: '刚喂完平躺增加呛奶风险。' } },
      { text: '吐奶就加更多奶粉', next: 'pr_09', score: 0, feedback: '过度喂养加重吐奶。',
        knowledge: { concept: '正确做法：少量多餐、拍嗝。', why: '盲目加量加重胃肠负担。' } }
    ]
  },
  {
    id: 'pr_09',
    domain: 'pr_safe',
    img: 'bath',
    situation: '给新生儿洗澡，正确的是？',
    choices: [
      { text: '室温适宜，用手托好头颈，脐带未掉前擦浴、防水', next: 'pr_10', score: 10, feedback: '头颈支撑+脐带保护，到位。',
        knowledge: { concept: '室温适宜、手托头颈，脐带未掉前擦浴防水。', why: '宝宝皮肤薄水温高易烫伤；脐带残端需保持干燥。', myth: '误区：和大人同水温烫一点杀菌。', source: '新生儿护理指南' } },
      { text: '和大人同水温烫一点杀菌', next: 'pr_10', score: 0, feedback: '宝宝皮肤嫩，水温过高烫伤。',
        knowledge: { concept: '正确做法：水温约37–38℃，用手肘或水温计试温。', why: '水温过高易烫伤。' } },
      { text: '脐带沾水没关系', next: 'pr_10', score: 0, feedback: '沾水增加感染风险。',
        knowledge: { concept: '正确做法：脐带残端注意防水。', why: '沾水易感染。' } }
    ]
  },
  {
    id: 'pr_10',
    domain: 'pr_feed',
    img: 'spoon',
    situation: '宝宝多大开始加辅食，怎么加？',
    choices: [
      { text: '满6月龄起，由单一米粉/菜泥开始，逐步引入、观察过敏', next: 'pr_11', score: 10, feedback: '按时、由单一到多样，正确。',
        knowledge: { concept: '满6月龄起，由单一米粉/菜泥开始，逐步引入观察过敏。', why: '首选富铁食物（强化米粉、肉泥），每次一种观察数日有无过敏。', myth: '误区：早点加辅食宝宝长得壮。', source: 'WHO辅食添加指南' } },
      { text: '早点加辅食宝宝长得壮', next: 'pr_11', score: 0, feedback: '过早加辅食伤肠胃肾。',
        knowledge: { concept: '正确做法：不早于6月龄加辅食。', why: '4月龄前添加增加过敏和消化不良风险。' } },
      { text: '母乳够就不必加', next: 'pr_11', score: 0, feedback: '满6月后母乳铁不足，需辅食补。',
        knowledge: { concept: '正确做法：满6月后及时加辅食。', why: '母乳铁和维生素不足，需辅食补充并锻炼咀嚼。' } }
    ]
  },
  {
    id: 'pr_11',
    domain: 'pr_screen',
    img: 'growth',
    situation: '怎么判断宝宝长得正不正常？',
    choices: [
      { text: '定期儿保，看身高体重百分位曲线趋势，而非单看数字', next: 'pr_12', score: 10, feedback: '看趋势才是关键。',
        knowledge: { concept: '定期儿保，看身高体重百分位曲线趋势。', why: '沿自身百分位平稳增长多属正常，陡升陡降才需关注。', myth: '误区：越重越胖越好。', source: '儿童保健规范' } },
      { text: '越重越胖越好', next: 'pr_12', score: 0, feedback: '超重不利健康。',
        knowledge: { concept: '正确做法：关注合理生长轨迹。', why: '超重增加代谢负担。' } },
      { text: '偶尔没长就停辅食', next: 'pr_12', score: 0, feedback: '短期波动正常，看趋势。',
        knowledge: { concept: '正确做法：看长期趋势。', why: '单点偏低不代表异常，连续下滑才需评估。' } }
    ]
  },
  {
    id: 'pr_12',
    domain: 'pr_develop',
    img: 'tooth',
    situation: '宝宝出牙和口腔护理，正确的是？',
    choices: [
      { text: '出牙后用软毛婴儿牙刷/纱布清洁，第一颗牙就护齿', next: 'pr_13', score: 10, feedback: '护牙从第一颗牙开始。',
        knowledge: { concept: '出牙后用软毛婴儿牙刷/纱布清洁，第一颗牙就护齿。', why: '乳牙龋影响恒牙和进食，避免含奶瓶睡防龋齿。', myth: '误区：乳牙会换，蛀了没事。', source: 'AAPD儿童口腔指南' } },
      { text: '乳牙会换，蛀了没事', next: 'pr_13', score: 0, feedback: '乳牙龋影响恒牙和进食。',
        knowledge: { concept: '正确做法：重视乳牙防龋。', why: '乳牙龋齿影响进食和恒牙发育。' } },
      { text: '等会刷牙再管', next: 'pr_13', score: 0, feedback: '越早清洁越好。',
        knowledge: { concept: '正确做法：越早清洁越好。', why: '早期清洁建立习惯防龋。' } }
    ]
  },
  {
    id: 'pr_13',
    domain: 'pr_develop',
    img: 'play',
    situation: '0岁宝宝的"早教"，最重要的是什么？',
    choices: [
      { text: '多回应、说话、拥抱和互动，建立安全依恋', next: '__STAGE_END__', score: 10, feedback: '爱的互动是最好的早教。',
        knowledge: { concept: '多回应、说话、拥抱和互动，建立安全依恋。', why: '婴儿大脑在互动中发育，及时回应促进认知与社交发展。', myth: '误区：多买早教课和闪卡。', source: 'AAP早期发展指南' } },
      { text: '多买早教课和闪卡', next: '__STAGE_END__', score: 0, feedback: '亲子互动比器材重要。',
        knowledge: { concept: '正确做法：高质量陪伴互动。', why: '昂贵课程不如亲子互动。' } },
      { text: '让宝宝自己玩就行', next: '__STAGE_END__', score: 0, feedback: '缺乏互动不利发育。',
        knowledge: { concept: '正确做法：积极回应互动。', why: '长期缺乏互动影响语言社交发展。' } }
    ]
  }
];
