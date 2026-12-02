'use strict';
const atlasById = new Map(window.ATLAS_RECORDS.map((r) => [r.id, r]));
for (const entry of window.ATLAS_RECENT || []) {
  const chair = atlasById.get(entry.chairId);
  if (!chair) continue;
  const id = 'atlas-' + chair.id + '-' + entry.date;
  const publisher = entry.publisher || new URL(entry.url).hostname.replace(/^www\./, '');
  window.REVIEW_DATA.sources.push({
    id,
    publisher,
    author: entry.author,
    title: entry.title,
    published: entry.date,
    url: entry.url,
    method: entry.condition,
    scope: entry.limit,
    dateType: entry.dateType || '发布',
    interest: entry.interest || '',
  });
  window.REVIEW_DATA.chairs.push({
    id,
    sourceId: id,
    chairId: chair.id,
    brand: chair.brand,
    model: chair.name,
    url: entry.url,
    version: entry.version || chair.version,
    relation: entry.relation || entry.limit,
    metrics: entry.metrics || [],
    observation: entry.finding,
    limit: entry.limit,
    location: entry.location || '',
  });
}
function atlasKind(r) {
  if (r.base) return '大陆销售版本';
  if (r.scoreId) return '原片样椅';
  if (/亚太|国际|全球/.test(r.market) && !/中国大陆/.test(r.market)) return '跨地区资料';
  return /中国大陆|中国官网|大陆|中国销售/.test(r.market) ? '大陆产品资料' : '其他地区资料';
}
function ratingNumber(n) {
  return Number.isFinite(n) ? String(n) : '待核';
}
function atlasBrowserState() {
  return { q: '', kind: '', scope: '', order: 'default', ...studioRead('atlas-search', {}) };
}
function atlasMatches() {
  const s = atlasBrowserState(),
    q = reviewSearchText(s.q);
  const rows = window.ATLAS_RECORDS.filter(
    (r) =>
      (!s.kind || atlasKind(r) === s.kind) &&
      (!s.scope || (s.scope === 'whole' ? !r.componentStudy : r.rating.known >= 70)) &&
      (!q || reviewSearchText([r.brand, r.name, r.version, r.market].join(' ')).includes(q)),
  );
  if (s.order === 'known')
    rows.sort((a, b) => b.rating.known - a.rating.known || b.rating.earned - a.rating.earned);
  else if (s.order === 'earned')
    rows.sort((a, b) => b.rating.earned - a.rating.earned || b.rating.known - a.rating.known);
  else if (s.order === 'name')
    rows.sort((a, b) => (a.brand + a.name).localeCompare(b.brand + b.name, 'zh-CN'));
  else {
    if (!s.q && !s.kind && !s.scope) {
      const groups = [
        rows.filter((r) => r.base),
        ...['hundred-video', 'hundred-office', 'hundred-asia'].map((key) =>
          rows.filter((r) => r.collection === key),
        ),
      ];
      const interleaved = [];
      for (let i = 0; groups.some((g) => i < g.length); i++) {
        for (const g of groups) if (g[i]) interleaved.push(g[i]);
      }
      const covers = ['ergonor-e2-pro', 'fl-capisco', 'film-9500', 'as-ergostretch']
        .map((id) => atlasById.get(id))
        .filter(Boolean);
      return [...covers, ...interleaved.filter((r) => !covers.includes(r))];
    }
  }
  return rows;
}
function atlasArt(r) {
  return `<img loading="lazy" decoding="async" src="${e(r.art)}" alt="${e(r.artAlt || r.brand + ' ' + r.name + ' · ' + r.artType)}">`;
}
function atlasFilter(key, label, choices, s) {
  return `<label>${label}<select data-atlas-filter="${key}">${choices.map(([v, t]) => `<option value="${e(v)}" ${s[key] === v ? 'selected' : ''}>${e(t)}</option>`).join('')}</select></label>`;
}
function atlasCards() {
  const records = atlasMatches();
  if (!records.length)
    return '<div class="empty"><h2>没有找到符合条件的椅型</h2><button class="btn" data-atlas-reset>清空图鉴筛选</button></div>';
  return `<div class="atlas-result-count" role="status">当前 ${records.length} 款</div><div class="atlas-cards">${records.map((r) => `<article class="atlas-card"><a class="atlas-card-main" href="#rating/${e(r.id)}"><div class="atlas-plate">${atlasArt(r)}<small>${r.componentStudy ? '部件规格图' : '整椅示意'}</small></div><div class="atlas-card-text"><small>${e(r.brand)}</small><h2>${e(r.name)}</h2><p>${e(r.version || r.market)}</p><div class="atlas-card-score"><b>${ratingNumber(r.rating.score)} <small>/ 100</small></b><span>已得 ${r.rating.earned} / 已核 ${r.rating.known}<br>整表范围 ${r.rating.earned}–${r.rating.possible}</span></div></div></a></article>`).join('')}</div>`;
}
function atlasPage() {
  const s = atlasBrowserState(),
    list = window.ATLAS_RECORDS,
    whole = list.filter((r) => !r.componentStudy).length;
  return `<div class="atlas"><header class="atlas-head"><div><div class="overline">椅尺 · 独立资料评估</div><h1>百椅图鉴</h1><p>逐把看椅型、查六维评分，并在同样有资料的项目上比较。</p></div><div class="atlas-total"><strong>${list.length}</strong><span>个独立型号 · ${whole} 张整椅图</span></div></header><div class="atlas-toplinks">${href('atlasmethod', '本站怎样打分', 'btn')}${href('atlascompare', '评分对比 · ' + state.compare.length + ' 款', 'btn')}<a class="btn" href="downloads/百椅图鉴与独立评分.zip" download>下载图片与评分表</a>${href('catalog', '按大陆工位条件选椅', 'textlink')}</div><form class="atlas-filters" onsubmit="return false"><label class="atlas-query">查找型号<input id="atlas-query" type="search" placeholder="品牌、型号、配置或地区" value="${e(s.q)}"></label>${atlasFilter('kind', '资料范围', [['', '全部来源'], ...Array.from(new Set(list.map(atlasKind))).map((k) => [k, k])], s)}${atlasFilter(
    'scope',
    '图像与证据',
    [
      ['', '全部型号'],
      ['whole', '有整椅图'],
      ['known', '已核权重至少 70 分'],
    ],
    s,
  )}${atlasFilter(
    'order',
    '排列',
    [
      ['default', '混合浏览'],
      ['known', '已核权重优先'],
      ['earned', '已确认得分优先'],
      ['name', '按品牌型号'],
    ],
    s,
  )}</form><p class="atlas-note">卡片大字为已核项目折算分。旁边列出实际得分和整表可能范围，跨型号可用「评分对比」查看共同项目。</p><div id="atlas-results">${atlasCards()}</div></div>`;
}
function atlasBars(r) {
  return `<div class="atlas-bars">${r.rating.axes
    .map((d) => {
      const unknown = d.max - d.known;
      return `<div><span>${e(d.label)} <small>/ ${d.max}</small></span><i aria-hidden="true"><b style="width:${(100 * d.earned) / d.max}%"></b><em style="width:${(100 * unknown) / d.max}%"></em></i><strong>${d.known ? d.earned : '待核'}${unknown && d.known ? '–' + (d.earned + unknown) : ''}</strong></div>`;
    })
    .join('')}<p>实色是已得分，斜纹为待核项目可能增加的分值。</p></div>`;
}
function atlasSteps(r) {
  return r.rating.axes
    .map(
      (d) =>
        `<details class="atlas-step" ${d.id === 'upright' ? 'open' : ''}><summary><b>${e(d.label)}</b><span>已评 ${d.known} / ${d.max} 分权重</span><strong>${d.known ? '已得 ' + d.earned : '待核'}</strong></summary><dl>${d.steps.map((s) => `<div><dt>${e(s.label)}<small>${s.level === null ? '待核' : s.value + ' / ' + s.max + ' 分'}</small></dt><dd>${e(s.reason)} ${s.level !== null ? ext(s.url, '核对出处') : ''}</dd></div>`).join('')}</dl></details>`,
    )
    .join('');
}
function atlasRadar(r) {
  const axes = r.rating.axes,
    cx = 162,
    cy = 113,
    radius = 77;
  function point(i, value) {
    const angle = ((i * 60 - 90) * Math.PI) / 180;
    return [cx + radius * value * Math.cos(angle), cy + radius * value * Math.sin(angle)];
  }
  const polygon = (values) =>
    values
      .map((v, i) =>
        point(i, v)
          .map((n) => n.toFixed(2))
          .join(','),
      )
      .join(' ');
  const outer = axes.map((a) => (a.earned + a.max - a.known) / a.max),
    inner = axes.map((a) => a.earned / a.max);
  const rings = [0.25, 0.5, 0.75, 1]
    .map((f) => '<polygon class="atlas-ring" points="' + polygon(axes.map(() => f)) + '"/>')
    .join('');
  const spokes = axes
    .map((a, i) => {
      const [x, y] = point(i, 1),
        [lx, ly] = point(i, 1.23);
      return (
        '<line x1="' +
        cx +
        '" y1="' +
        cy +
        '" x2="' +
        x +
        '" y2="' +
        y +
        '"/><text x="' +
        lx +
        '" y="' +
        ly +
        '" dominant-baseline="middle" text-anchor="' +
        (i === 1 || i === 2 ? 'start' : i === 4 || i === 5 ? 'end' : 'middle') +
        '">' +
        e(a.label) +
        ' ' +
        a.max +
        '</text>'
      );
    })
    .join('');
  return (
    '<section class="atlas-map"><div><h2>六维评分图</h2><p>各轴外圈代表该项满分。实线连起已得分，虚线标出补齐待核资料后可能达到的上限。</p></div><svg viewBox="0 0 324 228" role="img" aria-label="' +
    e(r.name) +
    '的六维评分范围。分项数值见同页评分依据。">' +
    rings +
    spokes +
    '<polygon class="atlas-ceiling" points="' +
    polygon(outer) +
    '"/><polygon class="atlas-earned" points="' +
    polygon(inner) +
    '"/></svg></section>'
  );
}
const atlasReturnNames = {
  atlas: '百椅图鉴',
  atlascompare: '同口径对比',
  compare: '同屏对比',
  kit: '试坐夹',
  detail: '型号详情',
  scores: '原片评分',
  reviews: '近期实测',
  home: '展柜首页',
  catalog: '大陆目录',
};
function atlasReturn(id) {
  const prev = route().startsWith('detail/')
    ? lastDetailFrom
    : studioRead('rating-parent-' + id, 'atlas');
  const section = String(prev).split('/')[0];
  return Object.hasOwn(atlasReturnNames, section) && prev !== route()
    ? href(prev, '← 返回' + atlasReturnNames[section], 'score-link')
    : href('atlas', '← 返回百椅图鉴', 'score-link');
}
document.addEventListener(
  'click',
  (ev) => {
    const link = ev.target.closest('a[href^="#rating/"]');
    if (link && Object.hasOwn(atlasReturnNames, route().split('/')[0]))
      studioWrite('rating-parent-' + link.hash.slice(8), route());
  },
  true,
);
function atlasMethod() {
  return `<div class="atlas">${href('atlas', '← 返回百椅图鉴', 'score-link')}<header class="atlas-head"><div><div class="overline">本站评分方法 · 2026-12-01</div><h1>这 100 分怎样打</h1><p>六项上限来自雨哥原片，下面十二项判断标准和网站给分由椅尺独立制定。依据来自型号规格、售后条款及有出处的试坐记录。</p></div></header><section class="atlas-method-intro"><h2>读分前先看已核权重</h2><p>每个维度拆成两个等权项目。明确缺失或有显著问题给 0 分；达到基本支持给该项目一半；有明确额外优势给满分。未披露的项目保留待核。</p><p><strong>本站资料分 = 已得分 ÷ 已核项目满分 × 100。</strong> 例如，已核 80 分权重、得到 56 分，显示 70/100。剩下 20 分权重待核，全部条件核齐后，总分可能落在 56–76 分。分母不同的型号可进入「评分对比」，只比较双方都已核的项目。</p><p>材料分依据具体构造和公布的测试；坐姿分依据可调能力与公开观察。网站没有逐把做压力测量或长期耐用试验。服务按资料所在地区判断。${ext(videoLink(1182), '作者原量表 00:19:42')}</p></section><div class="atlas-rubric">${window.ATLAS_DIMENSIONS.map((d) => `<section><h2>${e(d.label)} <small>${d.max} 分</small></h2>${d.items.map(([, label, half, full]) => `<h3>${e(label)} · 上限 ${d.max / 2}</h3><p>${d.max / 4} 分　${e(half)}</p><p>${d.max / 2} 分　${e(full)}</p>`).join('')}</section>`).join('')}</div>${href('atlas', '回图鉴看各款评分', 'btn primary')}</div>`;
}
function atlasSourceLinks(r) {
  const film = window.SCORE_DATA.models.find((m) => m.id === r.scoreId || m.catalogId === r.id);
  return `<div class="atlas-sourcebox"><div><strong>${e(r.market)}</strong><p>${e(r.loc || r.version)}</p></div><div>${ext(r.url, '核对本款原始资料')} ${film ? href(scoreRoute([film]), '另看雨哥原片评分', 'score-link') : ''} ${r.base ? href('detail/' + r.id, '查大陆规格与购买资料', 'score-link') : ''}</div></div>`;
}
function atlasRelated(r) {
  const linked = window.REVIEW_DATA.chairs.filter(
    (x) => x.chairId === r.id || x.relatedChairId === r.id,
  );
  if (!linked.length) return '';
  return (
    '<section class="atlas-related"><h2>其他作者怎样测这把椅子</h2>' +
    linked
      .map((x) => {
        const src = reviewSource(x);
        return (
          '<p>' +
          href('reviews/' + x.id, e(src.author) + ' · ' + e(src.published), 'score-link') +
          '　' +
          e(x.version) +
          '</p>'
        );
      })
      .join('') +
    '</section>'
  );
}
function atlasNotes(r) {
  if (!r.observations && !r.detailArt) return '';
  const rows = window.ATLAS_DIMENSIONS.filter((d) => r.observations?.[d.id])
    .map((d) => '<div><dt>' + e(d.label) + '</dt><dd>' + e(r.observations[d.id]) + '</dd></div>')
    .join('');
  const figure = r.detailArt
    ? '<figure><img loading="lazy" src="' +
      e(r.detailArt) +
      '" alt="' +
      e(r.detailArtAlt) +
      '"><figcaption>' +
      e(r.detailArtAlt) +
      '</figcaption></figure>'
    : '';
  return (
    '<details class="atlas-observations"><summary>' +
    (r.scoreId ? '样椅观察与部件示意' : '配置和试坐要点') +
    '</summary>' +
    figure +
    '<dl>' +
    rows +
    '</dl>' +
    ext(r.artSource || r.url, r.scoreId ? '查看原片中的样椅' : '查看厂方配置') +
    '</details>'
  );
}
function atlasProfile(id) {
  const r = atlasById.get(id);
  if (!r)
    return heading('百椅图鉴', '没有找到这个评分档案', href('atlas', '返回百椅图鉴', 'score-link'));
  const c = get(id),
    v = r.rating;
  return `<div class="atlas atlas-profile">${atlasReturn(id)}<div class="atlas-profile-grid"><figure>${atlasArt(r)}<figcaption>${e(r.artType)} · ${e(r.name)}${r.id === 'tank' ? '。图中省略独立头垫与腰垫，配件以同货号资料为准。' : ''}</figcaption></figure><div class="atlas-summary"><div class="overline">${e(r.brand)} · ${e(atlasKind(r))}</div><h1>${e(r.name)}</h1><p>${e(r.version)}</p><div class="atlas-number"><strong>${ratingNumber(v.score)}</strong><span>/ 100<br>本站资料分</span></div><p class="atlas-math">已得 <b>${v.earned}</b> / 已核 <b>${v.known}</b> 分权重。${v.known < 100 ? '核齐后的总分范围为 ' + v.earned + '–' + v.possible + '。' : '全部十二项均有资料。'}</p>${atlasBars(r)}<div class="actions">${action(c, 'compare')}${action(c, 'save')}${href('atlascompare', '看评分对比', 'score-link')}</div></div></div>${atlasSourceLinks(r)}${atlasRadar(r)}<header class="atlas-sub"><h2>逐项评分依据</h2>${href('atlasmethod', '查看 12 项给分标准', 'score-link')}</header>${atlasSteps(r)}${atlasNotes(r)}${atlasRelated(r)}</div>`;
}
function atlasCompare() {
  const rs = state.compare.map((id) => atlasById.get(id)).filter(Boolean);
  const flat = rs.map((r) => r.rating.axes.flatMap((a) => a.steps));
  const common =
    flat[0]
      ?.map((s, i) => (flat.every((list) => list[i].level !== null) ? i : -1))
      .filter((i) => i >= 0) || [];
  const known = common.reduce((n, i) => n + flat[0][i].max, 0);
  const scores = flat.map((list) =>
    known
      ? ratingNumber(
          Math.round((1000 * common.reduce((n, i) => n + list[i].value, 0)) / known) / 10,
        )
      : '待核',
  );
  const selector = (r, i) =>
    `<label>样椅 ${String.fromCharCode(65 + i)}<select data-atlas-compare="${i}"><option value="">${r ? '移除该款' : '选择型号'}</option>${window.ATLAS_RECORDS.filter(
      (k) => !rs.includes(k) || k === r,
    )
      .map(
        (k) =>
          `<option value="${e(k.id)}" ${r === k ? 'selected' : ''}>${e(k.brand + ' ' + k.name)}</option>`,
      )
      .join('')}</select></label>`;
  return `<div class="atlas">${href('atlas', '← 返回百椅图鉴', 'score-link')}<header class="atlas-head"><div><div class="overline">本站评分 · 共同项目</div><h1>同口径对比</h1><p>选择两至三款，只用每款都有依据的项目换算比较分；每一行仍显示各款实际得分。</p></div></header><div class="atlas-filters">${[0, 1, 2].map((i) => selector(rs[i], i)).join('')}</div>${rs.length ? `<div class="atlas-compare-table"><table><caption>共同可评 ${common.length} 项，合计 ${known} / 100 分权重</caption><thead><tr><th scope="col">判断项目</th>${rs.map((r) => `<th scope="col">${href('rating/' + r.id, e(r.name), 'score-link')}</th>`).join('')}</tr></thead><tbody><tr class="atlas-common"><th scope="row">共同项目折算分</th>${scores.map((n) => `<td>${rs.length === 1 ? '需选第二款' : n}</td>`).join('')}</tr>${flat[0].map((s, i) => `<tr><th scope="row">${e(s.label)}<small>/ ${s.max}</small></th>${flat.map((list) => `<td>${ratingNumber(list[i].value)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '<p class="atlas-note">先选一把椅子，便可查看各项得分。</p>'}</div>`;
}
document.addEventListener('input', (ev) => {
  if (ev.target.id !== 'atlas-query') return;
  studioWrite('atlas-search', { ...atlasBrowserState(), q: ev.target.value });
  main.querySelector('#atlas-results').innerHTML = atlasCards();
});
document.addEventListener('change', (ev) => {
  const field = ev.target.dataset.atlasFilter;
  if (field) {
    studioWrite('atlas-search', { ...atlasBrowserState(), [field]: ev.target.value });
    main.querySelector('#atlas-results').innerHTML = atlasCards();
  }
  if (ev.target.matches('[data-atlas-compare]')) {
    const i = Number(ev.target.dataset.atlasCompare);
    const list = state.compare.slice();
    if (ev.target.value) list[i] = ev.target.value;
    else list.splice(i, 1);
    state.compare = list.filter(Boolean);
    persist();
    render();
    main
      .querySelector('[data-atlas-compare="' + Math.min(i, state.compare.length) + '"]')
      ?.focus({ preventScroll: true });
  }
});
document.addEventListener('click', (ev) => {
  if (!ev.target.closest('[data-atlas-reset]')) return;
  studioWrite('atlas-search', {});
  render();
  main.querySelector('#atlas-query')?.focus();
});
