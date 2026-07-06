window.GAME_DATA = window.GAME_DATA || {};
window.GAME_DATA.delivery = [
  {
    id: 'dl_01',
    domain: 'dl_sign',
    img: 'labor',
    situation: '孕晚期，以下哪些是即将临产的信号？',
    choices: [
      { text: '见红、规律宫缩、阴道流液（破水）', next: 'dl_02', score: 10, feedback: '正确识别三大信号，心里有底。',
        knowledge: { concept: '临产三信号：见红、规律宫缩、破水。', why: '见红常24–48h内临产；规律宫缩间隔渐短、强度渐增；破水为不自主流液。', myth: '误区：胎动突然变多就是快生了。', source: '妇产科学（第9版）' } },
      { text: '胎动突然变多就是快生了', next: 'dl_02', score: 0, feedback: '胎动异常（过多或过少）更该警惕缺氧。',
        knowledge: { concept: '正确做法：胎动明显变化应警惕缺氧。', why: '胎动异常（过多或骤减）可能提示胎儿缺氧，而非临产征兆。' } },
      { text: '胃口变好代表要生了', next: 'dl_02', score: 0, feedback: '胃口变化和临产无直接关系。',
        knowledge: { concept: '正确做法：以见红、规律宫缩、破水判断临产。', why: '其他身体变化不能用来判断临产。' } }
    ]
  },
  {
    id: 'dl_02',
    domain: 'dl_water',
    img: 'water',
    situation: '突然感觉"哗"一下有温热的液体从下面流过——破水了。你该？',
    choices: [
      { text: '立刻平躺/侧卧、垫高臀部，尽快去医院，不走动不洗澡', next: 'dl_03', score: 10, feedback: '教科书级处理！能降低脐带脱垂风险。',
        knowledge: { concept: '破水立刻平躺/侧卧、垫高臀部，尽快就医。', why: '减少脐带脱垂风险，避免站立走动或盆浴。', myth: '误区：先洗个澡再慢慢去医院。', source: '妇产科学（第9版）' } },
      { text: '先洗个澡再慢慢去医院', next: 'dl_02c', score: 0, feedback: '破水后站着走动或洗澡都很危险。',
        knowledge: { concept: '正确做法：立即平卧就医，勿洗浴走动。', why: '行走洗浴增加脐带脱垂和宫内感染风险。' } },
      { text: '垫个护垫观察看看，不着急', next: 'dl_02c', score: 0, feedback: '破水不是分泌物，拖延有风险。',
        knowledge: { concept: '正确做法：破水尽快就医。', why: '长时间未娩出会增加感染风险。' } }
    ]
  },
  {
    id: 'dl_02c',
    domain: 'dl_water',
    img: 'warning',
    situation: '你拖了几个小时才去医院，急诊检查发现脐带已经有脱垂倾向，医生紧急处理才化险为夷……',
    choices: [
      { text: '以后破水一定第一时间平躺就医', next: 'dl_03', score: 0, feedback: '这次教训很关键，安全意识和速度同样重要。',
        knowledge: { concept: '破水是急症，立即平卧、抬高臀部并尽快就医。', why: '分秒必争，降低脐带脱垂风险。' } }
    ]
  },
  {
    id: 'dl_03',
    domain: 'dl_sign',
    img: 'hospital',
    situation: '哪种情况该收拾东西去医院了？',
    choices: [
      { text: '规律宫缩达到"5-1-1"（每5分钟一次、每次约1分钟、持续1小时），或已破水', next: 'dl_04', score: 10, feedback: '记牢5-1-1，既不早跑也不误事。',
        knowledge: { concept: '规律宫缩达5-1-1或已破水，及时入院。', why: '既不早跑也不误事，把握入院时机。', myth: '误区：等羊水全流光再去。', source: '妇产科学（第9版）' } },
      { text: '刚有点肚子发紧就立刻冲医院', next: 'dl_04', score: 5, feedback: '早期假性宫缩不必慌，但拿不准可咨询产检医院。',
        knowledge: { concept: '正确做法：偶发无痛宫缩可先观察。', why: '多为假性宫缩，未规律前可先观察，有疑问联系医院。' } },
      { text: '等羊水全流光再去', next: 'dl_04', score: 0, feedback: '破水后要尽快，不能等。',
        knowledge: { concept: '正确做法：破水后尽快就医。', why: '长时间等待增加风险。' } }
    ]
  },
  {
    id: 'dl_04',
    domain: 'dl_mode',
    img: 'birth',
    situation: '分娩方式该怎么选？',
    choices: [
      { text: '首选顺产；剖腹产只在有医学指征时选择', next: 'dl_05', score: 10, feedback: '符合医学原则，顺产恢复更快。',
        knowledge: { concept: '首选顺产；剖腹产只在有医学指征时选择。', why: '阴道分娩恢复快、并发症少；剖腹产指征包括胎儿窘迫、头盆不称、胎盘前置等。', myth: '误区：怕疼直接要求剖腹产最省事。', source: '妇产科学（第9版）' } },
      { text: '怕疼，直接要求剖腹产最省事', next: 'dl_05', score: 0, feedback: '无指征剖腹产也有手术风险，不是"省事"。',
        knowledge: { concept: '正确做法：无指征不随意剖腹产。', why: '无医学指征的剖腹产带来手术麻醉风险，并影响再次妊娠。' } },
      { text: '必须剖，顺产太危险', next: 'dl_05', score: 0, feedback: '对多数孕妇顺产是安全的，是否剖腹看指征。',
        knowledge: { concept: '正确做法：分娩方式由医生评估。', why: '是否剖腹看母婴指征，非预先断定。' } }
    ]
  },
  {
    id: 'dl_05',
    domain: 'dl_mode',
    img: 'breathe',
    situation: '产程中怎么配合最有效？',
    choices: [
      { text: '第一产程呼吸放松、保存体力、及时排尿；第二产程听指挥用力', next: 'dl_06', score: 10, feedback: '配合度高，产程更顺利。',
        knowledge: { concept: '第一产程呼吸放松、保存体力、及时排尿；第二产程听指挥用力。', why: '宫口未开全时用力无益且耗能，应按产程阶段配合呼吸与用力。', myth: '误区：一有阵痛就大声喊叫、拼命用力。', source: '助产士指南' } },
      { text: '一有阵痛就大声喊叫、拼命用力', next: 'dl_06', score: 0, feedback: '过早用力会消耗体力，还可能肿宫颈。',
        knowledge: { concept: '正确做法：按产程阶段配合。', why: '宫口未开全时用力无益且耗能。' } },
      { text: '疼得受不了就乱动、不吃不喝', next: 'dl_06', score: 0, feedback: '产程中需保存体力、适当补充能量。',
        knowledge: { concept: '正确做法：保存体力、适当补能量。', why: '分娩是持久战，应配合医护指导。' } }
    ]
  },
  {
    id: 'dl_06',
    domain: 'dl_mode',
    img: 'epidural',
    situation: '关于无痛分娩，正确的是？',
    choices: [
      { text: '椎管内麻醉（无痛）能明显减轻产痛，对母婴相对安全', next: 'dl_07', score: 10, feedback: '科学认知，别被谣言吓住。',
        knowledge: { concept: '椎管内无痛分娩能明显减轻产痛，对母婴相对安全。', why: '药物剂量低，不影响宝宝智力；有助于放松配合产程。', myth: '误区：无痛会伤腰、让宝宝变笨。', source: '妇产科学（第9版）' } },
      { text: '无痛会伤腰、让宝宝变笨', next: 'dl_07', score: 0, feedback: '这是常见误解，没有依据。',
        knowledge: { concept: '正确做法：科学看待无痛分娩。', why: '产后腰痛多与孕期负重、激素变化有关，与无痛无明确因果。' } },
      { text: '忍着别打，打了生得慢', next: 'dl_07', score: 0, feedback: '无痛通常不延长产程，还能让妈妈更好配合。',
        knowledge: { concept: '正确做法：规范无痛通常不延长产程。', why: '反而因放松有利产程进展。' } }
    ]
  },
  {
    id: 'dl_07',
    domain: 'dl_baby',
    img: 'skin',
    situation: '宝宝出生后，第一时间该做的是？',
    choices: [
      { text: '尽早皮肤接触、早吸吮开奶，并配合新生儿评估', next: 'dl_08', score: 10, feedback: '完美的开端，母乳喂养从这一刻启动。',
        knowledge: { concept: '尽早皮肤接触、早吸吮开奶，配合新生儿评估。', why: '出生后1小时内早接触早吸吮促进泌乳启动和母婴联结。', myth: '误区：先交给长辈抱，晚点再喂奶。', source: 'WHO新生儿护理建议' } },
      { text: '先交给长辈抱，晚点再喂奶', next: 'dl_08', score: 0, feedback: '错过早吸吮的黄金窗口，开奶更难。',
        knowledge: { concept: '正确做法：抓住产后1小时黄金期。', why: '早吸吮促进泌乳启动。' } },
      { text: '怕疼，先不抱孩子', next: 'dl_08', score: 0, feedback: '短暂接触对宝宝和妈妈都很有益。',
        knowledge: { concept: '正确做法：尽早短暂皮肤接触。', why: '稳定宝宝体温心率、促进母乳。' } }
    ]
  },
  {
    id: 'dl_08',
    domain: 'dl_baby',
    img: 'bag',
    situation: '临近预产期，待产包该什么时候准备？',
    choices: [
      { text: '孕晚期（约36周前）就备好证件、妈妈和宝宝用品', next: 'dl_09', score: 10, feedback: '有备无患，临产不慌。',
        knowledge: { concept: '孕晚期（约36周前）备好证件、妈妈和宝宝用品。', why: '临产常在意料之外的时间，提前备好避免慌乱遗漏。', myth: '误区：发动了再临时买。', source: '产科入院准备建议' } },
      { text: '发动了再临时买', next: 'dl_09', score: 0, feedback: '深夜发动手忙脚乱。',
        knowledge: { concept: '正确做法：提前备好待产包。', why: '避免临产慌乱遗漏。' } },
      { text: '不用准备，医院都有', next: 'dl_09', score: 0, feedback: '医院用品有限，自备更舒适。',
        knowledge: { concept: '正确做法：自备舒适护理用品。', why: '医院多只提供基础医疗品。' } }
    ]
  },
  {
    id: 'dl_09',
    domain: 'dl_mode',
    img: 'support',
    situation: '关于陪产和支持，正确的是？',
    choices: [
      { text: '伴侣或导乐陪伴，给予鼓励和按摩，有助缓解紧张', next: 'dl_10', score: 10, feedback: '有支持的分娩体验更好。',
        knowledge: { concept: '伴侣或导乐陪伴，给予鼓励和按摩。', why: '情绪支持和按摩减轻焦虑，缩短产程感受。', myth: '误区：陪产人在旁边玩手机就行。', source: 'WHO陪伴分娩建议' } },
      { text: '分娩是产妇一个人的事，别进去', next: 'dl_10', score: 0, feedback: '陪伴能显著改善体验。',
        knowledge: { concept: '正确做法：有效陪伴分娩。', why: '研究显示陪伴分娩减少恐惧和镇痛需求。' } },
      { text: '陪产人在旁边玩手机就行', next: 'dl_10', score: 0, feedback: '敷衍的陪伴作用有限。',
        knowledge: { concept: '正确做法：专注鼓励与协助。', why: '敷衍在场作用有限。' } }
    ]
  },
  {
    id: 'dl_10',
    domain: 'dl_recover',
    img: 'shield',
    situation: '产后会阴伤口（侧切或撕裂）怎么护理？',
    choices: [
      { text: '保持清洁干燥，按医嘱冲洗消毒，留意红肿渗液', next: 'dl_11', score: 10, feedback: '细致护理，预防感染。',
        knowledge: { concept: '会阴伤口保持清洁干燥，按医嘱冲洗，留意红肿渗液。', why: '恶露期卫生差增加伤口和尿路感染风险。', myth: '误区：不洗不换，捂着就好。', source: '产后护理指南' } },
      { text: '不洗不换，捂着就好', next: 'dl_11', score: 0, feedback: '闷捂易感染。',
        knowledge: { concept: '正确做法：注意清洁。', why: '闷捂易感染。' } },
      { text: '伤口痒就用力抓', next: 'dl_11', score: 0, feedback: '抓挠会损伤伤口。',
        knowledge: { concept: '正确做法：保持干燥、遵医嘱处理。', why: '抓挠可致裂开感染。' } }
    ]
  },
  {
    id: 'dl_11',
    domain: 'dl_baby',
    img: 'birth',
    situation: '宝宝出生后，医生会做新生儿评估（Apgar），你了解吗？',
    choices: [
      { text: '出生后1和5分钟评估心率、呼吸、肤色等，满分10分', next: 'dl_12', score: 10, feedback: '了解评估，心里有数。',
        knowledge: { concept: '出生后1和5分钟评估Apgar（心率、呼吸、肌张力、反射、肤色），满分10分。', why: '低分提示需复苏，多数宝宝很快好转。', myth: '误区：评分低就是孩子有问题。', source: '新生儿学（第5版）' } },
      { text: '评分低就是孩子有问题', next: 'dl_12', score: 5, feedback: '低分多为暂时的，需结合后续。',
        knowledge: { concept: '正确做法：结合后续观察理解Apgar。', why: '低分受分娩状态影响，需复查。' } },
      { text: '不用管，医生的事', next: 'dl_12', score: 0, feedback: '了解评估有助于配合。',
        knowledge: { concept: '正确做法：了解基本评估可减轻焦虑。', why: '异常情况医生会及时处理。' } }
    ]
  },
  {
    id: 'dl_12',
    domain: 'dl_recover',
    img: 'blood',
    situation: '产后哪种情况要警惕大出血？',
    choices: [
      { text: '产褥期出血量多于平时月经、有大血块或头晕心慌，立即呼叫医护', next: '__STAGE_END__', score: 10, feedback: '产后出血是危急情况，警惕到位。',
        knowledge: { concept: '产褥期出血量多于月经、有大血块或头晕心慌——立即呼叫医护。', why: '产后24h内尤其要观察，产后出血是危急情况。', myth: '误区：恶露多很正常，不用管。', source: '妇产科学（第9版）' } },
      { text: '恶露多很正常，不用管', next: '__STAGE_END__', score: 0, feedback: '异常大量出血不能大意。',
        knowledge: { concept: '正确做法：异常大量出血立即就医。', why: '突然增多伴大血块或晕厥是危险信号。' } },
      { text: '自己换卫生巾就好', next: '__STAGE_END__', score: 0, feedback: '大量出血需专业处理。',
        knowledge: { concept: '正确做法：大量出血需医疗干预。', why: '不可自行在家处理。' } }
    ]
  }
];
