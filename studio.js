'use strict';
const exhibitIds = ['ergonor-e2-pro', 'flintan', 'hattefjall', 'tank'];
const studies = {
  'ergonor-e2-pro': {
    title: '金豪',
    code: 'E2 Pro',
    sub: '银白网 · 座背联动前倾',
    highlight: '座面张力',
    summary: '独立腰枕与上背分段承托，网布座盘可调张力。前倾时，把座深和膝后余量一起试。',
    seat: '网面中央的承托',
    f: { seat: [47, 57], back: [53, 29], arms: [81, 43] },
  },
  flintan: {
    title: '福通',
    code: 'FLINTAN',
    sub: '黑色 · 无扶手单椅',
    highlight: '无扶手座面',
    summary: '窄边网背、海绵坐垫和无扶手构成这版福通。收进桌下时，还要看五星脚的横向余量。',
    seat: '包布海绵座面',
    f: { seat: [48, 51], back: [63, 25], arms: [78, 49] },
  },
  hattefjall: {
    title: '哈德夫耶尔',
    code: 'HATTEFJÄLL',
    sub: '米黄织物 · 白色框架',
    highlight: '包覆座边',
    summary: '卵形布面靠背与上翘的座壳分开调节。靠实后试试座沿包覆感，再调整靠背高度。',
    seat: '上翘的织物座边',
    f: { seat: [48, 52], back: [58, 22], arms: [84, 38] },
  },
  tank: {
    title: '坦克',
    code: 'Tank XXL',
    sub: '经典黑 · XXL 人造革',
    highlight: '宽座垫',
    summary: '一体高背、包覆侧翼与厚坐垫构成 XXL 轮廓。先对照宽 80 cm 的底座，再量扶手与桌底。',
    seat: '厚坐垫与侧翼',
    f: { seat: [54, 56], back: [43, 28], arms: [36, 49] },
  },
};
const studyRatio = { 'ergonor-e2-pro': 0.5535, flintan: 0.589, hattefjall: 0.6, tank: 0.601 };
const tankCaption = '直立构造插画，省略独立头垫和腰垫。配件与安装角度请核对同货号产品资料。';
const partNames = { whole: '整椅', seat: '座面', back: '靠背', arms: '扶手' };
const shortNames = {
  flintan: '福通',
  markus: '马库斯',
  jarvfjallet: '耶勒乌弗亚列特',
  hattefjall: '哈德夫耶尔',
  gronfjall: '格瑞菲亚',
  tank: '坦克 XXL',
  s300: 'Doro S300',
  destrier: '银翼 Destrier',
  'ergonor-e2-pro': '金豪 E2 Pro',
  'enova-2': '乐享派 2 代',
  'hbada-p2-ultra': 'P2 Ultra 二代',
  'hbada-e3-pro': 'E3 Pro 五代',
};
function studioRead(key, fallback) {
  try {
    return JSON.parse(sessionStorage.getItem('chair-studio-' + key)) ?? fallback;
  } catch {
    return fallback;
  }
}
function studioWrite(key, value) {
  try {
    sessionStorage.setItem('chair-studio-' + key, JSON.stringify(value));
  } catch {}
}
function plateSrc(c) {
  return studies[c.id]
    ? 'assets/studies/' + c.id + '.webp'
    : window.ART?.[c.id]?.whole || 'assets/plates/' + c.id + '.webp';
}
function modelArt(c, cls = '', alt = '') {
  return `<img class="${cls}" src="${e(plateSrc(c))}" alt="${e(alt)}" draggable="false">`;
}
function materialTitle(c) {
  if (studies[c.id]) return studies[c.id].sub;
  return c.version;
}
function partInfo(c, key) {
  const sample = studies[c.id],
    known = window.ART?.[c.id];
  const info = {
    whole: {
      title: known?.componentStudy ? '版本规格图解' : '整椅构造',
      description: c.features[0] || c.notes,
      measure: '整椅宽度',
      v: c.width != null ? c.width + ' cm' : '待实量',
      trial: c.notes,
      src: 'size-method',
    },
    seat: {
      title: sample?.seat || '座面结构',
      description: c.material,
      measure: '座深',
      v: range(c.depth),
      trial: '臀部靠实椅背，量实际支撑处到座前沿的距离，确认膝窝仍有余量。',
      src: 'seat-depth',
    },
    back: {
      title: c.id === 'tank' ? '高背侧翼与背壳' : '靠背与腰撑',
      description:
        c.id === 'tank'
          ? '此处观察靠背外形。独立头垫、腰垫的安装和腰撑调节请对照同货号资料。' + c.lumbar
          : c.lumbar,
      measure: '座高范围',
      v: range(c.seatH),
      trial: '坐到平时打字的位置，再靠回椅背。比较换姿势前后腰部的支撑位置和压力。',
      src: 'back-fit',
    },
    arms: {
      title: c.armFree ? '无扶手的桌边净空' : '扶手与桌边',
      description: c.arms,
      measure: c.armFree ? '此货号扶手' : '最低离地高度',
      v: c.armFree ? '无扶手' : c.armMin != null ? c.armMin + ' cm' : '待实量',
      trial: c.armFree
        ? '将椅子推到惯用距离，检查桌面能否轻托前臂，再量底座和桌腿间的余量。'
        : '先调到工作座高，量地面到扶手顶。靠近桌边，再慢慢后仰检查是否碰桌。',
      src: 'arm-fit',
    },
  }[key];
  return { ...info, point: sample?.f?.[key] || known?.focus?.[key] || [50, 50] };
}
function closeFrame(c, key, cls = '') {
  const info = partInfo(c, key);
  if (c.armFree && key === 'arms')
    return (
      '<div class="macro clearance-view ' +
      cls +
      '" aria-hidden="true"><svg viewBox="0 0 160 160" fill="none"><path d="M93 53h50v6H96v75" stroke="#654d35" stroke-width="4"/><path d="M43 46q-4 20 4 31l24 1q11 0 12 4-22 5-38-1-9-24-7-35z" fill="#42443c" stroke="#272c25" stroke-width="2"/><path d="M61 85v28m-17 9 17-9 16 8m-17-8 1 12" stroke="#323b32" stroke-width="3"/><path d="M53 66h48m-6-5 7 5-7 5" stroke="#a94d2d" stroke-width="2.5" stroke-dasharray="3 2"/></svg></div>'
    );
  const close = studies[c.id] ? null : window.ART?.[c.id]?.close?.[key];
  const fallback = `<img src="${e(plateSrc(c))}" alt="" style="--point-x:${info.point[0]}%;--point-y:${info.point[1]}%">`;
  return `<div class="macro ${cls}" aria-hidden="true">${close ? `<img class="dedicated" src="${e(close)}" alt="">` : fallback}</div>`;
}
function partButtons(c, key, context, all = false) {
  return `<div class="part-keys" role="group" aria-label="${context === 'hero' ? '首页观察部位' : '部件检视'}">${(all ? ['whole', 'seat', 'back', 'arms'] : ['seat', 'back', 'arms']).map((k) => `<button type="button" data-part="${k}" data-context="${context}" aria-pressed="${k === key}">${k === 'arms' && c.armFree ? '无扶手位' : k === 'whole' && window.ART?.[c.id]?.componentStudy ? '规格图' : partNames[k]}</button>`).join('')}</div>`;
}
function galleryState() {
  const saved = studioRead('gallery', {});
  return {
    id: exhibitIds.includes(saved.id) ? saved.id : exhibitIds[0],
    part: ['seat', 'back', 'arms'].includes(saved.part) ? saved.part : 'seat',
  };
}
function galleryStage(c, part) {
  const desc = studies[c.id],
    info = partInfo(c, part);
  return `<section class="gallery-stage" data-model="${c.id}" aria-label="在展型号"><div class="stage-grid"></div><div class="stage-copy"><div class="stage-kicker"><i></i>座椅设计展柜 <span>/ ${String(exhibitIds.indexOf(c.id) + 1).padStart(2, '0')} OF 04</span></div>
 <p class="maker">${e(c.brand)}</p><h1><span>${e(desc.title)}</span><em>${e(desc.code)}</em></h1>
 <div class="variant">${e(desc.sub)}</div><p class="stage-intro">${e(desc.summary)}</p>
 <div class="stage-actions"><a class="btn inspect" data-carry="${part}" href="#detail/${c.id}">${ic('fit', 17)}检视这把椅子</a>${scoreFor(c) ? href(scoreRoute([scoreFor(c)]), '看这把的六维分', 'underlight') : href('fit', '按工位条件选椅', 'underlight')}</div>
 <div class="spec-ledger"><div><small>座高范围</small><b>${range(c.seatH)}</b></div><div><small>大陆标示价</small><b>${cash(c.price)}</b></div></div></div><div class="stage-object"><div class="orbit"></div><div class="object-wrap" style="--art-ratio:${studyRatio[c.id]}">${modelArt(c, 'hero-chair', c.name + ' 原创结构插画')}<button class="locator" data-act="inspectMarker" data-id="${c.id}" data-to-inspect="${c.id}" data-focus-part="${part}" aria-label="检视${e(c.name + info.title)}" style="left:${info.point[0]}%;top:${info.point[1]}%"><span>+</span></button></div><span class="object-credit">${c.id === 'tank' ? '直立构造插画 · 省略独立头垫、腰垫' : '原创结构插画'}</span></div>
 <aside class="optics"><span class="optic-label">材料与部件 <span>DETAIL VIEW</span></span><div class="lens">${closeFrame(c, part)}</div><div class="lens-title">${e(info.title)}</div>${partButtons(c, part, 'hero')}<div class="lens-metric"><small>${info.measure}</small><strong>${e(info.v)}</strong></div></aside></section>`;
}
function galleryRail(id) {
  return `<div class="exhibit-rail" role="group" aria-label="选择在展椅型，可用左右方向键切换">${exhibitIds
    .map((key, i) => {
      const c = get(key);
      return `<button data-exhibit="${key}" aria-pressed="${key === id}"><span class="rail-no">${String(i + 1).padStart(2, '0')}</span>${modelArt(c, 'rail-art')}<span class="rail-text"><strong>${e(shortNames[key])}</strong><small>${e(studies[key].highlight)}</small></span></button>`;
    })
    .join('')}</div>`;
}
function homePage() {
  const saved = galleryState();
  return `<div class="gallery" id="gallery">${galleryStage(get(saved.id), saved.part)}${galleryRail(saved.id)}<button type="button" class="gallery-tour" data-gallery-tour aria-pressed="false"><i aria-hidden="true"></i><span>播放展柜</span></button></div>
 <section class="browse-ledger"><header><div class="overline">MODEL DIRECTORY</div><h2>在售椅型档案</h2></header><div class="ledger-nav"><button data-act="homeBand" data-id="1">千元以内</button><button data-act="homeBand" data-id="2">1,000–2,000 元</button><button data-act="homeBand" data-id="3">2,000–3,000 元</button><button data-act="homeBand" data-id="4">3,000 元以上</button>${href('catalog', '大陆目录 · ' + C.filter(c=>!c.atlasOnly).length + ' 款', 'textlink')}</div><div class="home-samples">${[
   'markus',
   's300',
   'destrier',
   'gronfjall',
 ]
   .map((id) => {
     const c = get(id);
     return `<a href="#detail/${id}"><div class="sample-figure">${modelArt(c)}</div><div><small>${e(c.brand)}</small><h3>${e(shortNames[id])}</h3><p>${e(c.features[0])}</p></div></a>`;
   })
   .join('')}</div></section>
 <div class="score-hub"><div><h2>图鉴评分与近期实测</h2></div><nav>${href('atlas', '看 '+window.ATLAS_RECORDS.length+' 款本站评分', 'btn primary')}${href('scores', '原片六维图', 'btn')}${href('reviews', '查近期实测', 'btn')}</nav></div><div class="home-research"><div><div class="overline">原片资料 · 02:42:01</div><h2>雨哥椅子评测</h2><p>按四个预算档回看样椅，再把具体问题带去门店。</p></div><div class="time-index">${V.chapters
   .filter((ch) => ch.seconds >= 1567 && ch.seconds < 9579)
   .map((ch, i) =>
     href(
       'video/budget-' + (i + 1),
       `<strong>${ic('play', 13)} ${timestamp(ch.seconds)}</strong><span>${e(ch.title)}</span>`,
     ),
   )
   .join('')}</div>${href('video', '查看全部笔记', 'btn')}</div>`;
}
function rowStatus(a) {
  return !fitSummary().length
    ? ''
    : a.status === 'pass'
      ? '已知条件符合'
      : a.status === 'pending'
        ? '待询价或试坐'
        : '明确冲突';
}
function card(c, a) {
  const reason = a.fail[0] || a.pending[0] || a.pass[0] || c.features[0] || c.notes;
  return `<article class="card model-card"><a class="model-image" href="#detail/${c.id}" aria-label="检视 ${e(c.name)} 的${window.ART?.[c.id]?.componentStudy ? '规格与部件' : '整椅和部件'}">${modelArt(c, '', c.name + ' 结构示意')}<span>${e(studies[c.id] ? '原创结构插画' : window.ART?.[c.id]?.type || '结构示意')}</span></a><div class="card-body"><div class="cardmeta"><span>${e(c.brand)}</span>${tag(rowStatus(a), a.status)}</div>${href('detail/' + c.id, '<h3>' + e(c.name) + '</h3>', 'titlelink')}<p class="model-version">${e(c.version)}</p><div class="card-facts"><div><small>大陆标示价</small><b>${cash(c.price)}</b></div><div><small>座高 · cm</small><b>${c.seatH ? c.seatH.join('–') : '待量'}</b></div></div><p class="cardnote">${e(reason)}</p>${scoreLinkFor(c)}<div class="actions">${action(c, 'compare') + action(c, 'save')}</div></div></article>`;
}
function resultList() {
  const grouped = { candidate: [], pending: [], excluded: [] };
  const hasFit = fitSummary().length > 0;
  for (const item of results())
    grouped[{ pass: 'candidate', pending: 'pending', fail: 'excluded' }[item.a.status]].push(item);
  const labels = {
    candidate: hasFit ? '已知条件符合' : '收录型号',
    pending: '待询价或试坐',
    excluded: '明确冲突',
  };
  const selected = hasFit && Object.hasOwn(grouped, state.view) ? state.view : 'candidate',
    shown = grouped[selected];
  return `<div class="resultbar"><div class="tabset">${Object.keys(grouped)
    .filter((k) => hasFit || k === 'candidate')
    .map(
      (k) =>
        `<button data-act="resultView" data-id="${k}" aria-pressed="${k === selected}">${labels[k]} <b>${grouped[k].length}</b></button>`,
    )
    .join(
      '',
    )}</div><label class="sort">排序 <select id="sort"><option value="match" ${state.sort === 'match' ? 'selected' : ''}>条件覆盖优先</option><option value="low" ${state.sort === 'low' ? 'selected' : ''}>价格从低到高</option><option value="high" ${state.sort === 'high' ? 'selected' : ''}>价格从高到低</option></select></label></div>
 ${hasFit ? `<p class="group-reading">${{ candidate: '仅计入所填条件均有资料支持的版本。', pending: '这些型号还需要价格、尺寸或亲自试坐的信息。', excluded: '以下版本与至少一项明确设定的硬条件冲突。' }[selected]}</p>` : ''}
 ${shown.length ? `<div class="cards">${shown.map(({ c, a }) => card(c, a)).join('')}</div>` : `<div class="empty"><h2>${hasFit ? '此组没有型号' : '未找到相应型号'}</h2><p>${grouped.pending.length && selected !== 'pending' ? '仍有 ' + grouped.pending.length + ' 款待确认，可查看缺少的依据。' : '可以修改搜索词、预算档或工位条件。'}</p>${grouped.pending.length && selected !== 'pending' ? '<button class="btn" data-act="resultView" data-id="pending">查看待确认型号</button>' : '<button class="btn" data-act="clearCatalog">查看全部型号</button>'}</div>`}
 ${catalogScoreMatches()}${state.compare.length ? `<div class="comparebar"><span>${ic('compare')} 已选 ${state.compare.length} / 3 款</span>${href('compare', '进入对比', 'btn primary')}</div>` : ''}`;
}
function detailContext(c) {
  const parent = lastDetailFrom.split('/')[0];
  let list =
    parent === 'home'
      ? exhibitIds.map(get)
      : parent === 'kit'
        ? state.saved.map(get)
        : parent === 'compare'
          ? state.compare.map(get)
          : parent === 'catalog'
            ? results()
                .filter(
                  (x) =>
                    ({ pass: 'candidate', pending: 'pending', fail: 'excluded' })[x.a.status] ===
                    state.view,
                )
                .map((x) => x.c)
            : C;
  if (!list.some((x) => x?.id === c.id)) list = C.filter(x=>!x.atlasOnly);
  if(parent!=='kit' && parent!=='compare')list=list.filter(x=>!x.atlasOnly);
  return { list: list.filter(Boolean), parent };
}
function inspector(c, part) {
  const info = partInfo(c, part);
  const type = studies[c.id] ? '原创结构插画' : window.ART?.[c.id]?.type || '构造示意';
  const p = info.point;
  const componentStudy = window.ART?.[c.id]?.componentStudy;
  const label = part === 'whole' ? (componentStudy ? '版本规格图' : '整椅轮廓') : info.title;
  const image =
    part === 'whole'
      ? modelArt(c, 'inspect-whole', c.name + label)
      : closeFrame(c, part, 'enlarged');
  return `<div class="inspection"><div class="inspection-art" role="img" aria-label="${e(c.name + ' · ' + label + ' · ' + type)}"><div class="inspect-grid"></div><div class="inspect-image">${image}</div><span class="inspect-caption">${e(type)} · ${e(label)}</span>${part !== 'whole' && !componentStudy ? `<div class="mini-locator" style="--mini-ratio:${studyRatio[c.id] || 0.9}">${modelArt(c)}<i style="left:${p[0]}%;top:${p[1]}%"></i></div>` : ''}</div><div class="inspection-notes"><div class="overline">部件检视</div>${partButtons(c, part, 'detail', true)}<h2>${e(info.title)}</h2><p>${e(info.description)}</p><div class="readout"><small>${info.measure}</small><b>${e(info.v)}</b></div><h3>现场怎么试</h3><p>${e(info.trial)}</p><div class="links">${href('sources/' + info.src, '查测量依据', 'textlink')} ${ext(window.ART?.[c.id]?.source || c.url, '对照图像依据')}</div><p class="art-note">${e(c.id === 'tank' ? tankCaption : studies[c.id] ? '此图为本站参照同款外形制作的 AI 辅助结构插画。尺寸见本页规格。' : window.ART?.[c.id]?.sourceNote || '插画用于识别外形，尺寸请查本页规格。')}</p></div></div>`;
}
function detailPage(id) {
  if(get(id)?.atlasOnly) return atlasProfile(id);
  const c = get(id);
  if (!c) return heading('产品目录', '未找到这个版本', href('catalog', '回到目录', 'textlink'));
  const { list, parent } = detailContext(c),
    index = list.indexOf(c),
    back = parent === 'detail' ? 'catalog' : lastDetailFrom;
  const next = (direction) => list[(index + direction + list.length) % list.length];
  const part = studioRead('detail-' + id, 'whole');
  const active = Object.hasOwn(partNames, part) ? part : 'whole';
  const o = observationFor(c);
  return `<div class="dossier"><div class="dossier-nav"><div class="crumb">${href(back, ic('back', 14) + ' 返回' + ({ home: '展柜', catalog: '目录', kit: '试坐夹', compare: '对比', video: '原片', rating: '本站评分', atlas: '百椅图鉴', scores: '评分图谱', reviews: '实测记录' }[parent] || '目录'))}</div>${list.length > 1 ? `<div class="dossier-switch"><a href="#detail/${next(-1).id}" data-carry="${active}">上一款</a><span>${index + 1} / ${list.length}</span><a href="#detail/${next(1).id}" data-carry="${active}">下一款</a></div>` : ''}</div><header class="dossier-head"><div><div class="overline">${e(c.brand)} · 大陆销售版本</div><h1>${e(c.name)}</h1><p>${e(c.version)} <span class="sku">${e(c.sku)}</span></p></div><div class="dossier-purchase"><strong>${cash(c.price)}</strong><div class="actions">${action(c, 'compare') + action(c, 'save')}</div></div></header><div id="inspector">${inspector(c, active)}</div><div class="score-hub"><strong>本站资料分 ${ratingNumber(atlasById.get(c.id)?.rating.score)} / 100</strong>${href('rating/'+c.id,'查看已核权重与逐项给分','score-link')}</div>${productReviews(c)}
 <div class="detailgrid"><section class="sheet"><div class="overline">${c.url.includes('jd.com') ? '渠道版本资料' : '制造商规格'}</div><h2>规格与售后</h2><dl class="spec">${propRows
   .slice(2)
   .map(([, lbl, fn]) => `<div><dt>${lbl}</dt><dd>${e(val(fn, c))}</dd></div>`)
   .join(
     '',
   )}</dl><div class="sourcebox"><b>来源与价格口径</b><p>${e(c.loc)}<br>${e(c.priceNote)}<br>中国大陆 · 人民币 · ${e(c.priceDate)}</p><div class="links">${modelLinks(c)} ${href('sources/size-method', '尺寸的测量口径', 'textlink')}</div></div></section><aside>${matchBlock(c)}${o ? `<section class="minipanel"><div class="overline">雨哥样椅记录</div><h3>${e(o.title)}</h3><p>${e(libraryClipSummary(o).observation)}</p>${ext(videoLink(o.seconds), timestamp(o.seconds) + ' 回看原片')} ${href('video/' + o.seconds, '查看试坐提示', 'textlink')}</section>` : ''}${c.id === 'markus' ? markusPhoto() : ''}</aside></div></div>`;
}
function updateGallery(id, part, animate = false) {
  const previous = galleryState();
  studioWrite('gallery', { id, part });
  const gallery = document.getElementById('gallery');
  if (!gallery) return;
  if (previous.id === id && previous.part === part) return;
  const motion = window.ChairGalleryMotion;
  const previousFrame = motion?.capture(gallery);
  if (previous.id === id) {
    const c = get(id),
      info = partInfo(c, part),
      old = gallery.querySelector('.optics'),
      fragment = document.createElement('template');
    fragment.innerHTML = galleryStage(c, part);
    old.replaceWith(fragment.content.querySelector('.optics'));
    gallery.querySelector('.inspect').dataset.carry = part;
    const marker = gallery.querySelector('.locator');
    marker.style.left = info.point[0] + '%';
    marker.style.top = info.point[1] + '%';
    marker.dataset.focusPart = part;
    marker.setAttribute('aria-label', '检视' + c.name + info.title);
    gallery.querySelector(`[data-part="${part}"]`)?.focus({ preventScroll: true });
    if (previous.part !== part) motion?.inspect(gallery, previousFrame, info.point);
  } else {
    gallery.querySelector('.gallery-stage').outerHTML = galleryStage(get(id), part);
    gallery
      .querySelectorAll('[data-exhibit]')
      .forEach((b) => b.setAttribute('aria-pressed', b.dataset.exhibit === id));
    if (animate) motion?.exchange(gallery, previousFrame, exhibitIds, previous.id, id);
  }
}
document.addEventListener('click', (event) => {
  const b = event.target.closest('[data-exhibit],[data-part],[data-to-inspect],[data-carry]');
  if (!b) return;
  if (b.dataset.exhibit) {
    updateGallery(b.dataset.exhibit, galleryState().part, true);
    return;
  }
  if (b.dataset.toInspect) {
    const id = b.dataset.toInspect;
    studioWrite('detail-' + id, b.dataset.focusPart);
    beforeLeave(b);
    lastDetailFrom = 'home';
    try {
      sessionStorage.setItem('chair-last-detail-from', 'home');
    } catch {}
    go('detail/' + id);
    return;
  }
  if (b.dataset.carry) {
    studioWrite('detail-' + b.hash.split('/')[1], b.dataset.carry);
    return;
  }
  if (b.dataset.context === 'hero') {
    updateGallery(galleryState().id, b.dataset.part);
    return;
  }
  if (b.dataset.context === 'detail') {
    const c = get(route().split('/')[1]);
    if (!c) return;
    studioWrite('detail-' + c.id, b.dataset.part);
    document.getElementById('inspector').innerHTML = inspector(c, b.dataset.part);
    main.querySelectorAll('[data-carry]').forEach((a) => (a.dataset.carry = b.dataset.part));
    main
      .querySelector(`[data-context="detail"][data-part="${b.dataset.part}"]`)
      ?.focus({ preventScroll: true });
  }
});
document.addEventListener('keydown', (event) => {
  const el = event.target.closest('[data-exhibit],[data-part]');
  if (!el || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
  const siblings = [
    ...el.parentElement.querySelectorAll(el.dataset.exhibit ? '[data-exhibit]' : '[data-part]'),
  ];
  if (!siblings.length) return;
  event.preventDefault();
  const i = siblings.indexOf(el),
    n = siblings.length,
    target =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? n - 1
          : (i + (event.key === 'ArrowRight' ? 1 : -1) + n) % n;
  siblings[target].focus({ preventScroll: true });
  siblings[target].click();
});
