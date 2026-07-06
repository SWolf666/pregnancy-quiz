window.GAME_STAGES = [
  {
    id: 'prep',
    name: '备孕',
    emoji: '🌱',
    file: 'prep.js',
    start: 'prep_01',
    intro: '迎接新生命的第一步。学会科学检查、营养补充和生活方式调整，为宝宝准备好最棒的起跑线。',
    domains: [
      { id: 'prep_check', name: '检查与受孕评估' },
      { id: 'prep_nutri', name: '营养与补充' },
      { id: 'prep_life', name: '生活方式管理' },
      { id: 'prep_risk', name: '风险规避与慢病' }
    ]
  },
  {
    id: 'pregnancy',
    name: '孕期',
    emoji: '🤰',
    file: 'pregnancy.js',
    start: 'pg_01',
    intro: '十个月的奇妙旅程。掌握产检节奏、营养体重、安全运动和危险信号，安心度过每一天。',
    domains: [
      { id: 'pg_health', name: '早孕与产检' },
      { id: 'pg_nutri', name: '营养与体重' },
      { id: 'pg_safety', name: '运动与作息' },
      { id: 'pg_danger', name: '危险信号与用药' },
      { id: 'pg_monitor', name: '监测与保健' }
    ]
  },
  {
    id: 'delivery',
    name: '分娩',
    emoji: '🏥',
    file: 'delivery.js',
    start: 'dl_01',
    intro: '迎接见面的时刻。识别临产信号、了解产程配合与无痛分娩，从容迎接宝宝。',
    domains: [
      { id: 'dl_sign', name: '临产识别与入院' },
      { id: 'dl_water', name: '破水应对' },
      { id: 'dl_mode', name: '分娩决策与配合' },
      { id: 'dl_baby', name: '新生儿与早接触' },
      { id: 'dl_recover', name: '产后护理' }
    ]
  },
  {
    id: 'parenting',
    name: '育儿',
    emoji: '👶',
    file: 'parenting.js',
    start: 'pr_01',
    intro: '爱与照护的开始。母乳喂养、黄疸、睡眠安全、疫苗与产后恢复，做有准备的父母。',
    domains: [
      { id: 'pr_feed', name: '喂养与消化' },
      { id: 'pr_safe', name: '安全与护理' },
      { id: 'pr_screen', name: '筛查与疾病' },
      { id: 'pr_recover', name: '产后恢复' },
      { id: 'pr_develop', name: '成长与早教' }
    ]
  }
];
