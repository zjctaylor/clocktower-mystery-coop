export const ACTS = [
  {
    id: 1,
    title: '第一幕 · 封锁之夜',
    subtitle: '勘查书房与地下档案室，双人同步校准停摆的落地星钟',
    objectiveA: '勘查书房桌案与落地星钟，与苏晚核对停摆时刻与星象顺序，校准钟表机关。',
    objectiveB: '开启紫光鉴识灯检视制图桌蓝图，读取同步规则并在主钟面板压下配重阀。'
  },
  {
    id: 2,
    title: '第二幕 · 暗管交锋',
    subtitle: '利用气动暗管互传样本，完成毒理检验并破解鸟笼锁与壁画保险柜',
    objectiveA: '提取茶杯与发条样本管发往暗管；前往玻璃花房勘查鞋印、解开鸟笼锁，并打开书房壁画保险柜。',
    objectiveB: '接收样本完成化学显色毒理检验；破译账本编号与三钟共鸣乐谱，报送林默开启花房与保险柜机关。'
  },
  {
    id: 3,
    title: '第三幕 · 证词交锋',
    subtitle: '讯问四位庄园留宿者，比对铁证逐一戳破不在场证明谎言',
    objectiveA: '盘问四位嫌疑人的案发夜行踪，结合现场物证指证矛盾证词。',
    objectiveB: '用密档、毒理报告与建筑风道图纸交叉核对嫌疑人证词，协助击破核心谎言。'
  },
  {
    id: 4,
    title: '第四幕 · 双生终审',
    subtitle: '在共享推理墙串联核心真相，并与搭档统一意见提交最终指认',
    objectiveA: '在红线推理墙串联全部核心推论，与苏晚确认真凶、手法与动机后共同锁定结案书。',
    objectiveB: '核验共享推理墙的全部红线推论，与林默达成一致并双人锁定最终结案书。'
  }
];

export const ROOMS = {
  study: {
    id: 'study',
    owner: 'A',
    name: '钟表师书房',
    enName: 'CLOCKMAKER STUDY',
    actRequired: 1,
    type: 'image',
    src: './assets/scene_study.jpg',
    ambientTag: '主楼二层 · 反锁案发现场',
    description: '红木书桌上的青瓷茶杯倾覆，落地星钟停在 21:15，壁炉余烬中残留半张焦黑信纸，油画后藏着黄铜保险柜。',
    hotspots: [
      {
        id: 'study_clock',
        x: 11.5,
        y: 43,
        label: '落地星钟',
        subtitle: '停在 21:15 的双摆机关钟',
        action: 'puzzle_clock',
        clueId: 'clue_stopped_clock',
        clueTitle: '停摆的落地星钟（21:15）',
        inspectText: '落地星钟的指针死死卡在 21:15，表盘下方有三枚可旋转的「日 / 月 / 星」黄铜星象转盘，背板铭刻小字：「主辅双摆，非同频莫启」。'
      },
      {
        id: 'study_tea',
        x: 43,
        y: 79,
        align: 'left',
        label: '倾覆青瓷茶杯',
        subtitle: '残留苦杏仁与草药味',
        action: 'inspect',
        clueId: 'clue_warm_tea',
        itemId: 'tea_sample',
        clueTitle: '尚存余温的青瓷残茶',
        inspectText: '青瓷杯倾覆在书桌上，杯壁尚有余温，飘散着淡苦草药味。你用鲁米诺试纸与玻璃管采集了【残茶与旋钮混合样本管】，可通过气动暗管发给苏晚做化学显色检验！'
      },
      {
        id: 'study_watch',
        x: 58,
        y: 73,
        label: '顾老先生怀表',
        subtitle: '时间与落地钟不符！',
        action: 'inspect',
        clueId: 'clue_pocket_watch',
        clueTitle: '停在 21:45 的金壳怀表',
        inspectText: '顾明远贴身携带的瑞士金壳怀表竟然停在 21:45——比书房落地钟晚了整整 30 分钟！放大镜下可见怀表调时旋钮表面沾有一层极薄的淡黄色油脂。'
      },
      {
        id: 'study_safe',
        x: 58.5,
        y: 33,
        label: '油画后黄铜保险柜',
        subtitle: '四位密码 + 三音共振锁',
        action: 'puzzle_safe',
        minAct: 1,
        inspectText: '推开歪斜的顾老先生油画，墙内嵌着一只精密黄铜保险柜：需要输入 4 位年份密码，并按特定顺序敲响三枚共鸣音栓。'
      },
      {
        id: 'study_fireplace',
        x: 88,
        y: 76,
        align: 'left',
        label: '壁炉焦黑残纸',
        subtitle: '似乎被仓促焚毁',
        action: 'inspect',
        clueId: 'clue_burned_will',
        clueTitle: '壁炉焦黑遗嘱残片',
        inspectText: '余烬旁散落着未燃尽的宣纸残角，勉强辨认出顾明远手迹：「……怀安账目亏空……星钟专利本非顾氏所独有……重立遗嘱……」。'
      }
    ]
  },
  conservatory: {
    id: 'conservatory',
    owner: 'A',
    name: '雨夜玻璃花房',
    enName: 'GLASS CONSERVATORY',
    actRequired: 2,
    type: 'image',
    src: './assets/scene_conservatory.jpg',
    ambientTag: '主楼西侧 · 药草温室与偏门',
    description: '暴雨冲刷着拱形玻璃穹顶，花台上几株紫色乌头草被齐根剪断，黑白地砖上留着一串指向地下钟楼的泥脚印。',
    hotspots: [
      {
        id: 'cons_aconite',
        x: 17,
        y: 63,
        label: '紫色乌头草与园艺剪',
        subtitle: '新鲜切口与残留汁液',
        action: 'inspect',
        clueId: 'clue_conservatory_mud',
        clueTitle: '刚被剪采的剧毒乌头草',
        inspectText: '木台上的紫色乌头草切口尚湿润，一旁的园艺剪刃上粘着新鲜汁液与碾碎根茎的蜡质油脂——案发前不久有人在此紧急提炼乌头碱！'
      },
      {
        id: 'cons_cup',
        x: 38,
        y: 88,
        align: 'left',
        label: '摔碎的药茶杯',
        subtitle: '与书房同款青瓷',
        action: 'inspect',
        clueId: 'clue_warm_tea',
        inspectText: '花房门口跌碎了另一只青瓷杯，里面残留着同样的「夜安散」安眠草药香，似乎有人在 21:20 前后仓皇撞落。'
      },
      {
        id: 'cons_footprints',
        x: 61,
        y: 89,
        label: '黑白砖泥靴印',
        subtitle: '38码 · 左后跟缺口',
        action: 'inspect',
        clueId: 'clue_bootprint_38',
        clueTitle: '38码左跟缺口短靴泥印',
        inspectText: '放大镜精密测量：鞋印长约 24 厘米（约 38 码女性或偏瘦短靴），左脚鞋跟外侧有一道独特的半月形缺口，脚印一路延伸向地下钟楼偏门！'
      },
      {
        id: 'cons_birdcage',
        x: 71.5,
        y: 53,
        align: 'left',
        label: '上锁黄铜鸟笼',
        subtitle: '三格字母数字密码锁',
        action: 'puzzle_birdcage',
        inspectText: '高脚铜座上的古董鸟笼被铁链反锁，挂锁上有三位转轮（字母-字母-数字）。似乎对应地下档案室《温室药草编目》的特殊代号。'
      }
    ]
  },
  archive: {
    id: 'archive',
    owner: 'B',
    name: '地下钟楼档案室',
    enName: 'CLOCKTOWER ARCHIVE',
    actRequired: 1,
    type: 'svg',
    ambientTag: '钟楼地下一层 · 密档与鉴识台',
    description: '高耸的红木账簿架封存着顾家二十年秘辛，中央制图桌上铺着《星钟双摆蓝图》，右侧则是连接主楼的气动暗管与化学检验架。',
    hotspots: [
      {
        id: 'arch_ledgers',
        x: 15,
        y: 48,
        label: '封蜡密账书架',
        subtitle: '家族财务与温室栽培录',
        action: 'inspect',
        clueId: 'clue_gu_ledger',
        clueTitle: '家族密账与温室药草编目',
        inspectText: '账本记录了三条关键信息：① 长子顾怀安近半年私挪公款三万大洋，10月28日已被顾明远查出；② 花房剧毒乌头草登记代号为【A-C-7】（Aconitum Conservatory #7）；③ 一本贴着黑封条的旧卷标着年份【1918 · 星钟厂火案】。'
      },
      {
        id: 'arch_blueprint',
        x: 49,
        y: 56,
        label: '制图桌星钟蓝图',
        subtitle: '开启紫光灯可显隐形墨迹',
        action: 'inspect_uv',
        clueId: 'clue_uv_blueprint',
        clueTitle: '紫光显影《双摆星钟构造蓝图》',
        inspectText: '在紫光鉴识灯照射下，泛黄蓝图浮现青绿色隐形批注：「主摆每拨慢一格，书房表盘延后30分。紧急检修同步法：书房校准至真实时刻【21:45】，星象盘依序拨为【月 → 星 → 日】，同时机房配重阀亦调至【月 → 星 → 日】即可弹开星钟暗格！」'
      },
      {
        id: 'arch_tube',
        x: 82,
        y: 34,
        align: 'left',
        label: '气动传送暗管',
        subtitle: '与主楼林默互传物证',
        action: 'open_tube',
        inspectText: '黄铜气动暗管直通主楼书房走廊，可与林默实时互传样本管与鉴定报告。'
      },
      {
        id: 'arch_lab',
        x: 83,
        y: 67,
        align: 'left',
        label: '毒理化学检验台',
        subtitle: '三联滴定显色试剂架',
        action: 'puzzle_lab',
        inspectText: '配备硝酸银（检氯/氰）、碘化铋钾（检生物碱/乌头碱）、三氯化铁（检酚类安眠药）三种经典试剂，可对林默送来的现场样本管进行鉴定。'
      }
    ]
  },
  mechanism: {
    id: 'mechanism',
    owner: 'B',
    name: '钟楼齿轮机房',
    enName: 'GEAR & CHIME CHAMBER',
    actRequired: 1,
    type: 'svg',
    ambientTag: '钟楼三层 · 主摆与报时铜钟',
    description: '巨型黄铜齿轮咬合轰鸣，三根配重拉杆直接联动书房落地星钟；正中悬着三口报时共鸣钟，右墙隐蔽处藏着一道布满灰尘的铁格栅风道。',
    hotspots: [
      {
        id: 'gear_levers',
        x: 20,
        y: 56,
        label: '主摆三联配重阀',
        subtitle: '与书房落地星钟实时联动',
        action: 'puzzle_clock',
        inspectText: '三组沉重的黄铜配重阀控制书房星钟的主摆锁舌，每根拉杆可切换至【日 / 月 / 星】三档。必须与林默在书房的设置实时匹配！'
      },
      {
        id: 'gear_chimes',
        x: 52,
        y: 38,
        label: '三钟共鸣声纹仪',
        subtitle: '试敲乐谱并同步至书房',
        action: 'puzzle_chime',
        clueId: 'clue_chime_sheet',
        clueTitle: '《星钟三音共鸣乐谱》',
        inspectText: '铜钟木匣内贴着顾明远手写音谱：「启柜之律，先清越、次悠扬、终沉厚——【G（高音铜钟）→ E（中音银钟）→ C（低音金钟）】」。点击敲响时，声音会透过钟楼传到书房！'
      },
      {
        id: 'gear_vent',
        x: 84,
        y: 62,
        align: 'left',
        label: '隐蔽维修风道格栅',
        subtitle: '宽仅 42cm · 通往书房钟后',
        action: 'inspect',
        clueId: 'clue_vent_blueprint',
        clueTitle: '直通书房的钟楼维修风道',
        inspectText: '拨开生锈的铁栅栏，里面是一条仅 42 厘米宽的垂直检修通道，内壁灰尘有明显新鲜擦痕，底部卡着几丝黑色绒毛与暗泥！图纸标注此道直抵二楼书房落地星钟背后——反锁的书房根本不是真正密室！'
      }
    ]
  }
};

export const CLUES = {
  clue_case_brief: {
    id: 'clue_case_brief',
    title: '案件简报：暴雨反锁书房',
    category: '档案',
    owner: 'SHARED',
    short: '21:45 顾明远陈尸反锁书房，门窗无撬痕，落地钟停在 21:15。',
    detail: '1928年10月29日晚 21:45，老管家听见书房闷响后破门，发现顾明远伏案身亡。门从内侧反锁，落地钟停在 21:15，桌上茶杯倾覆。暴雨冲毁山桥，庄园内仅有四位留宿者。'
  },
  clue_stopped_clock: {
    id: 'clue_stopped_clock',
    title: '停摆的落地星钟（21:15）',
    category: '现场',
    owner: 'A',
    short: '书房星钟停在 21:15，需与机房主摆同步校准。',
    detail: '钟面指针停在 21:15，下方有三枚星象转盘（日/月/星）。背板暗刻提示它受楼上齿轮机房的主摆直接机械驱动。'
  },
  clue_warm_tea: {
    id: 'clue_warm_tea',
    title: '尚存余温的青瓷残茶',
    category: '现场',
    owner: 'A',
    short: '茶杯带苦草药味且余温尚存，样本管可送暗管化验。',
    detail: '顾明远习惯在每晚 20:50 饮用沈医师调配的安神草茶。现场茶杯余温表明 21:10 前后书房内仍有动静。'
  },
  clue_pocket_watch: {
    id: 'clue_pocket_watch',
    title: '停在 21:45 的金壳怀表',
    category: '物证',
    owner: 'A',
    short: '比落地钟晚整整 30 分钟！旋钮沾有微黄油膏。',
    detail: '顾明远倒下压碎怀表玻璃的瞬间停在 21:45。更诡异的是，调时旋钮凹槽里附着微黄色植物油膏，并非机油。'
  },
  clue_uv_blueprint: {
    id: 'clue_uv_blueprint',
    title: '紫光显影《双摆星钟蓝图》',
    category: '密档',
    owner: 'B',
    short: '机房主摆拨慢一格可制造 30 分钟假停摆；同步码【21:45 / 月-星-日】。',
    detail: '紫外灯下显出总工程师批注：拨慢主摆可将书房表盘伪造早停 30 分钟。打开暗格需双人同步：书房调 21:45 + 月-星-日，机房拉杆亦调 月-星-日。'
  },
  clue_gu_ledger: {
    id: 'clue_gu_ledger',
    title: '家族密账与药草编目',
    category: '密档',
    owner: 'B',
    short: '顾怀安亏空公款；花房乌头草代号【A-C-7】；旧案年份【1918】。',
    detail: '密账揭露顾怀安私挪三万大洋已被老父察觉。另附温室清单：紫色乌头草标号【A-C-7】；黑封条卷宗标明【1918年星钟厂火案】。'
  },
  clue_chime_sheet: {
    id: 'clue_chime_sheet',
    title: '《星钟三音共鸣乐谱》',
    category: '机关',
    owner: 'B',
    short: '壁画保险柜声纹音序为【G → E → C】。',
    detail: '「启柜之律，先清越（G）、次悠扬（E）、终沉厚（C）」。与 1918 年份密码组合，可开启书房油画后的黄铜保险柜。'
  },
  clue_burned_will: {
    id: 'clue_burned_will',
    title: '壁炉焦黑遗嘱残片',
    category: '现场',
    owner: 'A',
    short: '顾明远拟收回顾怀安继承权，并提及专利原主。',
    detail: '焦纸显示顾明远打算重立遗嘱，剥夺顾怀安接班资格。焚毁痕迹新鲜，但火焰在 21:12 前后即被踩灭，说明焚纸者匆忙离开时顾老先生尚未遇害。'
  },
  clue_clock_key_residue: {
    id: 'clue_clock_key_residue',
    title: '发条旋钮与门闩乌头油膏',
    category: '物证',
    owner: 'A',
    short: '星钟发条与反锁铜闩均涂有与怀表相同的淡黄油膏！',
    detail: '同步打开落地钟暗格后发现，每日 21:40 顾明远必亲手上弦的发条旋钮与铜门闩上，均被蓄意涂抹了高浓度油性毒素，借皮肤微创与手指触口迅速致命。'
  },
  clue_vent_blueprint: {
    id: 'clue_vent_blueprint',
    title: '直通书房的钟楼维修风道',
    category: '机关',
    owner: 'B',
    short: '宽仅 42cm 的检修通道连通机房与书房钟后，有新鲜擦痕。',
    detail: '身材魁梧的男性根本无法挤入这条 42cm 窄道。通道铁栅被近期拆装过，内壁沾着新鲜泥渍，彻底破解了书房内侧反锁的「密室」假象。'
  },
  clue_bootprint_38: {
    id: 'clue_bootprint_38',
    title: '38码左跟缺口短靴泥印',
    category: '现场',
    owner: 'A',
    short: '纤瘦短靴印从花房乌头草台直通地下钟楼偏门。',
    detail: '鞋码约 38 码，左脚后跟外缘缺口极易辨认。案发夜庄园中，只有许知微常穿一双修表作业用的黑色平底系带短靴（左跟曾被齿轮崩缺）。'
  },
  clue_silver_cap: {
    id: 'clue_silver_cap',
    title: '染锈的银质「夜安散」瓶盖',
    category: '物证',
    owner: 'A',
    short: '鸟笼暗锁内藏着沈医师的药瓶盖，沾有老管家钥匙铜锈。',
    detail: '老管家陆伯舟误以为沈青黛的安眠药毒死了老爷，在 21:20 偷偷潜入花房藏起药瓶盖替她顶罪，却无意间留下了替真凶掩护的误导。'
  },
  clue_conservatory_mud: {
    id: 'clue_conservatory_mud',
    title: '刚被剪采的剧毒乌头草',
    category: '现场',
    owner: 'A',
    short: '花房内刚刚用油脂提炼过高纯度乌头碱。',
    detail: '园艺剪与石钵留有新鲜紫色乌头草根茎碎屑和蜂蜡油膏——这正是涂抹在书房发条旋钮与怀表上的致命接触毒源。'
  },
  clue_tox_report: {
    id: 'clue_tox_report',
    title: '毒理显色鉴定报告',
    category: '鉴识',
    owner: 'B',
    short: '茶水仅含无害安眠「夜安散」；旋钮样本检出剧毒乌头碱！',
    detail: '三氯化铁反应证实茶水中仅有常规剂量安眠草药；而发条擦拭样本在碘化铋钾试剂下产生剧烈橙红沉淀——致死元凶是延迟接触吸收的剧毒乌头碱！'
  },
  clue_true_will: {
    id: 'clue_true_will',
    title: '顾明远亲笔《真遗嘱副本》',
    category: '密档',
    owner: 'A',
    short: '老先生原打算将全部星钟专利与庄园归还许知微……',
    detail: '保险柜中保存着未及宣读的正式遗嘱：「十年愧疚难安，双摆星钟原属挚友许崇山心血。兹将星钟公馆与全部专利权尽数归还养女许知微，愿逝者安息，生者莫坠仇海。」'
  },
  clue_patent_1918: {
    id: 'clue_patent_1918',
    title: '《1918星钟厂火案密档》',
    category: '密档',
    owner: 'B',
    short: '顾明远曾窃取许崇山专利，火案后收养其孤女许知微。',
    detail: '泛黄档案揭开十年前的尘封真相：1918年10月29日，星钟厂突发大火，总工程师许崇山葬身火海，顾明远借机独享「双摆星钟」专利并收养了许崇山年仅十二岁的女儿许知微。今夜正是十周年忌日！'
  }
};

export const ITEMS = {
  tea_sample: {
    id: 'tea_sample',
    name: '残茶与旋钮样本管',
    desc: '封存着书房残茶液与发条旋钮油膏擦拭棉签，需送至地下档案室做化学显色鉴定。',
    badge: '待化验'
  },
  tox_report_capsule: {
    id: 'tox_report_capsule',
    name: '签封毒理鉴定报告',
    desc: '苏晚出具的正式毒理报告：证实茶水仅含安眠药，真正致命毒物为乌头碱油膏。',
    badge: '铁证'
  }
};

export const SUSPECTS = [
  {
    id: 'gu',
    name: '顾怀安',
    title: '长子 · 实业商行董事',
    age: '34岁',
    alibiSummary: '自称 20:50 后一直在三楼卧室核对商行报表，直至听到破门声。',
    motiveNote: '私吞商行三万大洋被父察觉，面临被剥夺继承权的危机。',
    lieId: 'lie_gu',
    topics: [
      {
        id: 'gu_t1',
        question: '今晚 21:00 左右你在哪里？是否进过书房？',
        answer: '晚饭后父亲脸色很差，我回三楼卧室算账就没再下楼。我根本不知道他改了遗嘱，更没碰过他的茶杯！'
      },
      {
        id: 'gu_t2',
        question: '听说你和老先生昨天因为商行账目激烈争吵？',
        answer: '那是生意上的周转！父亲向来严厉，骂我几句而已，怎么可能因此剥夺我的继承权？你们别听管家胡说。'
      }
    ],
    statements: [
      {
        id: 'gu_s1',
        time: '20:45',
        text: '晚宴散场后我便回到三楼卧室，门一直关着。'
      },
      {
        id: 'gu_s2',
        time: '21:05',
        text: '我整晚都没再踏入二楼书房半步，也没见过什么新遗嘱草稿！',
        isLie: true,
        brokenTruth: '【谎言瓦解】顾怀安脸色惨白地承认：21:05 他确实溜进书房，趁父亲昏昏欲睡时把新遗嘱草稿丢进壁炉焚烧并碰翻茶杯——但他 21:12 仓皇逃出时，父亲还在椅子上咳嗽喘息，绝非他所杀！'
      }
    ]
  },
  {
    id: 'shen',
    name: '沈青黛',
    title: '私人医师 · 留德药理博士',
    age: '31岁',
    alibiSummary: '20:50 替老先生送去安神草药茶后回客房整理病历，21:30 在走廊遇见老管家。',
    motiveNote: '通晓各类毒草药理，且茶杯中检出了她配制的安眠成分。',
    lieId: null,
    topics: [
      {
        id: 'shen_t1',
        question: '顾老先生书桌上的草药茶是你配的吗？里面放了什么？',
        answer: '是我按他要求调配的「夜安散」，只含极温和的酸枣仁与微粉，助他缓解十周年忌日的失眠。绝不可能致死——除非有人用了别的东西。'
      },
      {
        id: 'shen_t2',
        question: '花房里种植的紫色乌头草你可熟悉？',
        answer: '乌头碱是剧烈神经毒，高纯度油脂甚至能经微创皮肤渗透，中毒后 5 至 10 分钟心脏骤停。但我从未剪过花房的乌头草，今晚 21:00 后我一直在配药房记录处方。'
      }
    ],
    statements: [
      {
        id: 'shen_s1',
        time: '20:50',
        text: '我将温热的安神茶送到书房，老先生当面饮下半杯后说想早点休息。'
      },
      {
        id: 'shen_s2',
        time: '21:30',
        text: '我在西侧回廊撞见神色慌张的陆管家，同时清晰听到钟楼传来半点报时声。'
      }
    ]
  },
  {
    id: 'lu',
    name: '陆伯舟',
    title: '老管家 · 星钟公馆大总管',
    age: '58岁',
    alibiSummary: '自称 20:30 便锁死玻璃花房并巡视大厅，21:45 听见书房闷响后破门。',
    motiveNote: '掌管庄园所有房间钥匙，且神色仓皇、似乎在隐瞒某人的行踪。',
    lieId: 'lie_lu',
    topics: [
      {
        id: 'lu_t1',
        question: '21:45 破门时书房门确实从里面反锁了吗？',
        answer: '千真万确！黄铜插销死死扣在门框内侧，是我和佣人合力撞断门闩才冲进去的。屋里窗户也紧闭，真像闹了鬼一样……'
      },
      {
        id: 'lu_t2',
        question: '你确定 20:30 以后再也没人进过玻璃花房吗？',
        answer: '老朽 20:30 亲手锁上花房铁门，钥匙一直挂在我腰间，之后一步都没踏足过花房！'
      }
    ],
    statements: [
      {
        id: 'lu_s1',
        time: '21:30',
        text: '我清楚听到书房与钟楼方向响起 21:30 的半点报时，但撞门进去却见落地钟停在 21:15，太蹊跷了！'
      },
      {
        id: 'lu_s2',
        time: '21:20',
        text: '我 20:30 锁完花房后再也没去过，也不曾藏匿任何药瓶或物证！',
        isLie: true,
        brokenTruth: '【谎言瓦解】老管家叹息认错：21:20 他发现花房门虚掩、地上摔碎茶杯与沈医师的「夜安散」瓶盖，因曾受沈医师救命之恩，误以为她卷入命案，才仓促将瓶盖锁进鸟笼替她遮掩——但他去花房时，乌头草台已经有人先动过了！'
      }
    ]
  },
  {
    id: 'xu',
    name: '许知微',
    title: '养女 · 星钟阁修表学徒',
    age: '22岁',
    alibiSummary: '自称 21:00 后一直待在画室临摹星象图，直至 21:45 众人喧哗才出来。',
    motiveNote: '自幼跟随顾明远习修星钟，对全庄园最隐秘的钟楼齿轮构造了如指掌。',
    lieId: 'lie_xu',
    topics: [
      {
        id: 'xu_t1',
        question: '今晚是 10 月 29 日，顾老先生似乎格外忧郁，你知道原因吗？',
        answer: '（指尖微微一顿）义父每年深秋都睡不好……我只是他的学徒，平日帮他擦拭表壳画画图纸，长辈们的旧事我从来不过问。'
      },
      {
        id: 'xu_t2',
        question: '你平日检修钟楼齿轮机房吗？听说楼上有一条通往书房的风道？',
        answer: '机房齿轮又重又脏，义父从不让我独自上去。至于书房——门都从里面反锁了，哪有什么暗道能走人呢？'
      }
    ],
    statements: [
      {
        id: 'xu_s1',
        time: '21:00',
        text: '我一直在东厢画室整理星图，雨太大了，根本没离开过主楼。'
      },
      {
        id: 'xu_s2',
        time: '21:30',
        text: '我从没进过钟楼齿轮机房，更不可能钻过什么风道，我穿的短靴干干净净！',
        isLie: true,
        brokenTruth: '【终极谎言击碎！】面对 38 码缺口鞋印、42cm 维修风道擦痕与 1918 年星钟厂火案密档，许知微沉默良久，眼眶泛红：「十年了……每个 10 月 29 日的雨夜，钟楼响起都是父亲葬身火海的回声。可你们说——保险柜里那份真遗嘱，是真的吗？」'
      }
    ]
  }
];

export const DEDUCTION_PAIRS = [
  {
    id: 'ded_time_trick',
    title: '伪造死亡时间诡计',
    pair: ['clue_stopped_clock', 'clue_uv_blueprint'],
    summary: '凶手在机房拨慢主摆 30 分钟制造 21:15 假停摆，实际案发时间为 21:45。'
  },
  {
    id: 'ded_locked_room',
    title: '反锁书房的密道出入',
    pair: ['clue_bootprint_38', 'clue_vent_blueprint'],
    summary: '身材纤瘦的凶手穿着 38 码缺口短靴，经钟楼 42cm 维修风道潜入反锁书房。'
  },
  {
    id: 'ded_contact_poison',
    title: '双层迷雾与接触式乌头碱',
    pair: ['clue_tox_report', 'clue_clock_key_residue'],
    summary: '沈医师的安眠茶仅作掩护，致死毒物是涂在星钟发条与铜闩上的乌头碱油膏。'
  },
  {
    id: 'ded_motive_1918',
    title: '1918星钟火案与十年复仇',
    pair: ['clue_patent_1918', 'clue_true_will'],
    summary: '十年前专利窃案与火灾令许知微背负血仇，却不知顾明远今夜正欲立嘱归还一切。'
  }
];

export const HINTS = {
  clockSync: [
    '提示 1/3：书房的落地星钟和地下机房的主摆配重阀是实时联动的——林默先检查书桌上的【怀表】，苏晚请打开【紫光鉴识灯】照亮制图桌上的星钟蓝图！',
    '提示 2/3：怀表显示真实死亡时刻为 21:45（落地钟被拨慢了 30 分钟）。紫光蓝图指明了三枚星象槽与三根配重拉杆的正确顺序。',
    '提示 3/3：林默在书房把星钟拨至【21:45】，三个星象转盘设为【月 · 星 · 日】；苏晚在齿轮机房将三根配重阀拉杆也拨至【月 · 星 · 日】，双方同时对齐即可开启暗格！'
  ],
  reagentLab: [
    '提示 1/3：林默需先点击书房【倾覆青瓷茶杯】获取样本管，然后打开顶部的【气动传送暗管】将其发给苏晚。',
    '提示 2/3：苏晚收到样本管后，在【毒理化学检验台】依次滴加三种试剂，仔细观察「碘化铋钾」与「三氯化铁」的显色结果。',
    '提示 3/3：测试【碘化铋钾】（检验出强生物碱/乌头碱）与【三氯化铁】（检出微量安眠酚类）后，选择结论「双层下毒：茶中仅含安眠药，旋钮油膏才是致命乌头碱」即可结案！'
  ],
  birdcageLock: [
    '提示 1/3：花房黄铜鸟笼的三位密码锁藏在地下档案室的【封蜡密账书架】中。',
    '提示 2/3：让苏晚查看《温室药草编目》中紫色乌头草（Aconitum）的栽培登记代号，通过铜管对讲机报给林默。',
    '提示 3/3：将鸟笼锁的三位转轮调至【A - C - 7】即可打开暗锁。'
  ],
  wallSafe: [
    '提示 1/3：书房油画后的黄铜保险柜需要两部分密钥——4 位历史年份（来自档案室封蜡书架）+ 3 音共鸣顺序（来自齿轮机房铜钟乐谱）。',
    '提示 2/3：苏晚可以在【钟楼齿轮机房】点击三钟共鸣仪敲响铜钟，林默在书房也能听到钟声并核对音序。',
    '提示 3/3：四位数字拨为【1 - 9 - 1 - 8】（1918星钟厂火案），三音共鸣顺序依次点选【G → E → C】即可开启保险柜！'
  ],
  interrogation: [
    '提示 1/3：在「嫌疑人讯问」中，先向每位嫌疑人发问获取证词，再把带红标的疑似谎言与对应铁证配对「出示指证」。',
    '提示 2/3：共有 3 个谎言可击破：顾怀安谎称没进过书房；陆管家谎称没去过花房；许知微谎称没进过机房和风道。',
    '提示 3/3：指证配方——顾怀安(21:05证词) +【壁炉焦黑遗嘱残片】；陆伯舟(21:20证词) +【银质夜安散瓶盖】；许知微(21:30证词) +【38码缺口短靴泥印 / 钟楼维修风道 / 1918火案密档】。'
  ]
};

export const VERDICT_OPTIONS = {
  culprit: [
    { value: 'gu', label: '顾怀安（长子）' },
    { value: 'shen', label: '沈青黛（私人医师）' },
    { value: 'lu', label: '陆伯舟（老管家）' },
    { value: 'xu', label: '许知微（养女兼修表学徒）' }
  ],
  deathTime: [
    { value: '2115', label: '21:15（与落地星钟停摆一致）' },
    { value: '2130', label: '21:30（钟楼半点报时之际）' },
    { value: '2145', label: '21:45（金壳怀表停摆时刻，主摆被拨慢30分）' },
    { value: '2050', label: '20:50（饮下安神茶后立即毒发）' }
  ],
  trick: [
    { value: 'fishing_line', label: '用丝线从门缝拉动黄铜插销反锁' },
    { value: 'vent_and_pendulum', label: '经 42cm 钟楼维修风道潜入书房，并拨慢机房主摆伪造停摆时刻' },
    { value: 'window_climb', label: '冒雨攀爬外墙从书房窗户出入' },
    { value: 'butler_accomplice', label: '老管家合谋用备用钥匙从外反锁' }
  ],
  method: [
    { value: 'tea_cyanide', label: '在青瓷茶杯中直接投入剧毒氰化物' },
    { value: 'sleeping_overdose', label: '过量使用沈医师配制的「夜安散」致死' },
    { value: 'aconite_contact', label: '借安眠茶掩护，在星钟发条旋钮与铜闩涂抹花房提炼的高纯度乌头碱油膏' },
    { value: 'smoke_asphyxia', label: '借壁炉焚毁遗嘱释放毒烟令其窒息' }
  ],
  motive: [
    { value: 'embezzle_cover', label: '掩盖商行三万大洋亏空与争夺遗产' },
    { value: 'patent_fire_revenge', label: '为 1918 年星钟厂火案与专利窃案中罹难的生父许崇山复仇' },
    { value: 'medical_blackmail', label: '因医疗过失遭到顾明远长期勒索' },
    { value: 'servant_grudge', label: '多年受辱心生怨恨蓄意谋财' }
  ]
};

export const ENDINGS = {
  ending_true: {
    id: 'ending_true',
    title: '真结局 · 星钟止息，沉冤昭雪',
    subtitle: 'THE CLOCKTOWER FALLS SILENT',
    epilogue: [
      '凌晨四点，暴雨渐歇。当林默将油画后保险柜中的《真遗嘱副本》轻轻放在案头，许知微那双始终沉静无波的手终于剧烈颤抖起来。',
      '十年前 10 月 29 日的星钟厂火海吞噬了她的生父许崇山，也烧毁了她对顾氏最后的信任。她潜伏十年习得整座钟楼最精密的双摆机械，在忌日之夜钻过 42 厘米的狭窄维修风道，调慢主摆制造 21:15 的时间错位，借沈医师的安神茶为迷雾，在义父每晚必亲手上弦的发条旋钮上涂抹乌头碱……',
      '却唯独没料到，顾明远就在同一晚写下忏悔遗嘱，决定把全部星钟专利与公馆归还给她，只盼她「莫坠仇海」。',
      '天明时分，山桥抢通。星钟公馆那座轰鸣了十年的巨型双摆缓缓停息。林默与苏晚站在晨雾散尽的庭院里，合上了这本写满遗憾却无愧真相的卷宗。'
    ]
  },
  ending_partial: {
    id: 'ending_partial',
    title: '结局 · 迷雾半散，尚留疑云',
    subtitle: 'SHADOWS IN THE GEARS',
    epilogue: [
      '两位探员敏锐地锁定了关键嫌疑人，但在死亡时间、密室机关或作案细节的还原上仍存在漏洞。',
      '面对不够严密的证据链，真凶在警署审讯中保持沉默，许多关键机械痕迹随着暴雨冲刷险些湮灭。建议回溯至共享推理墙，补齐缺失的紫光蓝图、毒理报告或 1918 密档后再行终审！'
    ]
  },
  ending_mist: {
    id: 'ending_mist',
    title: '结局 · 钟声误鸣，真凶遁影',
    subtitle: 'A BROKEN PENDULUM',
    epilogue: [
      '指认书呈上后，真正的幕后操盘手悄然销毁了风道中的最后一点泥迹。错误的推断让无辜者蒙冤，而星钟公馆 1918 年的旧案秘密也再度沉入深秋的雨雾之中……',
      '不要气馁！点击「回溯至推理结案」重新核对双人视角收集的线索与矛盾证词，真相一定就藏在细节里。'
    ]
  }
};

export const QUICK_SIGNALS = [
  '📍 快看共享推理墙，我标注了关键线索！',
  '📮 已通过气动暗管发去物证，请查收！',
  '🔍 帮我查一下你那边的蓝图 / 账本数字！',
  '⚡ 准备好了，我们同步调星钟机关！',
  '💥 我发现嫌疑人证词矛盾了，快来看！'
];
