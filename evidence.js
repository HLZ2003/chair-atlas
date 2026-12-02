// 简短中文释义。试坐清单是本站把机构建议转成的操作步骤。
(() => {
  const adjust = 'https://www.ccohs.ca/oshanswers/ergonomics/office/chair_adjusting.html';
  const choosing = 'https://www.ccohs.ca/oshanswers/ergonomics/office/chair.html';
  const osha = 'https://www.osha.gov/etools/computer-workstations/components/chairs';

  window.EVIDENCE = [
    {
      id: 'seat-height',
      topic: '有效座高',
      kind: '职业人体工学指引',
      title: '坐下后，脚能不能踩稳？',
      claim:
        '先把座面调到站立时略低于膝盖的位置，再穿常用鞋坐实。双脚应能踩稳，大腿下方没有明显压迫。可把已坐得舒服的座高作为查规格的起点。',
      source: '加拿大职业健康与安全中心（CCOHS） · How to Adjust Office Chairs',
      url: adjust,
      location: 'How do I adjust a chair for my height? 前两步及配图。',
      scope: '成人办公椅，在日常鞋履与地面条件下调节。',
      limit: '官网标称座高的测量状态可能与坐下受力后不同。身体总身高也无法给出个人唯一座高。',
    },
    {
      id: 'seat-depth',
      topic: '座深',
      kind: '职业人体工学指引',
      title: '靠住椅背，再看座沿在哪里',
      claim:
        '臀部坐到日常位置，背部获得支撑，大腿大部分能落在座面上。CCOHS 建议座沿至小腿后侧先试约一拳（约 5 cm），然后换姿势看座沿是否压腿。',
      source: 'CCOHS · How to Adjust Office Chairs',
      url: adjust,
      location: 'How do I adjust a chair for my height? 坐姿图下的间隙检查。另见 OSHA 的 Seat 段。',
      scope: '靠住椅背的办公坐姿。',
      limit:
        '一拳是调试参照。腿长、靠背形状和座面受力会改变余量；核对实际靠背支撑处到座前沿的可用距离。整椅前后尺寸和座垫部件长度都不能直接代入。',
      related: [{ label: 'OSHA · Seat', url: osha }],
    },
    {
      id: 'desk-fit',
      topic: '桌下净空',
      kind: '职业人体工学指引',
      title: '桌底和键盘高度要分别量',
      claim:
        '坐好以后先验大腿能否自由进出桌下，再把手放到键盘上。如果为放松肩膀而升高座椅，双脚够不到地面时可试稳固的脚踏。',
      source: 'CCOHS · How to Adjust Office Chairs',
      url: adjust,
      location:
        'What adjustments should I make if the workstation (desk) is at a fixed height? 整节。',
      scope: '桌面高度固定的键鼠工作位。',
      limit:
        '本站将地面至抽屉、横梁或桌底最低障碍处记为净高。它用于查碰撞；打字舒适度还取决于键盘的位置。',
    },
    {
      id: 'arm-fit',
      topic: '扶手',
      kind: '职业人体工学指引',
      title: '能靠近键盘，也能放松肩膀',
      claim:
        '让上臂自然垂在身体两侧，扶手轻托前臂，再把椅子推到常用位置。扶手过高会抬肩，太长可能卡住桌沿。',
      source: '美国职业安全与健康管理局（OSHA） · Computer Workstations: Chairs',
      url: osha,
      location: 'Armrest → Potential Hazards / Possible Solutions，图 6、7。',
      scope: '使用键盘、鼠标并希望靠桌的使用者。',
      limit:
        '扶手相对座面的调节量与扶手离地高度口径不同。若只公布整椅最低档的离地高度，升至工作座高以后应重测。',
    },
    {
      id: 'back-fit',
      topic: '腰靠与后仰',
      kind: '职业人体工学指引',
      title: '找到腰部支点，再调后仰阻力',
      claim:
        '把靠背支撑调到自己腰部内凹处。缓慢靠后、再回到正坐，体会靠背是否跟得上身体。按需要试可调阻力或锁定位置。',
      source: 'OSHA · Computer Workstations: Chairs',
      url: osha,
      location: 'Backrest → Possible Solutions，涉及腰托位置、后倾及锁定或阻力调节。',
      scope: '需在电脑桌前切换姿势的成人。',
      limit:
        '后仰角度、锁定档数和阻力是三项不同参数。最大角度不能推算回正时的推力，零件数量也不能预测贴合度。',
    },
    {
      id: 'material',
      topic: '座面与前倾',
      kind: '职业人体工学指引',
      title: '用常穿的衣服试座面摩擦力',
      claim:
        '写字或向前够鼠标时，留意身体会不会向下滑、脚是否要额外蹬地。比较前缘压感、透气和热感。',
      source: 'CCOHS · Ergonomic Chair',
      url: choosing,
      location:
        'What are the features of a good chair? 下的 Seat angle、Seat surface、Seat width。',
      scope: '办公座面，尤其适合比较前倾工作与不同包面。',
      limit:
        '网面、织物、泡棉是材料信息。触感还与张力、垫层、衣物和室温有关，短时间试坐只能记录当时感受。',
    },
    {
      id: 'shared',
      topic: '多人共用',
      kind: '职业人体工学指引',
      title: '让两位使用者分别调一次',
      claim:
        '先核对两人各自需要的座高、座深。实际试坐时交换座位，分别恢复双脚有支撑、背部贴靠且膝后有余量的位置。',
      source: 'CCOHS · Ergonomic Chair',
      url: choosing,
      location: 'Seat height range、Seat depth；试用部分建议让真正的使用者在实际工作中比较。',
      scope: '共用同一款椅子的成人，特别是腿长差异较大时。',
      limit:
        '区间包含两个数只说明名义尺寸覆盖。按钮的位置、阻力和可用档位仍可能让其中一人难以调整。',
    },
    {
      id: 'study-training',
      topic: '调节与工作日不适',
      kind: '同行评议研究',
      title: '换椅并教会调节，一项办公室研究观察到改善',
      claim:
        'Amick 等比较了新可调椅加培训、仅培训和对照三组。随访至 12 个月，椅加培训组一个工作日内自报不适的增长幅度较对照组减小。',
      source: 'Amick BC III 等，Spine，2003 · DOI 10.1097/01.BRS.0000099740.87791.F7',
      url: 'https://pubmed.ncbi.nlm.nih.gov/14673374/',
      location:
        'Effect of Office Ergonomics Intervention on Reducing Musculoskeletal Symptoms，第 2706 页方法与资助声明，第 2709 页表 3 的模型 2。',
      scope: '美国一处税务机构，以电脑为主的工作者。基线分析 192 人，12 个月时 168 人完成问卷。',
      limit:
        '按工作地点分组，非随机；研究接受 Steelcase 资助，也没有仅换椅的组。不能把观察到的差异拆给某一个零件。',
      related: [
        {
          label: '研究全文 · 表 3',
          url: 'https://static.aminer.org/pdf/PDF/000/240/801/office_ergonomic_interventions.pdf#page=4',
        },
      ],
    },
    {
      id: 'study-workers',
      topic: '研究对象',
      kind: '同行评议研究',
      title: '早期综述中，办公室只占一项研究',
      claim:
        'van Niekerk 等纳入 5 项研究，均观察到干预后自报疼痛或不适下降。3 项来自服装厂，1 项来自办公室，1 项来自大学生。',
      source:
        'van Niekerk S-M、Louw QA、Hillier S，BMC Musculoskeletal Disorders，2012 · DOI 10.1186/1471-2474-13-145',
      url: 'https://link.springer.com/article/10.1186/1471-2474-13-145',
      location:
        'The effectiveness of a chair intervention in the workplace to reduce musculoskeletal symptoms. A systematic review；表 1，Study outcomes、Data analysis 及 Discussion。',
      scope: '需长时间坐着工作的不同人群，多项干预同时包含调节培训。',
      limit:
        '人群、椅型和结局不同，作者未合并效应量。两个服装工群组来自同一项目；其中的办公室研究也是本站引述的 Amick 研究。',
    },
    {
      id: 'study-office',
      topic: '研究结论的边界',
      kind: '同行评议研究',
      title: '办公室腰痛研究中，换椅的效果并不一致',
      claim:
        'Channak 等检索至 2020 年 5 月，纳入 14 项办公室研究。对腰痛、不适及躯干肌肉活动的影响，综合证据质量为低至很低，研究结果方向不一致。',
      source:
        'Channak S、Klinsophon T、Janwantanakul P，International Journal of Occupational Safety and Ergonomics，2022 · DOI 10.1080/10803548.2021.1928379',
      url: 'https://doi.org/10.1080/10803548.2021.1928379',
      location:
        'The effects of chair intervention on lower back pain, discomfort and trunk muscle activation in office workers: a systematic review，§3.4、表 3–4、§4 讨论。2021 年在线发表。',
      scope: '2 项随机试验、10 项重复测量研究及 2 项前瞻队列研究。',
      limit:
        '与早期综述相比，纳入人群更集中，关注的身体部位和任务不同。研究不足以给某型号标上治疗腰痛的功效。出版商全文可能需要订阅。',
    },
    {
      id: 'size-method',
      topic: '座椅尺寸测法',
      kind: '中国国家标准',
      title: '商品页上的“座深”，是从哪里量起的？',
      claim:
        '标准区分两种深度。座位深度从靠背基准线量到座前端，沿测量装置臀部垫的方向取值；座面深度取座面中央规定区域的最小前后跨度。测高度时还区分座位前端与靠背线前方 85 mm 两个位置，均在装置加载后量至地面。',
      source:
        '国家市场监督管理总局、国家标准化管理委员会 · GB/T 38733—2020《办公家具 办公椅 尺寸测量方法》',
      url: 'https://www.bzchaxun.com/view/6143054011000000.html',
      location:
        '第 1 章；3.22 座位深度、3.23 座位高度、3.24 坐高、3.26 座面深度，见图 20、21、22、24。原文链接为中文条文预览；国家标准平台登记为现行，因采标版权未开放全文。',
      scope: '用于统一办公椅的测量口径。标准规定测法，个人适用的尺寸需要另外判断。',
      limit:
        '商家只写“座深”或“座高”时，先问测量起点、终点和加载状态。带上现用椅的尺寸作参照，再坐实检查膝后余量和双脚支撑。',
      related: [
        {
          label: '国家标准平台 · 题录与状态',
          url: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=851B78100F49BED44EDF0B6FC883D1E0',
        },
      ],
    },
    {
      id: 'standard',
      topic: '检测与结构安全',
      kind: '中国国家标准',
      title: '查看报告对应的型号与检验项目',
      claim:
        'GB 28008—2024 涉及家具可接触边角、零件连接和驱动机构夹点。若商家展示检测报告，应看样品型号、标准号和实际检验项目。',
      source: '国家市场监督管理总局、国家标准化管理委员会 · GB 28008—2024《家具结构安全技术规范》',
      url: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=4E869C8EBF3CD4591D4F4DFD96D54185',
      location: '第 1 章；4.1.1.1–4.1.1.3 基本结构安全；4.1.2.2 驱动机构影响下的剪切和挤压点。',
      scope: '适用于婴幼儿及儿童家具以外的家具，自 2025-07-01 实施。',
      limit:
        '报告结论取决于所测样品和项目。单个部件的报告不能代替整椅报告，结构安全试验也不测个人舒适度。',
    },
    {
      id: 'returns',
      topic: '退换与运费',
      kind: '中国法规',
      title: '下单前确认大件退回要花多少钱',
      claim:
        '适用七日无理由退货的网购商品，收到后七日内可提出退货，商品须完好。无理由退回的运费通常由消费者承担，双方另有约定时按约定。',
      source: '《中华人民共和国消费者权益保护法》',
      url: 'https://www.samr.gov.cn/zfjcj/tzgg/art/2023/art_615af9ed6bcd4974bf853dd2e02bc663.html',
      location: '第二十四条质量不符合要求；第二十五条远程销售无理由退货、例外及运费。',
      scope: '中国大陆消费者网购；定作商品等有法定例外。实体店的无理由退换要单独询问。',
      limit:
        '质量问题和无理由退货的费用规则不同。请留存渠道承诺，核实是否上门、是否收拆装费以及每个部件的保修期。',
    },
    {
      id: 'trial-return',
      topic: '拆包与试坐',
      kind: '中国法规',
      title: '把试坐期和安装条件问清楚',
      claim:
        '网购时，为查验而开包，或为确认品质、功能而合理调试且保持商品原有品质、功能及外观，受到实施条例保护。是否可连续在家试用，应核对卖家承诺。',
      source: '国务院 ·《中华人民共和国消费者权益保护法实施条例》',
      url: 'https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/bgt/art/2024/art_0aea188276a44f0baf940ab95ee00e0a.html',
      location: '第十二条商业承诺、第十九条网购无理由退货与合理调试。',
      scope: '中国大陆消费者远程购买商品。',
      limit:
        '具体拆装是否影响商品完好取决于实物状态。购买前让卖家书面说明试坐期限、安装后退货方式和拆运安排。',
    },
  ];

  window.TRIAL = [
    {
      id: 'height',
      title: '穿常用鞋，踩稳双脚',
      how: '调座高，坐到底，让脚掌同时落地；常用脚踏的话按平日高度摆好。',
      pass: '双脚都有稳定支撑，大腿下方没有被座面顶住。',
      sourceId: 'seat-height',
    },
    {
      id: 'depth',
      title: '靠住椅背，摸座沿与小腿间隙',
      how: '背部贴住靠背，摸摸座前沿离小腿后侧多远，再前后调一次座盘。',
      pass: '膝后有余量，大腿也有支撑，不必向前挪来躲开座沿。',
      sourceId: 'seat-depth',
    },
    {
      id: 'desk',
      title: '用家里的桌下净高试着靠桌',
      how: '把家中横梁或抽屉下缘离地高度带到店。座高调到工作位置，量扶手顶离地高度，并试推入相近的桌子。',
      pass: '大腿可移动，扶手与桌底、桌腿没有碰撞，手能自然够到键盘。',
      sourceId: 'desk-fit',
    },
    {
      id: 'arms',
      title: '打几行字，再去拿鼠标',
      how: '双肘自然靠近身体，调扶手到轻托前臂。把鼠标挪到平时的位置操作一次。',
      pass: '不耸肩，不为够鼠标外展上臂，扶手也不妨碍手臂移动。',
      sourceId: 'arm-fit',
    },
    {
      id: 'lumbar',
      title: '找到自己的腰靠位置',
      how: '从自然正坐开始，按说明上下或前后调腰靠，再像平日一样阅读和打字。',
      pass: '腰部获得支撑，坐稳时没有局部顶压，换姿势后仍能自由活动。',
      sourceId: 'back-fit',
    },
    {
      id: 'tilt',
      title: '解锁后仰，再自己回正',
      how: '先请店员示范。自己试一次放松后仰、调整阻力和回正；有锁定的款式逐一确认需要的档位。',
      pass: '能控制停靠与回正的速度，常用的支撑位置可复现。',
      sourceId: 'back-fit',
    },
    {
      id: 'surface',
      title: '穿日常衣物，做一次前倾任务',
      how: '模拟手写或画图，前移上身，再靠回椅背；比较座沿、侧框和面料触感。',
      pass: '身体没有明显往前滑，腿侧不硌，切换到正坐时容易复位。',
      sourceId: 'material',
    },
    {
      id: 'shared',
      title: '共用时，换人重调一遍',
      how: '如果两个人共用，第二个人从上一位的设置开始调整，并记下各自的座高和档位。',
      pass: '两人都能独立恢复舒适位置，坐着够得到日常使用的调节件。',
      sourceId: 'shared',
    },
    {
      id: 'terms',
      title: '对照货号，留下售后条款',
      how: '核对试坐椅与下单货号、椅码及扶手选件。确认退货期限、安装后能否试用、谁付拆运费，以及网面和气杆的保修范围。',
      pass: '下单页或卖家的书面回复中，能查到对应版本和实际承担费用的一方。',
      sourceId: 'trial-return',
    },
  ];
})();
