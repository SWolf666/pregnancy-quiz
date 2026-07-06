/* 第二轮扩展题库：在第一轮 80 题基础上，每库再补 12 道（共 48），
   使每个阶段题库达 32 题、综合库 128 题，提升每次 20 题抽样的多样性。
   correct = score 最大且唯一（本题集中正确项 score=10，干扰项=0）。
   知识点四字段（concept/why/myth/source）均填实，依据权威指南，不编造。 */
window.GAME_DATA = window.GAME_DATA || {};

window.GAME_DATA.prep = (window.GAME_DATA.prep || []).concat([
  {
    id: 'prep_21', stage: '备孕', domain: 'prep_nutri', img: 'scale',
    situation: '体重指数（BMI）对受孕有影响，备孕时正确的做法是？',
    choices: [
      { text: '把 BMI 调整到 18.5–23.9 的正常范围再备孕', score: 10,
        feedback: '正确。过胖或过瘦都干扰排卵。',
        knowledge: { concept: '适宜体重利于受孕。', why: 'BMI 过高易引起排卵障碍、胰岛素抵抗；过低则体脂不足致无排卵，均降低受孕率。', myth: '「瘦一点更好怀孕」——过瘦反而可能停卵。', source: '《孕前保健指南》' } },
      { text: '越瘦越好，拼命减肥', score: 0,
        feedback: '错误。体脂过低会抑制排卵。',
        knowledge: { concept: '过瘦不利受孕。', why: '', myth: '', source: '' } },
      { text: '胖点没关系，不影响', score: 0,
        feedback: '错误。肥胖常伴排卵异常。',
        knowledge: { concept: '肥胖也降低受孕率。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'prep_22', stage: '备孕', domain: 'prep_check', img: 'test',
    situation: '男方做精液常规检查前，合适的禁欲时间是？',
    choices: [
      { text: '禁欲 2–7 天再去检查，结果最可靠', score: 10,
        feedback: '正确。禁欲过短或过长都影响结果。',
        knowledge: { concept: '精液检查前禁欲 2–7 天。', why: '禁欲过短精子数量少、过长活力下降；2–7 天区间内浓度与活力较稳定，便于判读。', myth: '「禁欲越久精子越好」——过长反而老化活力差。', source: 'WHO 精液检查手册' } },
      { text: '禁欲半个月以上', score: 0,
        feedback: '错误。过长精子老化。',
        knowledge: { concept: '过长禁欲降低质量。', why: '', myth: '', source: '' } },
      { text: '前一天排精也没事', score: 0,
        feedback: '错误。过短会低估浓度。',
        knowledge: { concept: '过短影响准确性。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'prep_23', stage: '备孕', domain: 'prep_risk', img: 'tooth',
    situation: '关于孕前口腔健康，正确的是？',
    choices: [
      { text: '孕前治疗龋齿、牙周炎，控制口腔感染', score: 10,
        feedback: '正确。孕期激素变化易牙龈出血感染。',
        knowledge: { concept: '孕前处理口腔问题。', why: '孕期雌激素升高使牙龈充血敏感，原有牙周炎易加重；且孕期治牙用药受限，提前处理更稳妥。', myth: '「牙疼等怀孕后再治」——孕期治疗受限且易感染。', source: '口腔预防医学建议' } },
      { text: '牙齿问题不影响怀孕', score: 0,
        feedback: '错误。口腔感染可影响全身。',
        knowledge: { concept: '口腔感染需重视。', why: '', myth: '', source: '' } },
      { text: '孕期再洗牙最安全', score: 0,
        feedback: '错误。稳定期可洗牙，但应先评估。',
        knowledge: { concept: '孕前处理更佳。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'prep_24', stage: '备孕', domain: 'prep_nutri', img: 'vitamins',
    situation: '关于维生素 D 与备孕，正确的是？',
    choices: [
      { text: '日照不足者可查维 D 水平，缺乏时遵医嘱补充', score: 10,
        feedback: '正确。维 D 关乎骨与免疫。',
        knowledge: { concept: '维 D 不足需补充。', why: '维 D 助钙吸收、参与免疫；现代人室内活动多易缺乏，孕前查血清 25(OH)D 并补充更安全。', myth: '「晒太阳就够了不用查」——高纬度/室内人群常不足。', source: '《中国居民膳食指南》' } },
      { text: '维 D 不重要，不用管', score: 0,
        feedback: '错误。缺乏影响钙与免疫。',
        knowledge: { concept: '维 D 重要。', why: '', myth: '', source: '' } },
      { text: '越多越好，大剂量猛补', score: 0,
        feedback: '错误。过量中毒。',
        knowledge: { concept: '维 D 适量。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'prep_25', stage: '备孕', domain: 'prep_life', img: 'mind',
    situation: '长期精神压力大、作息紊乱对备孕的影响是？',
    choices: [
      { text: '会干扰内分泌与排卵，应规律作息、适度减压', score: 10,
        feedback: '正确。压力影响下丘脑-垂体-卵巢轴。',
        knowledge: { concept: '压力可抑制排卵。', why: '慢性应激升高皮质醇，干扰促性腺激素释放，导致月经不调甚至无排卵；放松与规律作息有助于恢复。', myth: '「心情不影响怀孕」——长期高压确实影响排卵。', source: '生殖内分泌学' } },
      { text: '完全没影响', score: 0,
        feedback: '错误。压力确实影响。',
        knowledge: { concept: '压力有影响。', why: '', myth: '', source: '' } },
      { text: '越紧张越容易中', score: 0,
        feedback: '错误。紧张适得其反。',
        knowledge: { concept: '放松更利受孕。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'prep_26', stage: '备孕', domain: 'prep_risk', img: 'shield',
    situation: '家里养狗（非猫），备孕时要注意？',
    choices: [
      { text: '给狗驱虫疫苗、避免接触狗粪便，但狗不是弓形虫主要宿主', score: 10,
        feedback: '正确。弓形虫主要宿主是猫。',
        knowledge: { concept: '狗不是弓形虫主要宿主。', why: '弓形虫终宿主是猫，卵囊随猫粪排出；狗接触意义较小，做好基础驱虫与粪便卫生即可，不必弃养。', myth: '「养狗必感染弓形虫」——主要风险来自猫粪与未熟肉。', source: 'CDC 弓形虫预防' } },
      { text: '必须把狗送走', score: 0,
        feedback: '错误。做好防护即可。',
        knowledge: { concept: '不必弃养。', why: '', myth: '', source: '' } },
      { text: '狗粪随便清理无所谓', score: 0,
        feedback: '错误。仍应注意卫生。',
        knowledge: { concept: '注意卫生。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'prep_27', stage: '备孕', domain: 'prep_check', img: 'test',
    situation: '关于孕前甲状腺功能检查，正确的是？',
    choices: [
      { text: '查 TSH 等甲功，甲亢或甲减未控制会影响受孕与胎儿神经发育', score: 10,
        feedback: '正确。甲状腺关乎排卵与胎儿脑发育。',
        knowledge: { concept: '孕前评估甲状腺。', why: '甲减可致排卵障碍、流产风险升；孕早期甲状腺激素依赖母体，不足影响胎儿智力；异常需先调节再孕。', myth: '「没症状就不用查」——亚临床甲功异常常无症状。', source: '《妊娠合并甲状腺疾病诊治指南》' } },
      { text: '甲状腺和怀孕无关', score: 0,
        feedback: '错误。关系密切。',
        knowledge: { concept: '甲状腺关乎生育。', why: '', myth: '', source: '' } },
      { text: '怀孕了再查也行', score: 0,
        feedback: '错误。孕前调控窗口更好。',
        knowledge: { concept: '孕前查更主动。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'prep_28', stage: '备孕', domain: 'prep_nutri', img: 'pill',
    situation: '关于孕前铁储备，正确的是？',
    choices: [
      { text: '查血红蛋白与铁蛋白，贫血先纠正再怀孕', score: 10,
        feedback: '正确。孕期铁需求大增。',
        knowledge: { concept: '孕前纠正贫血。', why: '孕期血容量扩张、胎儿需铁，原有贫血会加重并增加早产风险；提前补足铁储备更平稳。', myth: '「孕期再补血来得及」——孕期纠正较慢且需求陡增。', source: '《中国居民膳食指南》' } },
      { text: '贫血没关系，孕期再说', score: 0,
        feedback: '错误。延误风险。',
        knowledge: { concept: '提前纠正。', why: '', myth: '', source: '' } },
      { text: '自己买补血药猛吃', score: 0,
        feedback: '错误。先查明贫血类型。',
        knowledge: { concept: '先诊断后补。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'prep_29', stage: '备孕', domain: 'prep_risk', img: 'nosmoke',
    situation: '备孕期间饮酒，正确的做法是？',
    choices: [
      { text: '夫妻双方都戒酒，男性也避免大量饮酒', score: 10,
        feedback: '正确。酒精影响卵子与精子质量。',
        knowledge: { concept: '备孕双方限酒/戒酒。', why: '酒精可影响女性排卵与卵质量、男性精子数量活力；优生建议孕前 3 个月起双方尽量避免饮酒。', myth: '「只女方戒就行」——男性饮酒也降精子质量。', source: 'ACOG 备孕建议' } },
      { text: '只让女方戒酒', score: 0,
        feedback: '错误。男方同样重要。',
        knowledge: { concept: '男方也需限酒。', why: '', myth: '', source: '' } },
      { text: '少量红酒助孕', score: 0,
        feedback: '错误。无证据且有害。',
        knowledge: { concept: '无益。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'prep_30', stage: '备孕', domain: 'prep_risk', img: 'pill',
    situation: '患有慢性病（如癫痫、甲亢）需长期服药，备孕时应？',
    choices: [
      { text: '提前与医生沟通，评估药物安全性并在指导下调整，勿擅自停药', score: 10,
        feedback: '正确。擅自停药风险更大。',
        knowledge: { concept: '慢病用药需医生评估。', why: '某些药致畸，但擅自停原发病（如癫痫）发作更伤母婴；由专科与产科共同权衡，换用相对安全方案。', myth: '「一怀孕就全停所有药」——可能诱发原发病危象。', source: 'FDA 妊娠用药分级 / 专科指南' } },
      { text: '立刻停掉所有药', score: 0,
        feedback: '错误。擅自停原发病危险。',
        knowledge: { concept: '勿擅自停药。', why: '', myth: '', source: '' } },
      { text: '照旧吃，不用管', score: 0,
        feedback: '错误。部分药致畸。',
        knowledge: { concept: '需评估。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'prep_31', stage: '备孕', domain: 'prep_check', img: 'calendar',
    situation: '想把握受孕时机，关于排卵监测正确的是？',
    choices: [
      { text: '月经规律者排卵约在下次月经前 14 天，可用排卵试纸/基础体温/B 超监测', score: 10,
        feedback: '正确。多种方法可辅助定位排卵期。',
        knowledge: { concept: '排卵期≈下次月经前 14 天。', why: '黄体期相对固定约 14 天，故自周期长度倒推；排卵试纸测 LH 峰、基础体温看双相变化、B 超直视卵泡，各有价值。', myth: '「月经第 14 天一定排卵」——仅对 28 天周期成立，周期不同需倒推。', source: '生殖医学科普' } },
      { text: '月经第 14 天人人都排卵', score: 0,
        feedback: '错误。依周期长度而定。',
        knowledge: { concept: '排卵日因人而异。', why: '', myth: '', source: '' } },
      { text: '不用监测，顺其自然就行', score: 0,
        feedback: '部分人可，但监测能提高命中率。',
        knowledge: { concept: '监测有助。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'prep_32', stage: '备孕', domain: 'prep_nutri', img: 'plate',
    situation: '关于备孕及孕期的钙摄入，正确的是？',
    choices: [
      { text: '保证奶类及豆制品摄入，为孕期和哺乳储备钙', score: 10,
        feedback: '正确。钙需求随孕周增加。',
        knowledge: { concept: '提前储备钙。', why: '胎儿骨骼发育需大量钙，母体钙不足会动用骨钙；孕前奶类、深绿菜、豆制品摄入充足更平稳。', myth: '「孕期再补钙就行」——提前储备更理想。', source: '《中国居民膳食指南》' } },
      { text: '完全不喝牛奶', score: 0,
        feedback: '错误。错失优质钙源。',
        knowledge: { concept: '适量奶类有益。', why: '', myth: '', source: '' } },
      { text: '钙片当糖吃越多越好', score: 0,
        feedback: '错误。过量或致便秘/结石。',
        knowledge: { concept: '钙应适量。', why: '', myth: '', source: '' } }
    ]
  }
]);

window.GAME_DATA.pregnancy = (window.GAME_DATA.pregnancy || []).concat([
  {
    id: 'pg_21', stage: '孕期', domain: 'pg_health', img: 'pill',
    situation: '自然怀孕、无流产史的早期孕妇，关于黄体酮（孕酮）补充，正确的是？',
    choices: [
      { text: '无医嘱不建议常规补充，仅在医生评估特定情况时使用', score: 10,
        feedback: '正确。自然妊娠无需常规保胎。',
        knowledge: { concept: '自然妊娠不常规补孕酮。', why: '多数早期妊娠孕酮由卵巢黄体分泌、自成体系；无指征补充无明确获益，仅对黄体功能不足等特定情况由医生决定。', myth: '「一怀孕就吃孕酮防流产」——无指征使用无益。', source: '《孕激素维持早期妊娠专家共识》' } },
      { text: '一测到怀孕就自己吃孕酮', score: 0,
        feedback: '错误。需医生评估。',
        knowledge: { concept: '勿自行补充。', why: '', myth: '', source: '' } },
      { text: '孕酮越低越要猛补', score: 0,
        feedback: '错误。需结合临床判断。',
        knowledge: { concept: '遵医嘱。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pg_22', stage: '孕期', domain: 'pg_nutri', img: 'scale',
    situation: '单胎、孕前体重正常的孕妇，整个孕期推荐增重约？',
    choices: [
      { text: '约 11.5–16 公斤', score: 10,
        feedback: '正确。增重过多过少都不利。',
        knowledge: { concept: '正常 BMI 孕期增重 11.5–16kg。', why: '增重过多增妊娠期糖尿病/巨大儿风险，过少增低出生体重风险；按孕前 BMI 有不同推荐区间。', myth: '「一人吃两人份，越胖越好」——过量增重有害。', source: 'IOM 孕期增重指南' } },
      { text: '越多越好，尽量胖', score: 0,
        feedback: '错误。过量增重有风险。',
        knowledge: { concept: '增重需适度。', why: '', myth: '', source: '' } },
      { text: '最好不增重', score: 0,
        feedback: '错误。胎儿需营养。',
        knowledge: { concept: '需合理增重。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pg_23', stage: '孕期', domain: 'pg_safety', img: 'run',
    situation: '关于孕期运动，正确的是？',
    choices: [
      { text: '可做散步、孕妇瑜伽、凯格尔运动，避免高温瑜伽与仰卧久躺', score: 10,
        feedback: '正确。适度运动有益。',
        knowledge: { concept: '孕期适度运动安全有益。', why: '规律运动助控体重、缓解背痛、改善情绪；凯格尔锻炼盆底肌；高温环境（如热瑜伽）与长时间仰卧应避免。', myth: '「怀孕就得卧床不动」——无并发症者适度活动更好。', source: 'ACOG 孕期运动建议' } },
      { text: '完全卧床不动最安全', score: 0,
        feedback: '错误。久卧反不利循环。',
        knowledge: { concept: '适度活动更好。', why: '', myth: '', source: '' } },
      { text: '照常跑马拉松高强度', score: 0,
        feedback: '错误。高强度需评估。',
        knowledge: { concept: '避免过度。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pg_24', stage: '孕期', domain: 'pg_danger', img: 'fever',
    situation: '孕早期出现高热（发烧），正确处理是？',
    choices: [
      { text: '及时就医，在医生指导下安全退热，勿硬扛', score: 10,
        feedback: '正确。高热尤其早孕期有风险。',
        knowledge: { concept: '孕期发热应就医退热。', why: '持续高热尤其孕早期可能与某些出生缺陷相关；需查明感染源并用孕期相对安全的退热方式，不宜硬扛。', myth: '「怀孕不能吃任何药硬扛」——高热本身更需处理。', source: '妇产科学诊疗规范' } },
      { text: '硬扛不吃药', score: 0,
        feedback: '错误。高热需处理。',
        knowledge: { concept: '勿硬扛。', why: '', myth: '', source: '' } },
      { text: '自己随便吃退烧药', score: 0,
        feedback: '错误。需医生选药。',
        knowledge: { concept: '遵医嘱用药。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pg_25', stage: '孕期', domain: 'pg_monitor', img: 'test',
    situation: '妊娠期糖尿病筛查（口服葡萄糖耐量 OGTT）的推荐时间是？',
    choices: [
      { text: '孕 24–28 周做', score: 10,
        feedback: '正确。此窗筛查最准。',
        knowledge: { concept: 'OGTT 在 24–28 周。', why: '此时胎盘激素致胰岛素抵抗明显，可显露糖代谢异常；早于此时可能漏诊，晚于则干预窗窄。', myth: '「早期查一次就够了」——中晚期才显异常。', source: '妊娠期糖尿病诊治指南' } },
      { text: '刚怀孕就查', score: 0,
        feedback: '错误。过早无意义。',
        knowledge: { concept: '过早不准。', why: '', myth: '', source: '' } },
      { text: '快生了再查', score: 0,
        feedback: '错误。错过干预窗。',
        knowledge: { concept: '过晚失效。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pg_26', stage: '孕期', domain: 'pg_health', img: 'test',
    situation: '关于唐氏综合征等染色体异常的筛查，正确的是？',
    choices: [
      { text: '可做唐筛或无创 DNA（NIPT）初筛，高风险者进一步羊水穿刺确诊', score: 10,
        feedback: '正确。筛查≠诊断。',
        knowledge: { concept: '筛查提示风险，确诊靠羊穿/绒穿。', why: '唐筛与 NIPT 是无创风险评估；NIPT 准确率较高但仍非确诊，高风险需羊水穿刺染色体核型分析确认。', myth: '「NIPT 高风险就一定是」——需确诊检查。', source: '产前筛查与诊断规范' } },
      { text: '无创 DNA 阳性就直接引产', score: 0,
        feedback: '错误。须先确诊。',
        knowledge: { concept: '先确诊。', why: '', myth: '', source: '' } },
      { text: '年轻不用做筛查', score: 0,
        feedback: '错误。任何年龄都有风险。',
        knowledge: { concept: '均需评估。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pg_27', stage: '孕期', domain: 'pg_nutri', img: 'plate',
    situation: '孕中晚期补钙，建议是？',
    choices: [
      { text: '奶类+豆制品为主，必要时在医生指导下补钙剂', score: 10,
        feedback: '正确。中晚期钙需求升高。',
        knowledge: { concept: '孕中晚期需增加钙。', why: '胎儿骨骼快速钙化，母体每日钙需求升高；饮食不足时遵医嘱补充钙剂，并配合维 D 助吸收。', myth: '「腿抽筋才补钙」——缺省已需储备。', source: '《中国居民膳食指南》孕期' } },
      { text: '完全不补', score: 0,
        feedback: '错误。需求增加。',
        knowledge: { concept: '需补充。', why: '', myth: '', source: '' } },
      { text: '钙片当饭吃', score: 0,
        feedback: '错误。过量有副作用。',
        knowledge: { concept: '适量。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pg_28', stage: '孕期', domain: 'pg_safety', img: 'sleep',
    situation: '孕中晚期睡觉姿势，正确的是？',
    choices: [
      { text: '推荐左侧卧改善胎盘血流，但怎么舒服、能睡好最重要', score: 10,
        feedback: '正确。无需强迫单一姿势。',
        knowledge: { concept: '左侧卧优先，舒适为要。', why: '左侧卧减轻子宫对下腔静脉压迫、改善回心血量与胎盘灌注；但长期固定姿势易疲劳，以能入睡为准，可左右交替。', myth: '「必须整夜左侧卧」——睡不好反而不利。', source: 'ACOG 孕期建议' } },
      { text: '必须整夜严格左侧卧', score: 0,
        feedback: '错误。以舒适为准。',
        knowledge: { concept: '舒适优先。', why: '', myth: '', source: '' } },
      { text: '平躺最舒服随便躺', score: 0,
        feedback: '错误。仰平卧可能压迫血管。',
        knowledge: { concept: '避免久仰卧。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pg_29', stage: '孕期', domain: 'pg_danger', img: 'warning',
    situation: '关于子痫前期（妊娠期高血压疾病）的危险信号，正确的是？',
    choices: [
      { text: '出现持续头痛、视力模糊、突发水肿加重、血压升高应立即就医', score: 10,
        feedback: '正确。这些是警示征。',
        knowledge: { concept: '头痛/视物模糊/水肿骤增提示需急诊。', why: '子痫前期表现为血压升高伴蛋白尿或多器官受累；头痛、眼花、上腹痛、水肿骤增是病情加重信号，可进展为抽搐，须尽快就诊。', myth: '「腿肿一点正常不用管」——突发加重要警惕。', source: '妊娠期高血压疾病诊治指南' } },
      { text: '忍忍就过去了', score: 0,
        feedback: '错误。可危及生命。',
        knowledge: { concept: '须就医。', why: '', myth: '', source: '' } },
      { text: '自己吃降压药', score: 0,
        feedback: '错误。需专业评估。',
        knowledge: { concept: '遵医嘱。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pg_30', stage: '孕期', domain: 'pg_health', img: 'test',
    situation: '系统超声（大排畸）的最佳检查孕周是？',
    choices: [
      { text: '孕 20–24 周', score: 10,
        feedback: '正确。此时结构观察最清晰。',
        knowledge: { concept: '大排畸在 20–24 周。', why: '此时胎儿大小适中、羊水充足、器官结构可辨，便于排查重大畸形；过早过小、过晚体位受限。', myth: '「越早看越放心」——过小看不清结构。', source: '产前超声规范' } },
      { text: '孕 12 周', score: 0,
        feedback: '错误。结构尚难辨。',
        knowledge: { concept: '过早看不清。', why: '', myth: '', source: '' } },
      { text: '孕 32 周以后', score: 0,
        feedback: '错误。体位受限难查全。',
        knowledge: { concept: '过晚受限。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pg_31', stage: '孕期', domain: 'pg_monitor', img: 'pulse',
    situation: '初产妇一般在怀孕多久开始感觉到胎动？',
    choices: [
      { text: '约 18–20 周（经产妇可能更早）', score: 10,
        feedback: '正确。初产妇感知稍晚。',
        knowledge: { concept: '初感胎动约 18–20 周。', why: '早期胎动微弱如冒泡/肠蠕动，初产妇经验少常更晚察觉；经产妇约 16–18 周即可感。孕晚期应规律数胎动。', myth: '「12 周就能感觉到」——此时胎动太弱难感知。', source: '胎心胎动监测指南' } },
      { text: '12 周就能明显感觉到', score: 0,
        feedback: '错误。过早难以察觉。',
        knowledge: { concept: '过早难感。', why: '', myth: '', source: '' } },
      { text: '要到生之前才有', score: 0,
        feedback: '错误。中孕期即可感。',
        knowledge: { concept: '中孕期可感。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pg_32', stage: '孕期', domain: 'pg_nutri', img: 'plate',
    situation: '关于孕期吃蔬果与预防便秘，正确的是？',
    choices: [
      { text: '保证蔬果与膳食纤维、多喝水，生食彻底清洗防李斯特菌', score: 10,
        feedback: '正确。纤维+水缓解孕期便秘。',
        knowledge: { concept: '膳食纤维助防便秘。', why: '孕激素使肠蠕动减慢易便秘；蔬果全谷提供纤维，饮水助排便；生食（沙拉、未熟奶酪）须防李斯特菌等感染。', myth: '「便秘用猛泻药」——优先饮食调节，用药遵医嘱。', source: '《中国居民膳食指南》孕期' } },
      { text: '只吃肉不吃菜', score: 0,
        feedback: '错误。缺纤维加重便秘。',
        knowledge: { concept: '需蔬果纤维。', why: '', myth: '', source: '' } },
      { text: '生冷随便吃不怕', score: 0,
        feedback: '错误。生食有感染风险。',
        knowledge: { concept: '生食须谨慎。', why: '', myth: '', source: '' } }
    ]
  }
]);

window.GAME_DATA.delivery = (window.GAME_DATA.delivery || []).concat([
  {
    id: 'dl_21', stage: '分娩', domain: 'dl_sign', img: 'labor',
    situation: '出现以下哪种情况，提示应准备去医院待产？',
    choices: [
      { text: '规律宫缩约每 5 分钟一次、每次持续 30 秒以上并渐强', score: 10,
        feedback: '正确。规律渐强宫缩是临产信号。',
        knowledge: { concept: '规律宫缩是入院指征。', why: '真临产宫缩间隔渐短、强度增加、不缓解；约 5 分钟一次且规律，说明产程推进，应入院。初产妇可稍早、经产妇更要及时。', myth: '「等疼得受不了再去」——经产妇产程快，宜早。', source: '产程管理指南' } },
      { text: '偶尔肚子发紧一下', score: 0,
        feedback: '错误。多为假宫缩。',
        knowledge: { concept: '假宫缩非临产。', why: '', myth: '', source: '' } },
      { text: '能吃能睡毫无感觉', score: 0,
        feedback: '错误。未临产。',
        knowledge: { concept: '未发动。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'dl_22', stage: '分娩', domain: 'dl_mode', img: 'breathe',
    situation: '关于拉玛泽呼吸法等产程呼吸配合，正确的是？',
    choices: [
      { text: '提前练习，宫缩时放松身心、按节奏呼吸，减少紧张与耗氧', score: 10,
        feedback: '正确。呼吸法助放松配合。',
        knowledge: { concept: '呼吸法助产程配合。', why: '有节奏的呼吸降低焦虑、改善氧供、让产妇更主动参与；需产前练习才能产程中用得上。', myth: '「到时临场发挥就行」——不练易慌乱。', source: '产科宣教' } },
      { text: '不用练，到时候自然就会', score: 0,
        feedback: '错误。需提前练习。',
        knowledge: { concept: '需练习。', why: '', myth: '', source: '' } },
      { text: '宫缩时憋气不乱动', score: 0,
        feedback: '错误。应配合呼吸。',
        knowledge: { concept: '配合呼吸。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'dl_23', stage: '分娩', domain: 'dl_baby', img: 'breast',
    situation: '关于出生后早开奶（早接触早吸吮），正确的是？',
    choices: [
      { text: '出生后尽早让婴儿吸吮母乳，初乳富含抗体且助建立泌乳', score: 10,
        feedback: '正确。早吸吮益处多。',
        knowledge: { concept: '早开奶促进泌乳与免疫。', why: '初乳含分泌型 IgA 等抗体与生长因子；早吸吮刺激催产素、建立喷乳反射，并稳定新生儿血糖与体温。', myth: '「没奶就先喂奶粉」——早吸吮本身促泌乳，除非医学指征。', source: 'WHO 母乳喂养建议' } },
      { text: '先喂奶粉，有奶再母乳', score: 0,
        feedback: '错误。除非医学指征。',
        knowledge: { concept: '优先早吸吮。', why: '', myth: '', source: '' } },
      { text: '等乳房胀了再喂', score: 0,
        feedback: '错误。早吸吮更利建立。',
        knowledge: { concept: '尽早吸吮。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'dl_24', stage: '分娩', domain: 'dl_recover', img: 'bath',
    situation: '顺产会阴侧切或裂伤伤口的护理，正确的是？',
    choices: [
      { text: '保持清洁干燥，按需温水冲洗/坐浴，勤换卫生垫', score: 10,
        feedback: '正确。清洁防感染。',
        knowledge: { concept: '会阴伤口重在清洁。', why: '产后恶露与排便易污染伤口；温水冲洗、勤换垫、保持透气可降低感染与不适，遵医嘱坐浴。', myth: '「伤口不能碰水」——温水清洁反而促愈。', source: '产后护理常规' } },
      { text: '不洗不换捂着', score: 0,
        feedback: '错误。易感染。',
        knowledge: { concept: '需清洁。', why: '', myth: '', source: '' } },
      { text: '用力擦拭伤口', score: 0,
        feedback: '错误。摩擦加重损伤。',
        knowledge: { concept: '轻柔清洁。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'dl_25', stage: '分娩', domain: 'dl_sign', img: 'bag',
    situation: '关于待产包的准备时间，建议是？',
    choices: [
      { text: '约孕 36 周前备好（证件、产褥垫、宝宝衣物、妈咪用品）', score: 10,
        feedback: '正确。足月前备妥更从容。',
        knowledge: { concept: '待产包孕晚期提前备。', why: '37 周后随时可能临产，提前整理证件与用品避免慌乱；可分妈妈用品与宝宝用品两类装好。', myth: '「发动了再收拾」——紧急时易遗漏。', source: '产科宣教' } },
      { text: '发动了现收拾', score: 0,
        feedback: '错误。易遗漏紧张。',
        knowledge: { concept: '提前备。', why: '', myth: '', source: '' } },
      { text: '住院再买就行', score: 0,
        feedback: '错误。部分用品需自备。',
        knowledge: { concept: '自备更稳。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'dl_26', stage: '分娩', domain: 'dl_mode', img: 'hospital',
    situation: '关于剖宫产，正确的是？',
    choices: [
      { text: '有医学指征（如胎位不正、胎儿窘迫、前置胎盘）才做，非怕疼首选', score: 10,
        feedback: '正确。剖宫产是手术非捷径。',
        knowledge: { concept: '剖宫产应有医学指征。', why: '剖宫产能解决特定难产与母胎危险，但是手术有出血、感染、粘连等风险；无指征时顺产恢复更快。', myth: '「剖比顺安全省事」——手术同样有风险。', source: '剖宫产手术指征规范' } },
      { text: '怕疼就直接剖', score: 0,
        feedback: '错误。非首选。',
        knowledge: { concept: '非怕疼首选。', why: '', myth: '', source: '' } },
      { text: '想哪天剖哪天剖', score: 0,
        feedback: '错误。需评估孕周与指征。',
        knowledge: { concept: '依指征。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'dl_27', stage: '分娩', domain: 'dl_water', img: 'water',
    situation: '破水（胎膜早破）后，去医院时应向医生提供哪些信息？',
    choices: [
      { text: '破水时间、羊水颜色（清/黄绿/血性）与量，以及有无宫缩', score: 10,
        feedback: '正确。这些信息影响处理。',
        knowledge: { concept: '破水信息很关键。', why: '羊水黄绿提示胎粪污染、血性需排查胎盘问题；破水时间久增感染风险；医生据此决定催产或紧急处理。', myth: '「只说破水就行」——细节决定处置快慢。', source: '产科急症处理' } },
      { text: '什么都不用说', score: 0,
        feedback: '错误。信息很重要。',
        knowledge: { concept: '需说明情况。', why: '', myth: '', source: '' } },
      { text: '只说疼不疼', score: 0,
        feedback: '错误。破水细节更要紧。',
        knowledge: { concept: '破水细节优先。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'dl_28', stage: '分娩', domain: 'dl_baby', img: 'skin',
    situation: '新生儿保暖，正确的是？',
    choices: [
      { text: '注意保温但避免过热包裹，室温适宜、摸后颈判断冷暖', score: 10,
        feedback: '正确。新生儿体温调节差。',
        knowledge: { concept: '新生儿保暖防过热。', why: '婴儿体表面积大、产热少，易低体温；但包裹过厚易过热甚至捂热综合征，以后颈温热、不出汗为宜。', myth: '「裹得越厚越好」——过热有害。', source: '新生儿护理常规' } },
      { text: '裹得越厚越安全', score: 0,
        feedback: '错误。过热有风险。',
        knowledge: { concept: '避免过热。', why: '', myth: '', source: '' } },
      { text: '冻着练耐寒', score: 0,
        feedback: '错误。低体温危险。',
        knowledge: { concept: '需保暖。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'dl_29', stage: '分娩', domain: 'dl_recover', img: 'mood',
    situation: '关于产后情绪，正确的是？',
    choices: [
      { text: '产后情绪低落常见；若持续 >2 周、影响生活或有伤害自己/宝宝的念头，须就医', score: 10,
        feedback: '正确。警惕产后抑郁。',
        knowledge: { concept: '识别产后抑郁信号。', why: '激素波动与角色适应使情绪低落多见（产后忧郁）；若持续加重、伴失眠厌食或无价值感，可能是抑郁症，需专业帮助。', myth: '「心情不好忍忍就好」——严重抑郁需治疗。', source: '产后抑郁防治指南' } },
      { text: '心情差忍忍就行', score: 0,
        feedback: '错误。严重需就医。',
        knowledge: { concept: '勿硬扛。', why: '', myth: '', source: '' } },
      { text: '产妇矫情不用管', score: 0,
        feedback: '错误。需家人支持。',
        knowledge: { concept: '需支持。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'dl_30', stage: '分娩', domain: 'dl_mode', img: 'birth',
    situation: '第二产程（宫口开全后）用力，正确配合是？',
    choices: [
      { text: '宫缩来时深吸气后屏气向下用力，宫缩间歇放松休息、换气', score: 10,
        feedback: '正确。配合宫缩省力高效。',
        knowledge: { concept: '宫缩时用力、间歇休息。', why: '屏气向下增加腹压助胎头下降；间歇放松可恢复体力、避免持续缺氧，配合助产士口令更顺畅。', myth: '「一直憋着用力」——持续屏气易疲劳缺氧。', source: '产程配合宣教' } },
      { text: '一直憋气不停用力', score: 0,
        feedback: '错误。易疲劳缺氧。',
        knowledge: { concept: '间歇休息。', why: '', myth: '', source: '' } },
      { text: '宫缩时大喊放松', score: 0,
        feedback: '错误。应配合用力。',
        knowledge: { concept: '配合宫缩。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'dl_31', stage: '分娩', domain: 'dl_sign', img: 'warning',
    situation: '孕 37 周前出现规律宫缩伴宫颈变化、腰酸下坠，可能是？',
    choices: [
      { text: '早产征兆，应立即就医评估、争取保胎或促肺成熟', score: 10,
        feedback: '正确。早产需及时干预。',
        knowledge: { concept: '<37 周规律宫缩警惕早产。', why: '早产是新生儿并发症主因；及早就医可用宫缩抑制剂、促胎肺成熟等改善结局，延长孕周。', myth: '「还没到月忍忍就好」——早产越拖延越被动。', source: '早产诊治指南' } },
      { text: '假性宫缩不用管', score: 0,
        feedback: '错误。规律宫缩伴变化要警惕。',
        knowledge: { concept: '需鉴别。', why: '', myth: '', source: '' } },
      { text: '自己吃止疼药', score: 0,
        feedback: '错误。勿自行用药。',
        knowledge: { concept: '就医。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'dl_32', stage: '分娩', domain: 'dl_recover', img: 'calendar',
    situation: '产后复查（产后访视/42 天检查）的目的是？',
    choices: [
      { text: '评估子宫复旧、伤口恢复、盆底与恶露情况，及时发现异常', score: 10,
        feedback: '正确。产后复查很重要。',
        knowledge: { concept: '产后 42 天复查全面评估。', why: '分娩后生殖与盆底需数周恢复；复查可发现子宫复旧不全、伤口愈合差、盆底松弛、贫血等，指导康复与避孕。', myth: '「没不舒服就不查」——部分问题无症状。', source: '产后保健规范' } },
      { text: '没不舒服就不去', score: 0,
        feedback: '错误。复查有必要。',
        knowledge: { concept: '应复查。', why: '', myth: '', source: '' } },
      { text: '等半年再说', score: 0,
        feedback: '错误。错过评估窗。',
        knowledge: { concept: '按时复查。', why: '', myth: '', source: '' } }
    ]
  }
]);

window.GAME_DATA.parenting = (window.GAME_DATA.parenting || []).concat([
  {
    id: 'pr_21', stage: '育儿', domain: 'pr_feed', img: 'breast',
    situation: '怎么判断母乳是否够吃，正确的是？',
    choices: [
      { text: '看尿量（每天 6 片以上沉甸甸湿尿布）和体重稳步增长，而非只听哭声', score: 10,
        feedback: '正确。尿量与体重是客观指标。',
        knowledge: { concept: '母乳足不足看尿量与体重。', why: '婴儿胃小频繁要吃正常；客观信号是每日湿尿布≥6、大便正常、体重按曲线增长，说明摄入足够。', myth: '「哭就是没吃饱」——哭闹原因很多（困、肠胀气）。', source: '母乳喂养评估' } },
      { text: '一听哭就是饿、马上加奶粉', score: 0,
        feedback: '错误。哭≠饿。',
        knowledge: { concept: '哭不都等于饿。', why: '', myth: '', source: '' } },
      { text: '乳房不胀就是没奶', score: 0,
        feedback: '错误。供需平衡后未必胀。',
        knowledge: { concept: '不胀≠没奶。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pr_22', stage: '育儿', domain: 'pr_safe', img: 'burp',
    situation: '婴儿吃奶后频繁呛咳、面色发青，应？',
    choices: [
      { text: '立即采用婴儿海姆立克（背拍+胸压）并呼救，平时学习正确手法', score: 10,
        feedback: '正确。呛奶窒息需立即处理。',
        knowledge: { concept: '婴儿呛奶窒息用背拍+胸压。', why: '婴儿气道细，奶液误吸可窒息；让其俯卧前臂、头低脚高，掌根拍背 5 次，无效则两乳房间胸外压 5 次，循环并呼救。', myth: '「竖抱拍嗝就能解决」——已窒息须急救而非拍嗝。', source: '婴儿急救指南（AAP）' } },
      { text: '继续竖抱拍嗝不管', score: 0,
        feedback: '错误。已窒息须急救。',
        knowledge: { concept: '须急救。', why: '', myth: '', source: '' } },
      { text: '倒提脚抖', score: 0,
        feedback: '错误。倒提有误伤风险。',
        knowledge: { concept: '勿倒提。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pr_23', stage: '育儿', domain: 'pr_screen', img: 'skin',
    situation: '关于新生儿常见皮疹（湿疹/热疹/尿布疹），正确的是？',
    choices: [
      { text: '保持皮肤干爽清洁，尿布疹勤换垫、湿疹保湿，严重时遵医嘱用药', score: 10,
        feedback: '正确。分型护理。',
        knowledge: { concept: '皮疹分类型护理。', why: '热疹因过热多汗、需降温透气；尿布疹因潮湿刺激、需勤换保持干爽；湿疹与屏障受损有关、需保湿，严重时用医嘱药膏。', myth: '「都涂痱子粉」——湿疹越扑粉越干。', source: '婴儿皮肤护理' } },
      { text: '全用同一种粉对付', score: 0,
        feedback: '错误。需分型。',
        knowledge: { concept: '分型处理。', why: '', myth: '', source: '' } },
      { text: '不用管自己会好', score: 0,
        feedback: '错误。重者可感染。',
        knowledge: { concept: '需护理。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pr_24', stage: '育儿', domain: 'pr_develop', img: 'play',
    situation: '关于「俯卧时间」（tummy time），正确的是？',
    choices: [
      { text: '清醒时每天累计做俯卧，锻炼颈肩；但睡眠必须仰卧', score: 10,
        feedback: '正确。俯卧醒着练、睡着仰躺。',
        knowledge: { concept: '俯卧时间促发育、睡眠须仰卧。', why: '清醒俯卧锻炼颈背肌、防扁头；睡眠仰卧是防婴儿猝死综合征（SIDS）的关键，二者不冲突。', myth: '「趴睡睡得香」——趴睡增 SIDS 风险。', source: 'AAP 睡眠安全' } },
      { text: '睡觉也趴着更好', score: 0,
        feedback: '错误。趴睡增猝死风险。',
        knowledge: { concept: '睡眠仰卧。', why: '', myth: '', source: '' } },
      { text: '从不俯卧免得累', score: 0,
        feedback: '错误。缺锻炼影响发育。',
        knowledge: { concept: '需俯卧时间。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pr_25', stage: '育儿', domain: 'pr_recover', img: 'pill',
    situation: '哺乳期妈妈需要用药时，正确的是？',
    choices: [
      { text: '用药前咨询医生/药师，选哺乳期相对安全的药，必要时暂停哺乳', score: 10,
        feedback: '正确。权衡利弊。',
        knowledge: { concept: '哺乳期用药需评估。', why: '多数药仅少量入乳，但部分（如某些抗生素、精神类药）需谨慎；由医生选 L1/L2 安全级药物，必要时短暂暂停哺乳并排空维持奶量。', myth: '「哺乳绝对不能吃任何药」——许多药可用。', source: 'LactMed 哺乳期用药库' } },
      { text: '自己随便买药吃', score: 0,
        feedback: '错误。部分药入乳。',
        knowledge: { concept: '需咨询。', why: '', myth: '', source: '' } },
      { text: '一律断奶再吃药', score: 0,
        feedback: '错误。多数无需断奶。',
        knowledge: { concept: '多数可继续哺乳。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pr_26', stage: '育儿', domain: 'pr_feed', img: 'vitamins',
    situation: '纯母乳喂养的宝宝，维生素 D 怎么补？',
    choices: [
      { text: '出生后数日开补，约 400 IU/天， until 饮食均衡', score: 10,
        feedback: '正确。母乳维 D 不足。',
        knowledge: { concept: '母乳宝宝需补维 D 400IU/天。', why: '母乳维 D 含量低、婴儿日照有限，易缺乏影响钙磷与骨骼；出生数日补 400IU 是通用建议，配方奶按摄入量折算。', myth: '「母乳啥都有不用补」——维 D 确实不足。', source: 'AAP 营养指南' } },
      { text: '完全不用补', score: 0,
        feedback: '错误。易缺乏。',
        knowledge: { concept: '需补充。', why: '', myth: '', source: '' } },
      { text: '等大些晒太阳就行', score: 0,
        feedback: '错误。婴儿宜少直晒。',
        knowledge: { concept: '需口服补充。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pr_27', stage: '育儿', domain: 'pr_safe', img: 'support',
    situation: '婴儿乘车安全，正确的是？',
    choices: [
      { text: '使用反向安装的儿童安全座椅，勿由成人怀抱乘坐', score: 10,
        feedback: '正确。安全座椅保命。',
        knowledge: { concept: '婴儿反向安全座椅。', why: '车祸中怀抱无法固定婴儿；反向安装更好保护头颈，建议用到至少 2 岁或超身高上限再正向。', myth: '「抱着更安心」——急刹时成人抱不住。', source: 'AAP 乘车安全' } },
      { text: '大人抱着坐就行', score: 0,
        feedback: '错误。急刹极危险。',
        knowledge: { concept: '勿怀抱。', why: '', myth: '', source: '' } },
      { text: '用成人安全带勒住', score: 0,
        feedback: '错误。不适合婴儿。',
        knowledge: { concept: '需专用座椅。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pr_28', stage: '育儿', domain: 'pr_screen', img: 'fever',
    situation: '3 个月以内小婴儿体温 ≥38℃，应？',
    choices: [
      { text: '立即就医，不自行退热了事', score: 10,
        feedback: '正确。小婴儿发热需紧急评估。',
        knowledge: { concept: '<3 月发热 ≥38℃ 立即就医。', why: '小婴儿免疫不成熟，发热可能提示严重细菌感染（如泌尿道、血流），症状表现不典型，须医生评估而非仅退热。', myth: '「先退烧观察」——小婴儿忌拖延。', source: 'AAP 婴儿发热管理' } },
      { text: '先物理降温观察一天', score: 0,
        feedback: '错误。小婴儿需急查。',
        knowledge: { concept: '立即就医。', why: '', myth: '', source: '' } },
      { text: '喂点退烧药睡一觉', score: 0,
        feedback: '错误。勿自行用药掩盖病情。',
        knowledge: { concept: '勿自行处理。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pr_29', stage: '育儿', domain: 'pr_develop', img: 'spoon',
    situation: '关于辅食添加（约 6 月龄），正确的是？',
    choices: [
      { text: '约 6 月龄开始，先铁强化米粉/肉泥等单一食物，逐步多样并观察过敏', score: 10,
        feedback: '正确。由单一到多样。',
        knowledge: { concept: '辅食约 6 月、单一起步。', why: '满 6 月母乳铁渐不足，需富铁辅食；逐样添加便于识别过敏（新食物观察 2–3 天），由泥糊到末状渐进。', myth: '「越早加越好」——过早增过敏与肾负担。', source: '《中国居民膳食指南》婴幼儿' } },
      { text: '满月就加米糊', score: 0,
        feedback: '错误。过早有害。',
        knowledge: { concept: '勿过早。', why: '', myth: '', source: '' } },
      { text: '直接给多种混合辅食', score: 0,
        feedback: '错误。难辨过敏。',
        knowledge: { concept: '逐样添加。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pr_30', stage: '育儿', domain: 'pr_safe', img: 'crib',
    situation: '关于预防婴儿坠床/跌落，正确的是？',
    choices: [
      { text: '换尿布时不离手，婴儿独处必在高围栏床/地面，床边加护栏', score: 10,
        feedback: '正确。预防重于处理。',
        knowledge: { concept: '预防坠床靠不离视与围栏。', why: '婴儿会翻身滚动后极易坠床；换洗时不离手、睡床加护栏、独处放地面爬行垫可大幅降低风险。', myth: '「放中间就不会掉」——会滚到边。', source: '婴儿安全护理' } },
      { text: '放床中间就行', score: 0,
        feedback: '错误。会滚到边。',
        knowledge: { concept: '需围栏。', why: '', myth: '', source: '' } },
      { text: '掉一次没事', score: 0,
        feedback: '错误。防反复跌落伤。',
        knowledge: { concept: '需预防。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pr_31', stage: '育儿', domain: 'pr_screen', img: 'test',
    situation: '关于新生儿听力与视力筛查，正确的是？',
    choices: [
      { text: '听力筛查出生后即做；视力/眼发育在儿保定期评估', score: 10,
        feedback: '正确。早筛早干预。',
        knowledge: { concept: '听力出生筛、视力定期评。', why: '听力损失早干预关乎语言发育，出院前完成初筛； Eye 红光反射、追视等由儿保在随访中评估，异常转诊。', myth: '「看起来能看就行」——需客观筛查。', source: '新生儿疾病筛查规范' } },
      { text: '长大了自然知道', score: 0,
        feedback: '错误。延误影响发育。',
        knowledge: { concept: '需筛查。', why: '', myth: '', source: '' } },
      { text: '不查也没事', score: 0,
        feedback: '错误。错过干预期。',
        knowledge: { concept: '应查。', why: '', myth: '', source: '' } }
    ]
  },
  {
    id: 'pr_32', stage: '育儿', domain: 'pr_recover', img: 'shield',
    situation: '关于哺乳期/产后的避孕，正确的是？',
    choices: [
      { text: '即使哺乳也可能恢复排卵，恢复性生活应用可靠避孕（如避孕套/节育环）', score: 10,
        feedback: '正确。哺乳非绝对避孕。',
        knowledge: { concept: '哺乳不绝对避孕。', why: '排卵可早于月经恢复，故哺乳期内也可能再孕；屏障法（套）不影响哺乳，孕激素宫内节育系统等也可选，用药遵医嘱。', myth: '「喂奶就不会怀孕」——仍可能排卵受孕。', source: '产后避孕指南' } },
      { text: '喂奶绝对不会怀孕', score: 0,
        feedback: '错误。仍可能排卵。',
        knowledge: { concept: '哺乳非避孕。', why: '', myth: '', source: '' } },
      { text: '等来月经再说', score: 0,
        feedback: '错误。排卵可能先至。',
        knowledge: { concept: '排卵或先于月经。', why: '', myth: '', source: '' } }
    ]
  }
]);
