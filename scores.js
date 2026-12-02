'use strict';

function scoreFor(c) {
  return window.SCORE_DATA.models.find((m) => m.catalogId === c.id);
}
function scoreModels(id) {
  const models = window.SCORE_DATA.models;
  const requested = [...new Set((id || '').split('~'))];
  const picked = requested
    .map((key) => models.find((m) => m.id === key))
    .filter(Boolean)
    .slice(0, 3);
  return picked.length
    ? picked
    : [models.find((m) => m.catalogId === 'ergonor-e2-pro') || models[0]];
}
const scoreCodes = ['A', 'B', 'C'];
function scoreTitle(m) {
  return [m.name, m.version].filter(Boolean).join(' · ');
}
function scoreRoute(models) {
  return 'scores/' + models.map((m) => m.id).join('~');
}
function scoreLegend(models) {
  return (
    '<ul class="score-legend">' +
    models
      .map(
        (m, i) =>
          `<li><i class="score-trace trace-${i}"></i><b>${scoreCodes[i]}</b> ${e(scoreTitle(m))}</li>`,
      )
      .join('') +
    '</ul>'
  );
}
function scoreRadar(models, small = false) {
  const dimensions = window.SCORE_DATA.dimensions;
  const cx = 190,
    cy = 137,
    radius = 92;
  const point = (axis, ratio) => {
    const angle = (axis * 2 * Math.PI) / dimensions.length - Math.PI / 2;
    return [
      (cx + radius * ratio * Math.cos(angle)).toFixed(2),
      (cy + radius * ratio * Math.sin(angle)).toFixed(2),
    ];
  };
  const polygon = (ratio) => dimensions.map((_, i) => point(i, ratio).join(',')).join(' ');
  const rings = [0.25, 0.5, 0.75, 1]
    .map((r) => `<polygon class="radar-ring" points="${polygon(r)}"/>`)
    .join('');
  const axes = dimensions
    .map((d, i) => {
      const [x, y] = point(i, 1),
        [lx, ly] = point(i, 1.2);
      const anchor = i === 0 || i === 3 ? 'middle' : i < 3 ? 'start' : 'end';
      return `<line class="radar-axis" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/><text class="axis-label" x="${lx}" y="${ly}" dominant-baseline="middle" text-anchor="${anchor}">${e(d.label)}<tspan> /${d.max}</tspan></text>`;
    })
    .join('');
  const plots = models
    .map((m, i) => {
      const dots = dimensions.map((d, j) =>
        Number.isFinite(m.scores[d.key]) ? point(j, m.scores[d.key] / d.max) : null,
      );
      const line = dots.every(Boolean)
        ? `<polygon points="${dots.map((p) => p.join(',')).join(' ')}"/>`
        : '';
      return `<g class="radar-plot trace-${i}">${line}${dots.map((p) => (p ? `<circle cx="${p[0]}" cy="${p[1]}" r="3"/>` : '')).join('')}</g>`;
    })
    .join('');
  return `<svg class="score-radar${small ? ' mini-radar' : ''}" viewBox="0 0 380 275" role="img" aria-label="${e(models.map(scoreTitle).join('、') + '的六维雷达图，各轴外圈为该项满分，精确原分见' + (small ? '完整评分卡' : '同页分项表'))}">${rings}${axes}${plots}</svg>`;
}
function originalMark(m) {
  return ext(videoLink(m.seconds), '原卡 ' + timestamp(m.seconds));
}
function scoreLinkFor(c) {
  const m = scoreFor(c);
  return m ? href(scoreRoute([m]), '同型号样椅 · ' + e(m.total) + ' 分', 'score-link') : '';
}
function scoreDifference(m) {
  const dims = window.SCORE_DATA.dimensions;
  if (!dims.every((d) => Number.isFinite(m.scores[d.key]))) return '';
  const sum = Math.round(dims.reduce((n, d) => n + m.scores[d.key], 0) * 100) / 100;
  return Math.abs(sum - m.total) >= 0.009
    ? `<p class="score-discrepancy"><strong>原卡数值有出入</strong> ${e(m.name)}的六项合计 ${sum}，画面综合分为 ${e(m.total)}。此处分别照录。</p>`
    : '';
}
function scoreSelectors(models) {
  const options = window.SCORE_DATA.models;
  return models
    .concat(models.length < 3 ? [null] : [])
    .map((m, i) => {
      const label = m ? '样椅 ' + scoreCodes[i] : '添加对照样椅';
      return `<label class="score-select"><span>${ic(m ? 'file' : 'plus', 15)} ${label}</span><select data-score-slot="${i}" aria-label="${label}">${i > 0 ? `<option value="">${m ? '移除此对照' : '选择同片型号'}</option>` : ''}${options
        .filter((item) => item === m || !models.includes(item))
        .map(
          (item) =>
            `<option value="${e(item.id)}" ${item === m ? 'selected' : ''}>${e(scoreTitle(item))}</option>`,
        )
        .join('')}</select></label>`;
    })
    .join('');
}
function scoreTable(models) {
  const columns = models
    .map(
      (m, i) =>
        `<th scope="col"><span class="column-key trace-${i}">${scoreCodes[i]}</span> ${e(m.name)}</th>`,
    )
    .join('');
  const rows = window.SCORE_DATA.dimensions
    .map(
      (d) =>
        `<tr><th scope="row">${e(d.label)} <small>/ ${d.max}</small></th>${models.map((m) => `<td>${e(m.scores[d.key] ?? '未披露')}</td>`).join('')}</tr>`,
    )
    .join('');
  return `<table class="score-table"><caption>原卡分项读数</caption><thead><tr><th scope="col">维度 / 满分</th>${columns}</tr></thead><tbody>${rows}<tr class="total-row"><th scope="row">原卡综合分 <small>/ 100</small></th>${models.map((m) => `<td>${e(m.total)}</td>`).join('')}</tr></tbody></table>`;
}
function scoreRules() {
  const data = window.SCORE_DATA;
  return `<details class="score-rules" id="score-rules"><summary><span>作者怎么打分</span><small>评分规则与口径</small></summary><div class="rule-body">${data.rules.map((rule) => `<section><h3>${e(rule.title)}</h3><p>${e(rule.text)}</p>${Number.isInteger(rule.seconds) ? ext(videoLink(rule.seconds), '原片 ' + timestamp(rule.seconds)) : ''}</section>`).join('')}</div></details>`;
}
function scorePage(id) {
  const models = scoreModels(id),
    mainModel = models[0];
  const all = window.SCORE_DATA.models;
  if (id && !id.split('~').some((key) => all.some((m) => m.id === key)))
    return (
      libNav('scores') +
      heading('原片评分卡', '未找到这张样椅卡', href('scores', '查看完整评分图谱', 'score-link'))
    );
  return `<div class="lib-page score-page">${libNav('scores')}
  <header class="score-heading"><div><div class="overline">雨哥椅子评测 · ${e(window.SCORE_DATA.source.published)}</div><h1>六维评分图谱</h1><p>选择样椅，看它在三种坐姿、材料、服务和功能上各得了几分。 <button class="rule-jump" type="button" data-score-rule>查看评分规则 ↓</button></p></div><div class="score-volume"><strong>${all.length}</strong><span>把已核分样椅</span></div></header>
  <div class="score-selectors">${scoreSelectors(models)}</div>
  <section class="score-bench" aria-label="原片六维评分对照"><div class="score-figure"><div class="chart-head"><span>${models.length > 1 ? '同片样椅对照' : '样椅六维图'}</span><small>各轴外圈 = 该项满分</small></div><h2>${e(models.length > 1 ? models.length + ' 把样椅的六项表现' : mainModel.name)}</h2>${scoreRadar(models)}${scoreLegend(models)}</div>
  <div class="score-readings">${scoreTable(models)}<p class="score-caption">图上半径为该项得分除以该项满分。表中列出原卡读数。</p>${models.map(scoreDifference).join('')}<div class="read-links">${models.map((m, i) => `<div><b>${scoreCodes[i]}</b> ${originalMark(m)} ${get(m.catalogId) ? href('detail/' + m.catalogId, '查在售配置', 'score-link') : ''}</div>`).join('')}</div></div></section>
  ${scoreRules()}
  <details class="score-rules"><summary><span>样椅配置与体型参考</span></summary>${sampleNotes(models)}</details>
  <section class="score-index"><header><div><div class="overline">按原片顺序</div><h2>查找评分卡</h2></div><div class="score-index-filter">${scoreBandSelect()}<label class="search">${ic('search')}<input type="search" id="score-search" placeholder="搜索样椅或版本" aria-label="搜索样椅或版本" value="${e(studioRead('scoreQuery', ''))}"></label></div></header><div class="score-index-rows">${scoreIndexRows(mainModel.id)}</div></section></div>`;
}
function scoreIndexRows(activeId) {
  const q = reviewSearchText(studioRead('scoreQuery', '')),
    band = studioRead('scoreBand', '');
  const models = window.SCORE_DATA.models.filter(
    (m) => (!band || m.band === band) && reviewSearchText(scoreTitle(m)).includes(q),
  );
  if (!models.length)
    return '<p class="score-empty">当前价位和关键词下没有找到样椅。 <button type="button" data-clear-review="score-search">清除筛选</button></p>';
  return models
    .map(
      (m) =>
        `<a href="#${scoreRoute([m])}" ${m.id === activeId ? 'aria-current="true"' : ''}><span class="index-time">${timestamp(m.seconds)}</span><strong>${e(scoreTitle(m))}</strong><small>${e(m.band)}</small><b>${e(m.total)} <small>分</small></b></a>`,
    )
    .join('');
}
function productReviews(c) {
  const score = scoreFor(c),
    newer = window.REVIEW_DATA.chairs.filter(
      (r) => r.chairId === c.id || r.relatedChairId === c.id,
    );
  const family = window.SCORE_DATA.models.find((m) => m.familyCatalogId === c.id);
  if (!score && !family && !newer.length)
    return (
      '<section class="model-review plain-review"><h2>样椅评分</h2><p>还没有可对应到这一型号的公开评分卡。</p>' +
      href('scores', '浏览已核分样椅', 'score-link') +
      '</section>'
    );
  return `<section class="model-review"><div><div class="overline">可回查的实测</div><h2>这把椅子的测评</h2>${score ? `<p>同型号样椅的原片综合分 <strong>${e(score.total)}<small> / 100</small></strong></p>${href(scoreRoute([score]), '查六维原分与规则', 'score-link')} · ${originalMark(score)}<p class="version-match">${e(score.matchNote || score.limit)}</p>` : ''}${family ? `<p>${href(scoreRoute([family]), '看同系列样椅对照', 'score-link')}</p><p class="version-match">${e(family.familyMatch || family.limit)}</p>` : ''}${newer.map((r) => `<p>${href('reviews/' + r.id, e(reviewSource(r).publisher) + ' · ' + e(reviewSource(r).published), 'score-link')} <small>${e(r.relation)}</small></p>`).join('')}</div>${score ? href(scoreRoute([score]), scoreRadar([score], true), 'score-preview') : ''}</section>`;
}
function reviewSource(r) {
  return window.REVIEW_DATA.sources.find((s) => s.id === r.sourceId);
}
function reviewRecords() {
  return [...window.REVIEW_DATA.chairs].sort((a, b) =>
    reviewSource(b).published.localeCompare(reviewSource(a).published),
  );
}
function reviewPage(id) {
  const records = reviewRecords(),
    record = records.find((r) => r.id === id);
  if (record) return reviewDetail(record);
  if (id)
    return (
      libNav('reviews') +
      heading('近期实测', '未找到这条实测记录', href('reviews', '返回实测索引', 'score-link'))
    );
  return `<div class="lib-page review-page">${libNav('reviews')}<header class="score-heading"><div><div class="overline">按原评测发布或更新日排序</div><h1>近期实测</h1><p>从样椅版本、测量条件和原作者的读数，判断一次测评与你的工位有多接近。</p></div><div class="score-volume"><strong>${records.length}</strong><span>条样椅实测记录</span></div></header><div class="review-filters"><label class="search">${ic('search')}<input type="search" id="review-search" aria-label="搜索实测型号、作者或媒体" placeholder="搜索型号、作者或媒体" value="${e(studioRead('reviewQuery', ''))}"></label>${reviewFilters()}<span>资料核对 · ${e(window.REVIEW_DATA.checked)}</span></div><div id="review-results">${reviewRows()}</div></div>`;
}
function reviewRows() {
  const q = reviewSearchText(studioRead('reviewQuery', ''));
  const year = studioRead('reviewYear', ''),
    kind = studioRead('reviewKind', '');
  const filtered = reviewRecords().filter((r) => {
    const src = reviewSource(r);
    return (
      (!year || src.published.startsWith(year)) &&
      (!kind || r.metrics.some((m) => metricKind(m) === kind)) &&
      reviewSearchText([r.brand, r.model, r.version, src.publisher, src.author].join(' ')).includes(
        q,
      )
    );
  });
  if (!filtered.length)
    return '<p class="score-empty">没有找到相应的实测记录。 <button type="button" data-clear-review="review-search">清除筛选</button></p>';
  return (
    '<p class="review-count" role="status">' +
    filtered.length +
    ' 条记录</p>' +
    filtered
      .map((r) => {
        const source = reviewSource(r),
          metric = kind ? r.metrics.find((m) => metricKind(m) === kind) : r.metrics[0];
        return `<a class="review-row" href="#reviews/${e(r.id)}"><time>${e(source.published)}${source.dateType ? `<small> ${e(source.dateType)}</small>` : ''} </time><div><small>${e(source.publisher)} · ${e(source.author)}</small><h2>${e([r.brand, r.model].filter(Boolean).join(' '))}</h2><p>${e(r.version)}</p></div><div class="review-headline">${metric ? `<span>${e(metric.label)}</span><b>${e(metric.value)} ${metric.scale != null ? '/ ' + e(metric.scale) : ''}</b>${metric.scale == null && /评分/.test(metric.type) ? '<small>原片未标上限</small>' : ''}` : '查看样椅观察'}</div><span aria-hidden="true">↗</span></a>`;
      })
      .join('')
  );
}
function reviewDetail(r) {
  const source = reviewSource(r);
  return `<div class="lib-page review-page">${libNav('reviews')}<p class="review-back">${href('reviews', '← 返回近期实测', 'score-link')}</p><header class="score-heading"><div><div class="overline">${e(source.publisher)} · ${e(source.published)}</div><h1>${e(r.model)}</h1><p>${e(r.brand)} · ${e(r.version)}</p></div></header><div class="review-dossier"><article>${r.metrics.length?'<h2>原测读数</h2>':''}<dl class="review-measures">${r.metrics.map((m) => `<div><dt>${e(m.label)}</dt><dd><strong>${e(m.value)}</strong> ${m.scale != null ? '/ ' + e(m.scale) : ''}<p>${e([m.type, m.condition].filter(Boolean).join(' · '))}</p></dd></div>`).join('')}</dl><h3>作者观察</h3><p>${e(r.observation)}</p><h3>适用边界</h3><p>${e(r.limit)}</p>${relatedReviews(r)}</article><aside><div class="overline">评测出处</div><h2>${e(source.title)}</h2><p>${e(source.author)} · ${e(source.published)} ${e(source.dateType || '发布')}</p><dl>${[
    ['怎么测', source.method],
    ['样本与范围', source.scope],
    ['利益关系', source.interest],
    ['原文位置', r.location],
    ['与在售版本的关系', r.relation],
  ]
    .filter((x) => x[1])
    .map(([k, v]) => `<dt>${k}</dt><dd>${e(v)}</dd>`)
    .join(
      '',
    )}</dl>${ext(r.url || source.url, '查看原始测评')} ${get(r.chairId) ? href((get(r.chairId).atlasOnly?'rating/':'detail/') + r.chairId, r.id.startsWith('atlas-')?'对照图鉴所收版本':get(r.chairId).atlasOnly?'查看对应图鉴型号':'查看对应销售版本', 'score-link') : get(r.relatedChairId) ? href('detail/' + r.relatedChairId, '对照同系列大陆配置', 'score-link') : ''}</aside></div></div>`;
}
let scoreSlotFocus = null;
document.addEventListener('change', (ev) => {
  if (ev.target.id === 'score-band') {
    studioWrite('scoreBand', ev.target.value);
    main.querySelector('.score-index-rows').innerHTML = scoreIndexRows(
      scoreModels(route().split('/')[1])[0].id,
    );
    return;
  }
  const select = ev.target.closest('select[data-score-slot]');
  if (!select) return;
  const models = scoreModels(route().split('/')[1]),
    i = Number(select.dataset.scoreSlot);
  const candidate = window.SCORE_DATA.models.find((m) => m.id === select.value);
  if (candidate) models[i] = candidate;
  else if (i > 0) models.splice(i, 1);
  scoreSlotFocus = Math.min(i, models.length);
  beforeLeave(select);
  go(scoreRoute(models));
});
window.addEventListener('hashchange', () => {
  if (scoreSlotFocus !== null) {
    const index = scoreSlotFocus;
    scoreSlotFocus = null;
    requestAnimationFrame(() =>
      main.querySelector('[data-score-slot="' + index + '"]')?.focus({ preventScroll: true }),
    );
  }
});
document.addEventListener('input', (ev) => {
  if (ev.target.id === 'score-search') {
    studioWrite('scoreQuery', ev.target.value);
    main.querySelector('.score-index-rows').innerHTML = scoreIndexRows(
      scoreModels(route().split('/')[1])[0].id,
    );
  } else if (ev.target.id === 'review-search') {
    studioWrite('reviewQuery', ev.target.value);
    main.querySelector('#review-results').innerHTML = reviewRows();
  }
});
document.addEventListener('click', (ev) => {
  if (ev.target.closest('[data-score-rule]')) {
    const rules = main.querySelector('#score-rules');
    rules.open = true;
    rules.querySelector('summary').focus({ preventScroll: true });
    rules.scrollIntoView({ block: 'start', behavior: 'instant' });
    return;
  }
  const clear = ev.target.closest('[data-clear-review]');
  if (!clear) return;
  const input = document.getElementById(clear.dataset.clearReview);
  if (input && input.id === 'review-search') {
    for (const el of main.querySelectorAll('[data-review-filter]')) {
      el.value = '';
      studioWrite(el.dataset.reviewFilter, '');
    }
  }
  if (input && input.id === 'score-search') {
    studioWrite('scoreBand', '');
    document.getElementById('score-band').value = '';
  }
  if (input) {
    input.value = '';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.focus();
  }
});
function filmScoreEntry(clip) {
  const record = window.SCORE_DATA.models.find((m) => m.seconds === clip.seconds);
  return record
    ? `<div class="score-hub"><p><b>${e(record.name)}</b> · 原卡综合分 ${record.total} / 100</p>${href(scoreRoute([record]), '查看这把样椅的六维图', 'btn')}</div>`
    : '';
}
function compareScoreEntry(items) {
  const models = items.map(scoreFor).filter(Boolean);
  if (!models.length) return '';
  return `<section class="score-hub"><p>已选 ${items.length} 款中，有 ${models.length} 款可回看对应型号的原片评分。</p>${href(scoreRoute(models), models.length > 1 ? '叠加已选样椅的六维图' : '查看已选样椅的六维图', 'btn')}</section>`;
}
const catalogFeatureLabels = {
  '': '全部特征',
  scored: '有原片评分卡',
  armless: '无扶手配置',
  sliding: '已知可调座深',
  fixed: '公布单一座深',
  unknown: '座深范围待核',
};
function catalogFeatureSelect() {
  return (
    '<label class="catalog-feature">试坐特征 <select id="catalog-feature">' +
    Object.entries(catalogFeatureLabels)
      .map(
        ([k, v]) =>
          `<option value="${k}" ${k === (state.feature || '') ? 'selected' : ''}>${v}</option>`,
      )
      .join('') +
    '</select></label>'
  );
}
function matchesCatalogFeature(c, feature) {
  switch (feature) {
    case 'scored':
      return Boolean(scoreFor(c));
    case 'armless':
      return c.armFree === true;
    case 'sliding':
      return c.depth && c.depth[1] > c.depth[0];
    case 'fixed':
      return c.depth && c.depth[1] === c.depth[0];
    case 'unknown':
      return !c.depth;
    default:
      return true;
  }
}
document.addEventListener('change', (ev) => {
  if (ev.target.dataset.reviewFilter) {
    studioWrite(ev.target.dataset.reviewFilter, ev.target.value);
    main.querySelector('#review-results').innerHTML = reviewRows();
    return;
  }
  if (ev.target.id !== 'catalog-feature') return;
  state.feature = ev.target.value;
  state.view = 'candidate';
  persist();
  main.querySelector('#catalog-results').innerHTML = resultList();
});
function sampleNotes(models) {
  return (
    '<div class="sample-notes">' +
    models
      .map(
        (m) =>
          `<div><b>${e(scoreTitle(m))}</b><p>${e(m.fit)}</p><p>${e(m.limit)}</p>${m.familyCatalogId && get(m.familyCatalogId) ? `<p>${href('detail/' + m.familyCatalogId, '查看同系列在售配置', 'score-link')} · ${e(m.familyMatch)}</p>` : ''}</div>`,
      )
      .join('') +
    '</div>'
  );
}

function reviewSearchText(value) {
  return String(value || '')
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\s·+—–-]/g, '');
}
function scoreBandSelect() {
  const band = studioRead('scoreBand', '');
  return (
    '<label class="catalog-feature">原片价位 <select id="score-band"><option value="">全部价位</option>' +
    [...new Set(window.SCORE_DATA.models.map((m) => m.band))]
      .map((b) => `<option ${b === band ? 'selected' : ''}>${e(b)}</option>`)
      .join('') +
    '</select></label>'
  );
}
function catalogScoreMatches() {
  const query = reviewSearchText(state.query);
  if (!query)
    return (
      '<p class="score-catalog-note">也可按片中型号浏览 ' +
      href('scores', window.SCORE_DATA.models.length + ' 把样椅的原片评分', 'score-link') +
      '。</p>'
    );
  const related = window.SCORE_DATA.models.filter((m) =>
    reviewSearchText(scoreTitle(m)).includes(query),
  );
  if (!related.length) return '';
  return (
    '<aside class="catalog-score-hits"><strong>相关原片样椅 · ' +
    related.length +
    ' 把</strong><div>' +
    related
      .map((m) => href(scoreRoute([m]), e(scoreTitle(m)) + ' · ' + m.total + ' 分', 'score-link'))
      .join('') +
    '</div><p>这些样椅沿用录制时的配置。上方目录单独列出已核对的国内在售版本。</p></aside>'
  );
}

function relatedReviews(r) {
  const others = reviewRecords().filter(
    (item) =>
      item !== r &&
      item.sourceId !== r.sourceId &&
      reviewSearchText(item.brand + item.model) === reviewSearchText(r.brand + r.model),
  );
  if (!others.length) return '';
  return (
    '<section class="review-cross"><h3>其他作者对同名样椅的实测</h3>' +
    others
      .map((item) =>
        href(
          'reviews/' + item.id,
          e(
            reviewSource(item).publisher +
              ' · ' +
              reviewSource(item).published +
              ' · ' +
              item.version,
          ),
          'score-link',
        ),
      )
      .join(' ') +
    '</section>'
  );
}

function metricKind(m) {
  if (/评分|总评/.test(m.type)) return 'score';
  if (/实测|计时/.test(m.type)) return 'measured';
  if (/卡列/.test(m.type)) return 'listed';
  return 'condition';
}
function reviewFilters() {
  const years = [...new Set(reviewRecords().map((r) => reviewSource(r).published.slice(0, 4)))];
  const groups = [
    ['reviewYear', '资料年份', [['', '全部年份'], ...years.map((y) => [y, y + ' 年'])]],
    [
      'reviewKind',
      '数据类型',
      [
        ['', '全部类型'],
        ['score', '作者评分'],
        ['measured', '实测与计时'],
        ['listed', '卡列参数'],
        ['condition', '试用条件与估时'],
      ],
    ],
  ];
  return groups
    .map(
      ([id, label, opts]) =>
        `<label class="catalog-feature">${label}<select data-review-filter="${id}">${opts.map(([k, v]) => `<option value="${e(k)}" ${studioRead(id, '') === k ? 'selected' : ''}>${e(v)}</option>`).join('')}</select></label>`,
    )
    .join('');
}
