window.GAME_DATA = window.GAME_DATA || {};
window.GAME_DATA.pregnancy = [
  {
    id: 'pg_01',
    domain: 'pg_health',
    img: 'test',
    situation: '月经推迟一周，验孕棒两道杠。接下来第一步该做什么？',
    choices: [
      { text: '去医院查血/尿HCG，并在合适时间做超声确认宫内孕', next: 'pg_02', score: 10, feedback: '规范！确认怀孕和着床位置很关键。',
        knowledge: { concept: '就医确认宫内孕（血/尿HCG + 适时超声）。', why: '验孕阳性后需超声确认孕囊位置、排除宫外孕；早孕期经阴道超声可核对孕周。', myth: '误区：在家多测几次就好，不用去医院。', source: '妇产科学（第9版）' } },
      { text: '在家多测几次就好，不用去医院', next: 'pg_02', score: 0, feedback: '验孕棒不能确认宫内孕，宫外孕有危险。',
        knowledge: { concept: '正确做法：必须超声确认宫内孕。', why: '宫外孕可能危及生命，验孕棒无法确认着床位置。' } },
      { text: '直接按网上说法补课，不用看医生', next: 'pg_02', score: 0, feedback: '个体差异大，网络建议不能替代产检。',
        knowledge: { concept: '正确做法：以产检和医生评估为准。', why: '个体差异大，网络信息仅供参考，不能替代专业产检。' } }
    ]
  },
  {
    id: 'pg_02',
    domain: 'pg_nutri',
    img: 'plate',
    situation: '早孕期营养补充，正确的是？',
    choices: [
      { text: '继续每天补叶酸，并注意饮食中碘和铁的摄入', next: 'pg_03', score: 10, feedback: '对！叶酸通常建议补到孕早期，碘铁也很关键。',
        knowledge: { concept: '继续每天补叶酸，并注重碘和铁的摄入。', why: '叶酸一般补至孕12周（部分指南建议全孕期）；碘（海带紫菜适量）、铁预防缺乏与贫血。', myth: '误区：叶酸吃到测出怀孕就停。', source: '《中国居民膳食指南》' } },
      { text: '叶酸吃到测出怀孕就停', next: 'pg_03', score: 0, feedback: '孕早期仍是神经管发育关键期，不能停。',
        knowledge: { concept: '正确做法：孕早期继续补叶酸。', why: '孕早期是神经管闭合关键窗口，不能提前停。' } },
      { text: '猛补钙，怕宝宝缺钙', next: 'pg_03', score: 0, feedback: '孕早期对钙需求不高，过量反而不好。',
        knowledge: { concept: '正确做法：孕早期均衡膳食，不必大量补钙。', why: '孕早期对钙需求不高，中晚期再按需增加。' } }
    ]
  },
  {
    id: 'pg_03',
    domain: 'pg_health',
    img: 'calendar',
    situation: '产检时间表，哪一项安排是错误的？',
    choices: [
      { text: 'NT 11–13⁺⁶周、唐筛/无创 15–20周、大排畸 20–24周、糖耐 24–28周', next: 'pg_04', score: 10, feedback: '完全正确，这就是标准产检节奏。',
        knowledge: { concept: 'NT 11–13⁺⁶周、血清筛查/无创DNA、系统大排畸20–24周、糖耐24–28周。', why: '不同孕周检查目标不同（排畸、生长、代谢），需按时间表完成以覆盖各阶段筛查。', myth: '误区：整个孕期只做一次B超就够了。', source: '《产前检查规范》' } },
      { text: '整个孕期只做一次B超就够了', next: 'pg_04', score: 0, feedback: '单次检查无法覆盖各阶段筛查目标。',
        knowledge: { concept: '正确做法：按 schedule 多次产检。', why: '单次检查无法覆盖排畸、生长、胎盘等不同目标。' } },
      { text: '唐筛和糖耐可以等不舒服再做', next: 'pg_04', score: 0, feedback: '这些筛查是无症状的，错过窗口难补。',
        knowledge: { concept: '正确做法：唐筛、糖耐务必按时做。', why: '它们有固定孕周窗口，过期无法补做。' } }
    ]
  },
  {
    id: 'pg_04',
    domain: 'pg_nutri',
    img: 'scale',
    situation: '孕期体重增长，怎么把握？',
    choices: [
      { text: '按孕前BMI控制：正常BMI约增11.5–16kg', next: 'pg_05', score: 10, feedback: '科学！增重目标因人而异。',
        knowledge: { concept: '按孕前BMI控制增重（正常BMI约11.5–16kg）。', why: '增重目标因人而异，适度增重可降低妊娠糖尿病、巨大儿风险。', myth: '误区：一人吃两人份，越胖越好。', source: '《中国居民膳食指南》' } },
      { text: '一人吃两人份，越胖越好', next: 'pg_05', score: 0, feedback: '增重过多增加妊娠期糖尿病、巨大儿风险。',
        knowledge: { concept: '正确做法：适度增重。', why: '过度增重升高糖尿病、高血压和难产风险。' } },
      { text: '怕胖，孕期也拼命控制体重', next: 'pg_05', score: 0, feedback: '孕期能量需求增加，过度节食影响胎儿发育。',
        knowledge: { concept: '正确做法：在医生指导下管理体重。', why: '过度限制会影响胎儿生长，孕期需适当增加营养。' } }
    ]
  },
  {
    id: 'pg_05',
    domain: 'pg_safety',
    img: 'run',
    situation: '孕期运动，合适的选择是？',
    choices: [
      { text: '散步、孕妇瑜伽、游泳等温和运动，避免跌倒和腹部撞击', next: 'pg_06', score: 10, feedback: '恰当！动起来有助于控重和顺产。',
        knowledge: { concept: '散步、孕妇瑜伽、游泳等温和运动，避免跌倒和腹部撞击。', why: '适度运动助控重和顺产；有流产史、前置胎盘等需遵医嘱。', myth: '误区：继续跑马拉松、高强度训练。', source: 'ACOG孕期运动建议' } },
      { text: '躺着不动最安全', next: 'pg_06', score: 5, feedback: '久卧反而增加血栓、便秘和体力下降风险。',
        knowledge: { concept: '正确做法：无禁忌时适度活动。', why: '长期卧床不能"保胎"，还可能带来血栓等并发症。' } },
      { text: '继续跑马拉松、高强度训练', next: 'pg_06', score: 0, feedback: '高强度运动在孕期风险较高。',
        knowledge: { concept: '正确做法：避免高强度、易撞击运动。', why: '尤其有并发症者需限制活动。' } }
    ]
  },
  {
    id: 'pg_06',
    domain: 'pg_danger',
    img: 'warning',
    situation: '孕期出现哪种情况必须立即就医？',
    choices: [
      { text: '阴道出血、持续剧烈腹痛、视物模糊/严重头痛、胎动明显减少', next: 'pg_07', score: 10, feedback: '对！这些都是危险信号，不能等。',
        knowledge: { concept: '阴道出血、剧烈腹痛、视物模糊/严重头痛、胎动明显减少——立即就医。', why: '这些提示宫外孕、子痫前期、早产、缺氧等危急情况，不能等。', myth: '误区：轻微恶心和乏力忍忍就好。', source: '妇产科学（第9版）' } },
      { text: '轻微恶心和乏力，忍忍就好', next: 'pg_07', score: 5, feedback: '早孕反应通常无害，但剧烈呕吐脱水要就医。',
        knowledge: { concept: '正确做法：剧吐脱水要就医。', why: '频繁呕吐、无法进食、尿少可能是妊娠剧吐。' } },
      { text: '肚子偶尔发紧，不用管', next: 'pg_06c', score: 0, feedback: '若发紧伴规律疼痛或流血，就是早产征兆，别忽视。',
        knowledge: { concept: '正确做法：偶发无痛宫缩可观察，规律伴痛出血要警惕。', why: '偶发无痛宫缩（假性）常见，但变规律伴痛或出血应就医。' } }
    ]
  },
  {
    id: 'pg_06c',
    domain: 'pg_danger',
    img: 'warning',
    situation: '你没在意，两天后宫缩越来越规律还见红了，急诊检查发现宫口已开——差点早产……',
    choices: [
      { text: '记住了，危险信号绝不能拖', next: 'pg_07', score: 0, feedback: '安全意识到位，关键时刻能保平安。',
        knowledge: { concept: '早产征兆（规律宫缩、下坠、分泌物带血）立即就医。', why: '出现迹象应左侧卧休息并尽快就医评估。' } }
    ]
  },
  {
    id: 'pg_07',
    domain: 'pg_danger',
    img: 'pill',
    situation: '孕期感冒发烧，用药原则是？',
    choices: [
      { text: '任何药物都先咨询医生，不自行服药', next: 'pg_08', score: 10, feedback: '正确！孕期用药安全第一。',
        knowledge: { concept: '任何药物先咨询医生，不自行服药。', why: '孕期药物需经医生评估安全分级，必要时用相对安全药（如对乙酰氨基酚）。', myth: '误区：按以前经验吃点感冒药。', source: 'FDA妊娠用药分级 / 妇产科学' } },
      { text: '按以前经验吃点感冒药', next: 'pg_08', score: 0, feedback: '有些成药成分对胎儿有风险。',
        knowledge: { concept: '正确做法：遵医嘱用药。', why: '许多复方感冒药含孕期慎用成分，自行服用有风险。' } },
      { text: '硬扛，坚决不吃任何药', next: 'pg_08', score: 0, feedback: '高烧本身也会影响胎儿，该治还得治。',
        knowledge: { concept: '正确做法：持续高热应就医用药。', why: '高烧本身增加风险，必要时在医生指导下使用相对安全药物。' } }
    ]
  },
  {
    id: 'pg_08',
    domain: 'pg_safety',
    img: 'sleep',
    situation: '孕中晚期睡觉，哪种姿势更好？',
    choices: [
      { text: '尽量左侧卧，减轻子宫对大血管的压迫', next: 'pg_09', score: 10, feedback: '左侧卧是孕期推荐睡姿。',
        knowledge: { concept: '尽量左侧卧，减轻子宫对大血管的压迫。', why: '孕中晚期左侧卧改善胎盘血流；不舒服时可左右交替、用枕头垫腰腹。', myth: '误区：一直平躺最舒服。', source: '妇产科学（第9版）' } },
      { text: '平躺最舒服，一直平躺', next: 'pg_09', score: 0, feedback: '仰卧位可能压迫血管，引起头晕。',
        knowledge: { concept: '正确做法：避免长时间平躺。', why: '仰卧位综合征可致低血压、头晕。' } },
      { text: '趴着睡没关系', next: 'pg_09', score: 0, feedback: '孕中晚期趴睡压迫腹部，不可取。',
        knowledge: { concept: '正确做法：孕中晚期避免趴睡。', why: '随着子宫增大，趴睡会压迫腹部。' } }
    ]
  },
  {
    id: 'pg_09',
    domain: 'pg_monitor',
    img: 'pulse',
    situation: '一般从什么时候开始数胎动，怎么数？',
    choices: [
      { text: '孕28周起每天固定时间数，2小时≥10次大致正常', next: 'pg_10', score: 10, feedback: '胎动是观察宝宝健康的简便指标。',
        knowledge: { concept: '孕28周起每天数胎动，2小时≥10次大致正常。', why: '胎动是简便的胎儿健康指标，明显减少或骤减提示缺氧。', myth: '误区：不用数，动了就行。', source: '妇产科学（第9版）' } },
      { text: '不用数，动了就行', next: 'pg_10', score: 5, feedback: '关注趋势比偶尔动更重要。',
        knowledge: { concept: '正确做法：关注胎动趋势。', why: '胎动规律比单次更重要，明显变化需警惕。' } },
      { text: '宝宝不动就是在睡觉，不用管', next: 'pg_10', score: 0, feedback: '长时间不动要排查。',
        knowledge: { concept: '正确做法：长时间无胎动要排查。', why: '可能提示胎儿窘迫，持续不缓解应就医。' } }
    ]
  },
  {
    id: 'pg_10',
    domain: 'pg_monitor',
    img: 'blood',
    situation: '产检发现血红蛋白偏低（孕期贫血），你该？',
    choices: [
      { text: '在医生指导下补铁、多吃红肉和富含维C的食物', next: 'pg_11', score: 10, feedback: '缺铁性贫血在孕期很常见，规范补铁就行。',
        knowledge: { concept: '医生指导补铁，多吃红肉和富含维C食物。', why: '孕期铁需求大增，缺铁性贫血需补铁并搭维C促吸收；重度贫血需就医评估。', myth: '误区：贫血没事，生完就好。', source: '《中国居民膳食指南》' } },
      { text: '贫血没事，生完就好', next: 'pg_11', score: 0, feedback: '严重贫血影响母婴供氧。',
        knowledge: { concept: '正确做法：规范纠正贫血。', why: '未纠正贫血增加早产、低体重和产后出血风险。' } },
      { text: '自己买补血药猛吃', next: 'pg_11', score: 0, feedback: '补铁过量也有副作用。',
        knowledge: { concept: '正确做法：医生指导下补铁。', why: '过量引起便秘、铁过载。' } }
    ]
  },
  {
    id: 'pg_11',
    domain: 'pg_monitor',
    img: 'tooth',
    situation: '孕期牙龈红肿出血，怎么办？',
    choices: [
      { text: '坚持口腔清洁，必要时在相对安全的孕中期处理', next: 'pg_12', score: 10, feedback: '孕期口腔护理很重要。',
        knowledge: { concept: '坚持口腔清洁，必要时孕中期由牙医处理。', why: '激素性牙龈炎常见，急症可在孕中期处理避免感染扩散。', myth: '误区：孕期不能看牙，忍着。', source: '《口腔预防适宜技术指南》' } },
      { text: '孕期不能看牙，忍着', next: 'pg_12', score: 0, feedback: '严重口腔感染也会影响妊娠。',
        knowledge: { concept: '正确做法：必要时就医而非硬忍。', why: '口腔感染若不处理可能加重。' } },
      { text: '使劲刷出血处', next: 'pg_12', score: 0, feedback: '暴力刷牙伤牙龈。',
        knowledge: { concept: '正确做法：软毛牙刷温和清洁。', why: '过度用力加重牙龈损伤。' } }
    ]
  },
  {
    id: 'pg_12',
    domain: 'pg_monitor',
    img: 'mind',
    situation: '关于胎教和孕妇情绪，正确的是？',
    choices: [
      { text: '保持心情愉悦、适度听音乐和对话，妈妈情绪稳定最有益', next: 'pg_13', score: 10, feedback: '妈妈的状态就是最好的胎教。',
        knowledge: { concept: '保持心情愉悦、适度交流，妈妈情绪稳定最有益。', why: '胎儿能感知母体激素变化，长期焦虑抑郁可影响胎儿，家人支持比硬胎教重要。', myth: '误区：孕妇情绪不影响宝宝。', source: '《孕产妇心理健康管理指南》' } },
      { text: '胎教就是每天大声放古典乐', next: 'pg_13', score: 0, feedback: '过度声音刺激无益。',
        knowledge: { concept: '正确做法：重母婴联结与妈妈情绪。', why: '过度噪音反而打扰胎儿休息。' } },
      { text: '孕妇情绪不影响宝宝', next: 'pg_13', score: 0, feedback: '母儿情绪生理联系密切。',
        knowledge: { concept: '正确做法：重视情绪管理。', why: '母体压力激素经胎盘影响胎儿。' } }
    ]
  },
  {
    id: 'pg_13',
    domain: 'pg_danger',
    img: 'warning',
    situation: '孕晚期出现哪些情况要警惕早产？',
    choices: [
      { text: '规律下腹坠痛、腰酸、分泌物带血或增多、盆底压迫感，及时卧床并就医', next: '__STAGE_END__', score: 10, feedback: '识别早产征兆，争分夺秒。',
        knowledge: { concept: '规律下坠痛、腰酸、分泌物带血/增多、盆底压迫感——及时卧床就医。', why: '这些是早产征兆，应左侧卧休息尽快就医评估。', myth: '误区：见红一点没事，继续走动。', source: '妇产科学（第9版）' } },
      { text: '偶尔肚子发紧不用管', next: '__STAGE_END__', score: 5, feedback: '偶发无痛宫缩多为假性，但规律了要重视。',
        knowledge: { concept: '正确做法：偶发无痛宫缩可观察，规律了要重视。', why: '布拉克斯顿宫缩通常无痛不规律。' } },
      { text: '见红一点没事，继续走动', next: '__STAGE_END__', score: 0, feedback: '孕晚期出血要排查胎盘等问题。',
        knowledge: { concept: '正确做法：孕晚期出血立即就医。', why: '可能提示胎盘早剥或前置胎盘。' } }
    ]
  }
];
