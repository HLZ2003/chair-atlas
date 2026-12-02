'use strict';

const cmpGroups = ['尺寸与净空', '姿势与承托', '版本与购买', '原评测评分'];
const cmpMetrics = [
  {
    id: 'seat',
    name: '座高范围',
    group: 0,
    field: 'seatH',
    unit: 'cm',
    trial: '穿常用鞋坐实，把座椅分别调到两端。记录双脚踩稳、大腿没有受压时的实际座高。',
  },
  {
    id: 'depth',
    name: '座面深度',
    group: 0,
    field: 'depth',
    unit: 'cm',
    trial:
      '背部靠住椅背，将手伸到膝窝后侧。可调座盘要分别试最浅与最深，记录有支撑且座沿不压腿的位置。',
  },
  {
    id: 'armH',
    name: '桌下净空',
    group: 0,
    field: 'armMin',
    unit: 'cm',
    trial:
      '调到自己的工作座高，量地面到扶手顶，再与抽屉或横梁底部对照。小幅后仰，看看扶手会不会翘起碰桌。',
  },
  {
    id: 'width',
    name: '整椅宽度',
    group: 0,
    field: 'width',
    unit: 'cm',
    trial: '量家中桌腿之间最窄处。把椅子转向左右，分别核对底座和扶手最宽位置能否通过。',
  },
  {
    id: 'load',
    name: '承重口径',
    group: 0,
    field: 'capacity',
    unit: 'kg',
    trial: '对照铭牌和说明书，分别询问最大承重和测试载荷的含义。',
  },
  {
    id: 'arms',
    name: '扶手调节',
    group: 1,
    field: 'arms',
    trial: '手肘靠近身体，模拟打字和拿鼠标，观察肩膀是否耸起，扶手会不会自己移位。',
  },
  {
    id: 'lumbar',
    name: '腰部支撑',
    group: 1,
    field: 'lumbar',
    trial: '正坐时先找到腰靠接触点，再前倾拿笔和向后阅读，记录身体悬空或被顶的位置。',
  },
  {
    id: 'recline',
    name: '后仰与锁定',
    group: 1,
    field: 'recline',
    trial: '分别试启动、回正和锁定。感觉阻力是否可控，记下能再次找到的舒适位置。',
  },
  {
    id: 'material',
    name: '接触材质',
    group: 1,
    field: 'material',
    trial: '穿平日衣物坐实，比较坐垫边缘、侧框与靠背的接触感。',
  },
  {
    id: 'price',
    name: '大陆标示价',
    group: 2,
    field: 'price',
    unit: '元',
    trial: '核对货号、配置和人民币实付金额，把运费、安装和另购配件计入预算。',
  },
  {
    id: 'version',
    name: '版本与货号',
    group: 2,
    trial: '对照现场铭牌和下单页的货号、尺寸和选件，并记下自己的试坐版本。',
  },
  {
    id: 'service',
    name: '保修与退换',
    group: 2,
    field: 'service',
    trial: '向门店确认安装后可否退回，退运和拆装由谁承担。请店员给出对应版本的书面条款。',
  },
  {
    id: 'notes',
    name: '版本局限',
    group: 2,
    field: 'notes',
    trial: '把尚未核实的项目写入试坐夹，再核对店内实物和说明书。',
  },
  {
    id: 'video',
    name: '原片样椅',
    group: 2,
    trial: '先核对代际、部件和销售货号，再用平时的工作姿势重试原片观察。',
  },
];
cmpMetrics.push(
  {
    id: 'original-total',
    name: '原片综合分',
    group: 3,
    trial: '先查看前倾、正坐、后仰三项，再用平常的姿势复试体感。',
  },
  ...window.SCORE_DATA.dimensions.map((d) => ({
    id: 'original-' + d.key,
    name: d.label + '分',
    group: 3,
    dimension: d,
    trial: '核对画面上的样椅配置，按同一维度检查你在店里试坐的实物。',
  })),
);
let cmpUI = { mode: 'diff', metric: 'seat', slots: {} };
try {
  cmpUI = { ...cmpUI, ...JSON.parse(sessionStorage.getItem('chair.compare.view.v2') || '{}') };
} catch {}
function cmpRemember() {
  try {
    sessionStorage.setItem('chair.compare.view.v2', JSON.stringify(cmpUI));
  } catch {}
}
const cmpIds = ['A', 'B', 'C'];
function cmpSetSlots(items) {
  const slots = {},
    used = new Set();
  for (const c of items) {
    const s = cmpUI.slots?.[c.id];
    if (cmpIds.includes(s) && !used.has(s)) {
      slots[c.id] = s;
      used.add(s);
    }
  }
  for (const c of items)
    if (!slots[c.id]) {
      slots[c.id] = cmpIds.find((s) => !used.has(s));
      used.add(slots[c.id]);
    }
  cmpUI.slots = slots;
  cmpRemember();
}
function cmpShort(c) {
  const ikea = c.brand.includes('IKEA');
  return ikea ? c.name.split(' ')[0] : c.name;
}
function cmpId(c) {
  const code = cmpUI.slots[c.id];
  return (
    '<span class="desk-id" data-slot="' +
    code +
    '" aria-label="型号 ' +
    code +
    '">' +
    code +
    '</span>'
  );
}
function cmpPhoto(c) {
  return typeof plateSrc === 'function'
    ? '<img class="desk-plate" src="' + e(plateSrc(c)) + '" alt="">'
    : dimension(c);
}
function cmpValue(c, m) {
  if (m.group === 3) {
    const card = scoreFor(c);
    if (!card) return null;
    const raw = m.dimension ? card.scores[m.dimension.key] : card.total;
    return Number.isFinite(raw) ? raw + ' / ' + (m.dimension?.max || 100) : null;
  }
  if (m.id === 'version') return [c.version, c.sku].filter(Boolean).join(' · ');
  if (m.id === 'video') return c.videoAt ? timestamp(c.videoAt) : null;
  if (m.id === 'armH' && c.armFree) return '此版无扶手';
  if (m.id === 'load' && c.capacity != null)
    return c.capacity + ' kg · ' + (c.capacityNote || '厂商标示承重');
  if (m.id === 'price') return Number.isFinite(c.price) ? cash(c.price) : null;
  const v = c[m.field];
  if (v == null || v === '') return null;
  if (Array.isArray(v)) return range(v);
  if (m.unit) return v + ' ' + m.unit;
  return v;
}
function cmpAvailable(items) {
  if (cmpUI.mode === 'all' || items.length < 2) return cmpMetrics;
  return cmpMetrics.filter(
    (m) =>
      new Set(items.map((c) => cmpValue(c, m))).size > 1 ||
      (cmpTargets(m).length &&
        items.some((c) => ['pending', 'fail'].includes(cmpJudgment(c, m)?.tone))),
  );
}
function cmpTargets(m) {
  const f = state.fit;
  const keys =
    {
      seat: f.shared ? ['seat', 'second'] : ['seat'],
      depth: ['depth'],
      armH: ['clear'],
      width: ['space'],
      price: ['budget'],
    }[m.id] || [];
  return [
    ...new Set(
      keys
        .map((k) => f[k])
        .filter((v) => v !== '' && v != null && Number.isFinite(+v))
        .map(Number),
    ),
  ];
}
function cmpRange(c, m) {
  if (!m.unit || (m.id === 'armH' && c.armFree)) return null;
  const v = c[m.field];
  if (Array.isArray(v) && v.every(Number.isFinite)) return v;
  return Number.isFinite(v) ? [v, v] : null;
}
function cmpScale(items, m) {
  if (!m.unit) return null;
  const known = items.flatMap((c) => cmpRange(c, m) || []);
  if (!known.length) return null;
  const nums = known.concat(cmpTargets(m)),
    min = Math.min(...nums),
    max = Math.max(...nums);
  const step =
    m.unit === '元'
      ? Math.max(100, Math.pow(10, Math.floor(Math.log10(Math.max(1, max - min)))))
      : m.unit === 'kg'
        ? 10
        : 5;
  return [
    Math.max(0, Math.floor((min - step * 0.25) / step) * step),
    Math.ceil((max + step * 0.25) / step) * step,
  ];
}
function cmpPlot(c, m, scale) {
  if (!scale || !m.unit) return '';
  const r = cmpRange(c, m);
  if (!r)
    return (
      '<div class="desk-norange">' +
      (m.id === 'armH' && c.armFree ? '无扶手高度可比' : '暂无可画数值') +
      '</div>'
    );
  const pos = (n) => Math.max(0, Math.min(100, ((n - scale[0]) * 100) / (scale[1] - scale[0])));
  return (
    '<div class="desk-scale" role="img" aria-label="' +
    e(
      c.name + '，' + m.name + ' ' + cmpValue(c, m) + '，刻度 ' + scale.join(' 至 ') + ' ' + m.unit,
    ) +
    '"><div class="desk-track">' +
    cmpTargets(m)
      .map(
        (n) =>
          '<i class="desk-target" style="left:' +
          pos(n) +
          '%" title="参考 ' +
          n +
          ' ' +
          m.unit +
          '"></i>',
      )
      .join('') +
    '<b class="' +
    (r[0] === r[1] ? 'desk-dot' : 'desk-span') +
    '" style="left:' +
    pos(r[0]) +
    '%;width:' +
    (pos(r[1]) - pos(r[0])) +
    '%"></b></div><span>' +
    scale[0] +
    '</span><span>' +
    scale[1] +
    ' ' +
    m.unit +
    '</span></div>'
  );
}
function cmpJudgment(c, m) {
  const f = state.fit,
    keys = {
      price: ['budget'],
      seat: ['seat', 'second', 'shared', 'seatStrict'],
      depth: ['depth'],
      armH: ['clear'],
      width: ['space'],
    }[m.id];
  if (!keys) return null;
  const raw = cmpValue(c, m);
  if (!raw)
    return {
      tone: 'pending',
      text: m.id === 'price' ? '待询价：核对销售货号与当日实付。' : '待试坐：缺少可比较的测量值。',
    };
  if (!cmpTargets(m).length) return null;
  const isolated = { ...emptyFit };
  for (const k of keys) isolated[k] = f[k];
  const a = assess(c, isolated);
  if (a.fail.length) return { tone: 'fail', text: '明确冲突 · ' + a.fail[0] };
  if (a.pending.length) return { tone: 'pending', text: '待询价或试坐 · ' + a.pending[0] };
  if (a.pass.length) return { tone: 'pass', text: a.pass.join(' ') };
  return null;
}
function cmpSource(c, m) {
  if (m.group === 3) {
    const card = scoreFor(c);
    return card
      ? href(scoreRoute([card]), '查看六维图', 'desk-source') + '　' + originalMark(card)
      : '此销售版本暂无对应原卡';
  }
  if (m.id === 'price')
    return (
      e(
        (c.region || '中国大陆') +
          ' · ' +
          (c.priceDate || '日期待核') +
          ' · ' +
          (c.priceNote || '人民币标示价'),
      ) +
      '　' +
      ext(c.priceUrl || c.url, '价格原页')
    );
  if (m.id === 'service')
    return [ext(c.serviceUrl || c.url, '保修原文'), ext(c.returnUrl, '退换原文')].join(' ');
  if (m.id === 'video')
    return c.videoAt
      ? href('video/' + c.videoAt, '查看作者观察与时间码', 'desk-source')
      : '尚未建立对应关系';
  return ext(c.specUrl || c.url, '核对产品原页');
}
function cmpInspector(items, available) {
  const m = available.find((v) => v.id === cmpUI.metric) || available[0];
  if (!m) return '<p>这些型号在现有资料中没有可区分的项目。可选择全部资料查看原始值。</p>';
  const scale = cmpScale(items, m),
    targets = cmpTargets(m);
  const targetLabel =
    {
      armH: '桌下净高',
      width: '桌腿净宽',
      price: '预算',
      seat: state.fit.seatStrict ? '必需座高' : '参考座高',
      depth: '参考座深',
    }[m.id] || '参考值';
  const descriptor = {
    seat: '地面至座面。厂商标示范围供初筛，坐下后的高度还需实测。',
    depth: '靠背至座前沿。单点表示本版的固定值，线段表示已披露的调节范围。',
    armH: '对照地面至扶手顶的最低值，实际工作座高下的扶手可能更高。',
    width: '厂商标示的整椅宽度。进桌前还要给椅脚转动留出空间。',
    load: '厂商通报的最大承重或测试载荷，读数须连同口径一起看。',
  }[m.id];
  const groupOptions = cmpGroups
    .map(
      (group, i) =>
        '<optgroup label="' +
        group +
        '">' +
        available
          .filter((x) => x.group === i)
          .map(
            (x) =>
              '<option value="' +
              x.id +
              '" ' +
              (x.id === m.id ? 'selected' : '') +
              '>' +
              x.name +
              '</option>',
          )
          .join('') +
        '</optgroup>',
    )
    .join('');
  const menu = cmpGroups
    .map((group, i) => {
      const xs = available.filter((x) => x.group === i);
      return xs.length
        ? '<section><h3>' +
            group +
            '</h3>' +
            xs
              .map(
                (x) =>
                  '<button data-desk-metric="' +
                  x.id +
                  '" aria-pressed="' +
                  (x.id === m.id) +
                  '">' +
                  x.name +
                  '</button>',
              )
              .join('') +
            '</section>'
        : '';
    })
    .join('');
  const cells = items
    .map((c) => {
      const val = cmpValue(c, m),
        j = cmpJudgment(c, m);
      const slot = cmpUI.slots[c.id];
      return (
        '<td class="desk-reading" headers="desk-row-' +
        m.id +
        ' desk-col-' +
        slot +
        '" data-slot="' +
        slot +
        '"><div class="desk-read-name" aria-hidden="true">' +
        cmpId(c) +
        '<span>' +
        e(cmpShort(c)) +
        '</span></div><div class="desk-reading-data"><strong class="' +
        (m.unit ? 'desk-number' : 'desk-text') +
        '">' +
        e(
          val ??
            (m.id === 'price' ? '待询价' : m.id === 'video' ? '对应样椅待核' : '未披露 / 待核'),
        ) +
        '</strong>' +
        cmpPlot(c, m, scale) +
        (j ? '<p class="desk-judge ' + j.tone + '">' + e(j.text) + '</p>' : '') +
        '<div class="desk-attribution">' +
        cmpSource(c, m) +
        '</div></div></td>'
      );
    })
    .join('');
  return (
    '<div class="desk-inspector"><nav class="desk-nav" aria-label="对比指标">' +
    menu +
    '</nav><div class="desk-panel"><div class="desk-panel-head"><div><span>' +
    cmpGroups[m.group] +
    '</span><h2>' +
    m.name +
    '</h2></div><label class="desk-metric-picker">切换指标<select id="desk-metric">' +
    groupOptions +
    '</select></label></div>' +
    (descriptor ? '<p class="desk-descriptor">' + descriptor + '</p>' : '') +
    (targets.length
      ? '<p class="desk-reference">' +
        targetLabel +
        '　<strong>' +
        targets.map((n) => e(n + ' ' + m.unit)).join(' / ') +
        '</strong></p>'
      : '') +
    '<table class="desk-matrix"><caption class="desk-sr">' +
    m.name +
    '，按所选型号和资料版本比较</caption><thead><tr><th scope="col" class="desk-axishead">指标</th>' +
    items
      .map(
        (c) =>
          '<th scope="col" id="desk-col-' +
          cmpUI.slots[c.id] +
          '">' +
          cmpId(c) +
          ' ' +
          e(c.name) +
          '</th>',
      )
      .join('') +
    '</tr></thead><tbody><tr><th scope="row" id="desk-row-' +
    m.id +
    '" class="desk-rowhead">' +
    e(m.name) +
    '</th>' +
    cells +
    '</tr></tbody></table><div class="desk-fieldtest">' +
    ic('ruler', 22) +
    '<div><h3>到店怎么试</h3><p>' +
    e(m.trial) +
    '</p></div>' +
    href('kit', '打开试坐夹', 'desk-source') +
    '</div></div></div>'
  );
}
function cmpSelector(items) {
  if (items.length >= 3) return '';
  const opts = C.filter((c) => !items.includes(c));
  return (
    '<label class="desk-add">' +
    ic('plus', 17) +
    '<span>添加型号</span><select id="addcompare" aria-label="添加对比型号"><option value="">选择要对比的型号</option>' +
    opts
      .map(
        (c) =>
          '<option value="' +
          e(c.id) +
          '">' +
          e(c.brand + ' ' + c.name + ' · ' + c.sku) +
          '</option>',
      )
      .join('') +
    '</select></label>'
  );
}
function cmpShelf(items) {
  return (
    '<div class="desk-shelf" style="--models:' +
    items.length +
    '">' +
    items
      .map(
        (c) =>
          '<article class="desk-object" data-slot="' +
          cmpUI.slots[c.id] +
          '">' +
          cmpId(c) +
          '<button class="desk-remove" data-desk-remove="' +
          e(c.id) +
          '" aria-label="从对比移除 ' +
          e(c.name) +
          '">' +
          ic('x', 14) +
          '</button>' +
          href(
            'detail/' + c.id,
            cmpPhoto(c) +
              '<span class="desk-obj-copy"><small>' +
              e(c.brand) +
              '</small><strong>' +
              e(cmpShort(c)) +
              '</strong><span>' +
              e(c.version || c.sku) +
              '</span></span>',
            'cmp-name desk-identity',
          ) +
          '</article>',
      )
      .join('') +
    '</div>'
  );
}
function comparePage() {
  const items = state.compare.map(get).filter(Boolean).slice(0, 3);
  cmpSetSlots(items);
  const head =
    '<header class="desk-head"><div><span class="desk-kicker">产品配置与样椅资料</span><h1>型号对比</h1></div><p><b>' +
    items.length +
    '</b> / 3 款</p></header>';
  const bar =
    '<div class="desk-tools">' +
    cmpSelector(items) +
    href('catalog', '返回产品目录', 'desk-source') +
    '</div>';
  if (!items.length) {
    const choices = ['flintan', 'markus', 'tank'].map(get).filter(Boolean);
    return (
      '<div class="desk">' +
      head +
      bar +
      '<section class="desk-empty"><h2>选择要比较的椅子</h2><p>选择两到三个版本，可以逐项查看尺寸差异、资料缺口和试坐动作。</p><div class="desk-empty-choices">' +
      choices
        .map(
          (c) =>
            '<article>' +
            cmpPhoto(c) +
            '<div><small>' +
            e(c.brand) +
            '</small><strong>' +
            e(c.name) +
            '</strong><span>' +
            e(c.version) +
            '</span>' +
            action(c, 'compare') +
            '</div></article>',
        )
        .join('') +
      '</div></section></div>'
    );
  }
  const available = cmpAvailable(items),
    prefs =
      items.length === 1 ? '单款资料' : cmpUI.mode === 'diff' ? '有差异或需核对' : '包含相同项目';
  const mode =
    '<div class="desk-switch"><div role="group" aria-label="资料范围">' +
    [
      ['diff', '关键差异'],
      ['all', '全部资料'],
    ]
      .map(
        ([key, label]) =>
          '<button data-desk-mode="' +
          key +
          '" aria-pressed="' +
          (cmpUI.mode === key) +
          '">' +
          label +
          '</button>',
      )
      .join('') +
    '</div><span>' +
    prefs +
    ' · ' +
    available.length +
    ' 项</span></div>';
  const decisions =
    '<section class="desk-decisions"><div class="desk-bottomhead"><h2>带去试坐</h2>' +
    href('fit', '调整我的条件', 'desk-source') +
    '</div>' +
    items
      .map((c) => {
        const a = assess(c),
          summary =
            a.fail[0] ||
            a.pending[0] ||
            a.pass[0] ||
            '可先核对现场样椅的版本，再试双脚落点、膝后余量和扶手位置。';
        return (
          '<div class="desk-decision">' +
          cmpId(c) +
          '<div><strong>' +
          e(c.name) +
          '</strong><p>' +
          e(summary) +
          '</p></div>' +
          action(c, 'save') +
          '</div>'
        );
      })
      .join('') +
    '</section>';
  return (
    '<div class="desk">' +
    head +
    bar +
    cmpShelf(items) +
    mode +
    '<div class="score-hub"><span>核对已选样椅在相同证据范围内的得分。</span>' + href('atlascompare','对比本站评分','btn') + '</div>' +
    cmpInspector(items, available) +
    compareScoreEntry(items) +
    decisions +
    '</div>'
  );
}
function cmpRefresh(focus) {
  const pos = window.scrollY;
  const previousMetric = window.ChairDetailMotion?.beforeMetric();
  render();
  document.querySelector(focus)?.focus({ preventScroll: true });
  window.scrollTo(0, pos);
  window.ChairDetailMotion?.afterMetric(previousMetric);
}
document.addEventListener('change', (ev) => {
  if (ev.target.id !== 'desk-metric') return;
  cmpUI.metric = ev.target.value;
  cmpRemember();
  cmpRefresh('#desk-metric');
});
document.addEventListener('click', (ev) => {
  const b = ev.target.closest('button');
  if (!b || !b.closest('.desk')) return;
  if (b.dataset.deskMode) {
    cmpUI.mode = b.dataset.deskMode;
    cmpRemember();
    cmpRefresh('[data-desk-mode="' + cmpUI.mode + '"]');
  } else if (b.dataset.deskMetric) {
    cmpUI.metric = b.dataset.deskMetric;
    cmpRemember();
    cmpRefresh('[data-desk-metric="' + cmpUI.metric + '"]');
  } else if (b.dataset.deskRemove && state.compare.includes(b.dataset.deskRemove)) {
    saveMutation(get(b.dataset.deskRemove), 'compare');
    cmpRefresh('#addcompare');
  }
});
