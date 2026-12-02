'use strict';

// Research groups retain the same names and order across full and linked views.
const libraryGroups = [
  { id: 'fit', label: '工位与试坐', kinds: ['职业人体工学指引'] },
  { id: 'studies', label: '研究结论', kinds: ['同行评议研究'] },
  { id: 'standards', label: '标准与售后', kinds: ['中国国家标准', '中国法规'] },
];

const clipContext = {
  86: { split: '试坐可以', ref: 'shared' },
  104: { split: '试坐时', ref: 'back-fit' },
  165: { split: '用自己的', ref: 'back-fit' },
  878: { ref: 'seat-height' },
  893: { ref: 'seat-depth' },
  934: { ref: 'desk-fit' },
  1006: { ref: 'arm-fit' },
  1124: { split: '实际试坐', ref: 'back-fit' },
  1605: { split: '到店可', ref: 'seat-depth' },
  3192: { split: '把扶手', ref: 'arm-fit' },
  4810: { split: '试这款', ref: 'back-fit' },
  2493: { ref: 'seat-depth' },
  4185: { ref: 'arm-fit' },
  5860: { ref: 'seat-height' },
  8805: { ref: 'back-fit' },
  7390: { split: '调好坐垫', ref: 'material' },
};

// Additional moments checked on the same publicly playable copy by the video editor.
const libraryExtraClips = [
  {
    title: '较矮的使用者，先检查最低位置',
    seconds: 878,
    kind: '选购方法',
    note: '作者演示较矮使用者试头枕时应看它能降到哪里。随后还检查坐到底时，脚掌能否踏实地面。',
    also: { seconds: 889, label: '检查脚掌支撑' },
    trial: '穿常用鞋、靠住椅背。先让脚踩稳，再确认头枕不会将后脑向前推。',
  },
  {
    title: '较高的使用者，要试哪几项范围？',
    seconds: 893,
    kind: '选购方法',
    note: '作者以较高的使用者为例，检查靠背升降、座深、头枕高度和座高。',
    trial: '调到你坐得稳的位置，再看这几项能否同时满足。头枕碰得到时，背部也应该还靠得住。',
  },
  {
    title: '进得了桌，后仰时还会撞桌吗？',
    seconds: 934,
    kind: '选购方法',
    note: '作者用桌沿演示扶手进入桌下，再展示联动扶手随后仰上翘可能发生干涉。',
    trial: '在工作座高靠近桌边，先看扶手能否通过，再缓慢小幅后仰观察余量。',
  },
  {
    title: '扶手调好以后，能和桌面衔接吗？',
    seconds: 1006,
    kind: '选购方法',
    note: '作者先谈扶手的升降行程，随后示范扶手与桌面的衔接。',
    also: { seconds: 1010, label: '对齐桌面' },
    trial: '量工作座高下的扶手顶，先试能否顺畅用键鼠，再另试椅子能否收进桌底。',
  },
];

function libraryClips() {
  const clips = new Map(libraryExtraClips.map((clip) => [clip.seconds, clip]));
  [...V.observations, ...(V.moreExamples || [])].forEach((clip) => clips.set(clip.seconds, clip));
  return Array.from(clips.values()).sort((a, b) => a.seconds - b.seconds);
}
const filmDuration = 2 * 3600 + 42 * 60 + 1;
const issueGroups = [{ id: 'all', label: '全部问题' }, ...libraryGroups];
const methodShort = {
  86: '从哪里开始试坐',
  104: '靠背接触位置',
  165: '后仰与回正',
  878: '较矮使用者',
  893: '较高使用者',
  934: '扶手与桌沿',
  1006: '扶手衔接桌面',
  1124: '腰托随动',
};
let questionQuery = '';
let sourceReturnRoute = 'sources';
try {
  questionQuery = sessionStorage.getItem('chair-library-query') || '';
  const savedRoute = sessionStorage.getItem('chair-library-index');
  if (
    ['sources', 'sources/all', 'sources/fit', 'sources/studies', 'sources/standards'].includes(
      savedRoute,
    )
  )
    sourceReturnRoute = savedRoute;
} catch {}

function libNav(active) {
  return `<nav class="lib-tabs" aria-label="评测与依据栏目">
    <a href="#scores" ${active === 'scores' ? 'aria-current="page"' : ''}>${ic('sliders', 16)}六维评分</a>
    <a href="#reviews" ${active === 'reviews' ? 'aria-current="page"' : ''}>${ic('file', 16)}近期实测</a>
    <a href="#video" ${active === 'video' ? 'aria-current="page"' : ''}>${ic('play', 16)}原片索引</a>
    <a href="#sources" ${active === 'sources' ? 'aria-current="page"' : ''}>${ic('bookopen', 16)}研究与标准</a></nav>`;
}

function libraryJump(id, selector) {
  if (!id || returnSpots.get(route())) return;
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      if (route().split('/')[1] !== id) return;
      const element = main.querySelector(selector);
      if (!element) return;
      element.focus({ preventScroll: true });
      if (
        element.getBoundingClientRect().bottom > window.innerHeight ||
        element.getBoundingClientRect().top < 0
      ) {
        element.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
    }),
  );
}

function libraryClipSummary(clip) {
  const context = clipContext[clip.seconds] || {};
  const split = context.split ? clip.note.indexOf(context.split) : -1;
  return {
    observation: split < 0 || clip.trial ? clip.note : clip.note.slice(0, split),
    trial: clip.trial || (split >= 0 ? clip.note.slice(split) : ''),
    ref: E.find((item) => item.id === context.ref),
  };
}

function filmGroups() {
  const methods = {
    id: 'methods',
    label: '选购方法',
    chapter: V.chapters.find((ch) => ch.seconds === 69),
  };
  const priceGroups = V.chapters
    .filter((ch) => ch.seconds >= 1567 && ch.seconds < 9579)
    .map((chapter, i) => ({ id: 'budget-' + (i + 1), label: chapter.title, chapter }));
  return [methods, ...priceGroups];
}

function filmTimeline(clip) {
  const position = (100 * clip.seconds) / filmDuration;
  const cuts = V.chapters
    .slice(1)
    .map(
      (ch) => `<i style="left:${(100 * ch.seconds) / filmDuration}%" title="${e(ch.title)}"></i>`,
    )
    .join('');
  return `<div class="lib-timeline" aria-label="当前片段在全片中的位置"><div class="lib-clock-labels"><span>00:00:00</span><strong>选段 ${e(timestamp(clip.seconds))}</strong><span>02:42:01</span></div>
    <div class="lib-spool" aria-hidden="true"><span style="width:${position}%"></span>${cuts}<b style="left:${position}%"></b></div></div>`;
}

function filmCueLinks(clips, active) {
  return `<nav class="lib-cues" aria-label="本主题片段">${clips
    .map(
      (c) => `<a href="#video/${c.seconds}" ${c === active ? 'aria-current="true"' : ''}>
    <time>${e(timestamp(c.seconds))}</time><span>${e(methodShort[c.seconds] || c.title)}</span></a>`,
    )
    .join('')}</nav>`;
}

function filmChapterList() {
  return `<details class="lib-chapter-index"><summary>原片章节表 <span>${V.chapters.length} 章</span></summary><ol>${V.chapters
    .map(
      (ch) => `<li>
    <a href="${e(videoLink(ch.seconds))}" target="_blank" rel="noopener noreferrer"><time>${e(ch.time)}</time>${e(ch.title)} ${ic('ext', 12)}</a></li>`,
    )
    .join('')}</ol>
    ${V.chapterUrl ? ext(V.chapterUrl, 'B 站章节记录') : ''}</details>`;
}

function filmFigure(clip, product, reference) {
  const src = product && typeof plateSrc === 'function' ? plateSrc(product) : '';
  if (src) {
    return `<figure class="lib-film-figure"><img src="${e(src)}" alt="${e(product.name)}的结构绘图"><figcaption>${e(product.name)} · 型号结构图</figcaption></figure>`;
  }
  if (clip.kind !== '选购方法') return '';
  const ref = reference?.id || '';
  const target = {
    'seat-height': [164, 108],
    'seat-depth': [175, 104],
    'desk-fit': [168, 70],
    'arm-fit': [159, 72],
    'back-fit': [105, 81],
  }[ref];
  const marks = target
    ? [target]
    : [
        [105, 81],
        [159, 72],
        [175, 104],
      ];
  const points = marks
    .map(
      ([x, y]) =>
        `<circle cx="${x}" cy="${y}" r="6" fill="#f6e1be" stroke="#a6452a" stroke-width="2.5"/>`,
    )
    .join('');
  const desc = target ? reference.topic : '靠背、座面与调节机构';
  return `<figure class="lib-film-figure lib-diagram"><svg viewBox="0 0 260 175" role="img" aria-label="通用办公椅示意，标出了${e(desc)}">
    <g fill="none" stroke="#939086" stroke-width=".7"><path d="M24 145h210M24 104h210M104 18v127M181 30v115" stroke-dasharray="3 4"/></g>
    <g fill="none" stroke="#2c2b27" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
    <path d="M91 34q19 17 18 40l1 17q-2 10 7 17l-5 4q-15-5-15-19l1-17q1-19-13-34Z" fill="#b9b5a7"/>
    <path d="M108 102q12 3 26 1l41-3q11 0 10 5t-9 7h-49q-14 0-19-4Z" fill="#ded8c8"/>
    <path d="M119 112q6 7 19 7h13l7-7m-20 7v15m7-16v16m-3-1-25 9m25-9 28 8m-28-8-4 12M144 102v-21q1-7 8-7h18v-5h-21q-10 0-11 12v22"/>
    <circle cx="115" cy="145" r="3"/><circle cx="172" cy="145" r="3"/><circle cx="138" cy="148" r="3"/></g>${points}</svg>
    <figcaption>${e(desc)} · 部位示意</figcaption></figure>`;
}

function clipStage(clip, cues) {
  const { observation, trial, ref } = libraryClipSummary(clip);
  const product = C.find((c) => c.videoAt === clip.seconds);
  const illustration = filmFigure(clip, product, ref);
  const index = cues.indexOf(clip);
  function neighbor(next, label) {
    return next
      ? href('video/' + next.seconds, label + ' · ' + e(methodShort[next.seconds] || next.title))
      : '<span></span>';
  }
  return `<article class="lib-stage" data-lib-id="${clip.seconds}">
    <div class="lib-stage-core ${illustration ? 'with-figure' : ''}">
      <div class="lib-stage-title"><span class="lib-kicker">${clip.kind === '选购方法' ? '原片选购方法' : '片中样椅 / ' + e(clip.kind)}</span>
      <h2 tabindex="-1" class="lib-focus-title">${e(clip.title)}</h2>
      <a class="lib-time-button" href="${e(videoLink(clip.seconds))}" target="_blank" rel="noopener noreferrer">${ic('play', 17)}播放这一段 <time>${timestamp(clip.seconds)}</time></a></div>
      ${illustration}</div>
    <div class="lib-notes"><section><h3>原片观察</h3><p>${e(observation)}</p>${clip.also ? ext(videoLink(clip.also.seconds), timestamp(clip.also.seconds) + ' · ' + clip.also.label) : ''}</section>
      <section><h3>到店试什么</h3><p>${e(trial)}</p>${ref ? href('sources/' + ref.id, '查依据 · ' + e(ref.topic), 'lib-related') : ''}</section></div>
    ${
      product
        ? href(
            'detail/' + product.id,
            ic('file', 15) + '查看产品资料 · ' + e(product.name),
            'lib-product',
          )
        : clip.kind === '选购方法'
          ? ''
          : '<p class="lib-availability">当前只核实了片中样椅，在售版本待确认。</p>'
    }
    <nav class="lib-adjacent" aria-label="前后片段">${neighbor(cues[index - 1], '上一段')}<small>${index + 1} / ${cues.length}</small>${neighbor(cues[index + 1], '下一段')}</nav>
    </article>`;
}

function videoPage(id) {
  const clips = libraryClips(),
    groups = filmGroups();
  const exact = clips.find((c) => String(c.seconds) === id);
  const group =
    groups.find((g) =>
      exact ? g.label === exact.kind : g.id === id || String(g.chapter?.seconds) === id,
    ) || groups[0];
  const cues = clips.filter((c) => c.kind === group.label);
  const active = exact || cues[0];
  if (exact) libraryJump(id, '.lib-focus-title');
  return `<div class="lib-page lib-film">${libNav('video')}
    <header class="lib-mast"><div><h1>原片时间索引</h1><p>雨哥椅子评测 <i>／</i> ${clips.filter((c) => c.kind === '选购方法').length} 段选购方法 · ${clips.filter((c) => c.kind !== '选购方法').length} 把有试坐笔记的样椅 · ${href('scores', window.SCORE_DATA.models.length + ' 把原片评分卡', 'score-link')}</p></div>
      <div class="lib-duration"><span>原片总时长</span><strong>02:42:01</strong></div></header>
    <section class="lib-editbench" aria-label="原片片段索引">${filmTimeline(active)}
      <nav class="lib-track-tabs" aria-label="按方法或原片价位查找">${groups.map((g) => `<a href="#video/${g.id}" ${g === group ? 'aria-current="true"' : ''}>${e(g.label)}</a>`).join('')}</nav>
      <div class="lib-bench-body"><aside class="lib-cue-index"><div class="lib-index-head"><h2>片段选择</h2><span>${cues.length} 段</span></div>${filmCueLinks(cues, active)}
      ${group.chapter ? ext(videoLink(group.chapter.seconds), '本章起点 ' + timestamp(group.chapter.seconds)) : ''}</aside>
      ${clipStage(active, cues)}</div></section>${filmScoreEntry(active)}
    ${group.id === 'methods' ? '' : '<p class="lib-band-note">分档沿用原片。样椅体验对应片中配置，购买前请核对国内在售版本及当日价格。</p>'}
    <div class="lib-film-extras">${filmChapterList()}<details class="lib-verification"><summary>来源与核验范围</summary>
      <p>《${e(V.title)}》 · ${e(V.author)}</p><p>${e(V.description)}</p><p>${e(V.access)}</p>${ext(V.url, '打开作者原片')}</details></div>
    </div>`;
}

function evidenceMatches(record, query) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const haystack = [
    record.topic,
    record.title,
    record.claim,
    record.scope,
    record.source,
    record.limit,
    record.location,
    record.kind,
  ]
    .join(' ')
    .toLowerCase();
  return words.every((word) => haystack.includes(word));
}

function evidenceSummary(record) {
  const brief = {
    'seat-height': '穿常用鞋坐实，确认双脚有支撑，大腿下方没有被椅面顶住。',
    'seat-depth': '背部靠实后，试着在座沿和小腿之间留出约一拳，再检查大腿是否得到承托。',
    'desk-fit': '桌下净高决定腿和扶手是否会碰撞。坐好以后，再看肩膀能否放松地打字。',
    'arm-fit': '先让上臂贴近身体调扶手，再推到常用位置，试能否靠近桌边。',
    'back-fit': '先找腰部的支撑位置，再试后仰与回正。最大仰角和阻力范围要分别看。',
    material: '向前伏案时试坐面会不会滑。座沿压感与透气感要穿日常衣物体验。',
    shared: '两位使用者分别调座高和座深，确认各自都能恢复适合工作的设置。',
    'study-training': '新椅加培训组的工作日不适增长较少。按地点分组，单独换椅的作用仍未知。',
    'study-workers': '5 项研究都报告不适下降，但 3 项来自服装厂，人群和结局差异较大。',
    'study-office': '办公室的 14 项研究对腰痛和不适的结果方向不一，综合证据质量低至很低。',
    'size-method': '标准分别定义了从靠背基准线量起的座位深度，以及座面中央区域的前后跨度。',
    standard: '结构安全标准涉及可接触边角、零件连接和驱动机构夹点，报告须与所购型号相符。',
    returns: '先核对是否适用网购七日无理由退货，再查大件运费由谁承担。',
    'trial-return': '网购合理调试有适用条件。若想在家连续试坐，先确认拆装、退运与商品完好要求。',
  };
  return brief[record.id] || record.claim;
}

function sourceGroupRecords(id) {
  const group = libraryGroups.find((g) => g.id === id);
  return group ? E.filter((r) => group.kinds.includes(r.kind)) : E;
}

function sourceCards(records, query) {
  const found = records.filter((record) => evidenceMatches(record, query));
  return {
    count: found.length,
    html: found.length
      ? found
          .map(
            (record) => `<a class="lib-question" href="#sources/${e(record.id)}">
      <span class="lib-card-meta">${e(record.kind)}<i></i>${e(record.topic)}</span>
      <h3>${e(record.title)}</h3><p>${e(evidenceSummary(record))}</p>
      <span class="lib-question-open">查看依据 ${ic('bookopen', 14)}</span></a>`,
          )
          .join('')
      : '<div class="lib-no-result"><h3>没有找到相关问题</h3><p>可以尝试“座深”“腰靠”“运费”等关键词。</p><button type="button" data-lib-clear>清空搜索词</button></div>',
  };
}

function evidenceDetail(record) {
  const related = (record.related || []).map((link) => ext(link.url, link.label)).join('');
  const currentGroup = libraryGroups.find((g) => g.kinds.includes(record.kind));
  const siblingRecords = E.filter(
    (item) => item !== record && currentGroup?.kinds.includes(item.kind),
  ).slice(0, 4);
  libraryJump(record.id, '.lib-evidence summary');
  return `<div class="lib-page">${libNav('sources')}
    <div class="lib-return">${href(sourceReturnRoute, ic('back', 15) + '返回问题索引')}<span>${e(currentGroup?.label || record.kind)}</span></div>
    <div class="lib-dossier"><article><header class="lib-dossier-title"><p class="lib-kicker">${e(record.kind)} / ${e(record.topic)}</p><h1>${e(record.title)}</h1></header>
    <details open class="lib-evidence" data-lib-id="${e(record.id)}"><summary>证据与适用条件 <span></span></summary>
      <p class="lib-lead">${e(record.claim)}</p><dl class="lib-facts"><dt>适用对象</dt><dd>${e(record.scope)}</dd><dt>判断边界</dt><dd>${e(record.limit)}</dd></dl>
      <div class="lib-reference"><h2>原文位置</h2><strong>${e(record.source)}</strong><p>${e(record.location)}</p><div>${ext(record.url, '查看原文')}${related}</div></div>
    </details></article><aside><h2>相关问题</h2>${siblingRecords.map((item) => href('sources/' + item.id, e(item.title))).join('')}${href('kit', ic('book', 15) + '打开试坐夹', 'lib-kit-link')}</aside></div></div>`;
}

function sourcesPage(id) {
  const record = E.find((item) => item.id === id);
  if (record) return evidenceDetail(record);
  const groupId = issueGroups.some((g) => g.id === id) ? id : 'all';
  sourceReturnRoute = groupId === 'all' ? 'sources' : 'sources/' + groupId;
  try {
    sessionStorage.setItem('chair-library-index', sourceReturnRoute);
  } catch {}
  const view = sourceCards(sourceGroupRecords(groupId), questionQuery);
  return `<div class="lib-page lib-research" data-lib-group="${groupId}">${libNav('sources')}
    <header class="lib-mast"><div><h1>选椅问题索引</h1><p>按工位、研究结论或售后条款，查到可核对的原文。</p></div>
      <div class="lib-source-count"><strong>${E.length}</strong><span>条证据</span></div></header>
    <div class="lib-source-tools"><nav class="lib-filter" aria-label="按问题类型浏览">${issueGroups.map((g) => `<a href="#${g.id === 'all' ? 'sources' : 'sources/' + g.id}" ${g.id === groupId ? 'aria-current="true"' : ''}>${e(g.label)} <small>${sourceGroupRecords(g.id).length}</small></a>`).join('')}</nav>
    <label class="lib-search">${ic('search', 17)}<input type="search" id="lib-question-search" aria-label="查找当前分类的问题、出处或关键词" placeholder="查问题或关键词" value="${e(questionQuery)}"></label></div>
    <div class="lib-list-caption" aria-live="polite"><span id="lib-question-count">${view.count} 个问题</span><span>职业指引 · 同行评议 · 标准与法规</span></div>
    <section class="lib-question-grid" aria-label="研究问题">${view.html}</section>
    <div class="lib-bottom"><span>想先看实际样椅？</span>${href('video', ic('play', 15) + '查阅雨哥原片片段')}</div></div>`;
}

function updateQuestions(input) {
  const page = input.closest('.lib-research');
  if (!page) return;
  questionQuery = input.value;
  try {
    sessionStorage.setItem('chair-library-query', questionQuery);
  } catch {}
  const view = sourceCards(sourceGroupRecords(page.dataset.libGroup), questionQuery);
  page.querySelector('.lib-question-grid').innerHTML = view.html;
  page.querySelector('#lib-question-count').textContent = view.count + ' 个问题';
}

document.addEventListener('input', (event) => {
  if (event.target.id === 'lib-question-search' && !event.isComposing)
    updateQuestions(event.target);
});
document.addEventListener('compositionend', (event) => {
  if (event.target.id === 'lib-question-search') updateQuestions(event.target);
});
document.addEventListener(
  'error',
  (event) => {
    const figure = event.target.closest?.('.lib-film-figure');
    if (figure && event.target.tagName === 'IMG') {
      figure.closest('.lib-stage-core').classList.remove('with-figure');
      figure.remove();
    }
  },
  true,
);
document.addEventListener('click', (event) => {
  if (!event.target.closest('[data-lib-clear]')) return;
  const input = document.getElementById('lib-question-search');
  if (input) {
    input.value = '';
    updateQuestions(input);
    input.focus();
  }
});
