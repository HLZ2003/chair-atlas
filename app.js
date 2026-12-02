'use strict';
const C = window.CHAIRS || [],
  E = window.EVIDENCE || [],
  T = window.TRIAL || [],
  V = window.VIDEO || { chapters: [], observations: [] };
const main = document.getElementById('main');
const e = (value) =>
  String(value ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const get = (id) => C.find((c) => c.id === id);
const range = (a) =>
  Array.isArray(a) ? (a[0] === a[1] ? a[0] : a.join('–')) + ' cm' : '范围待核实';
const cash = (p) => (Number.isFinite(p) ? '¥' + p.toLocaleString('en-US') : '待询价');
const band = (p) => (!Number.isFinite(p) ? 0 : p <= 1000 ? 1 : p <= 2000 ? 2 : p <= 3000 ? 3 : 4);
const bands = ['全部价位', '1,000 元以内', '1,000–2,000 元', '2,000–3,000 元', '3,000 元以上'];
const positions = { upright: '正坐打字', forward: '前倾伏案', recline: '后仰阅读' };
const pinInfo = {
  lumbar: ['腰部支撑', '靠实椅背，调节腰托高度或力度，感受支撑是否落在自己的腰部曲线上。'],
  arms: ['扶手高度', '放松肩膀，试着靠近桌沿。量地面到扶手顶，再与抽屉或横梁底部的净高对照。'],
  depth: ['座面深度', '臀部靠后，确认大腿有支撑，膝窝与座面前沿之间仍有空隙。'],
};
const paths = {
  ruler: 'M3 15 15 3l6 6L9 21z M7 12l3 3m1-7 3 3m1-7 3 3',
  compare: 'M4 4h6v16H4z M14 4h6v16h-6z',
  book: 'M5 4h14v17l-7-4-7 4z',
  play: 'M8 5l11 7-11 7z',
  sliders: 'M3 6h8m5 0h5M3 12h2m5 0h11M3 18h11m5 0h2 M11 3v6m-5 0v6m10 0v6',
  grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  check: 'm4 12 5 5L20 6',
  search: 'M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
  bookopen: 'M3 4q5-1 9 2 4-3 9-2v14q-6-1-9 2-4-3-9-2z M12 6v14',
  download: 'M12 3v12m-5-5 5 5 5-5 M4 16v5h16v-5',
  file: 'M5 2h9l5 5v15H5z M14 2v6h5 M8 13h8m-8 4h7',
  back: 'm14 5-7 7 7 7',
  x: 'M5 5l14 14M19 5 5 19',
  plus: 'M12 4v16M4 12h16',
  globe: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M3 12h18 M12 3q-8 9 0 18 8-9 0-18',
  fit: 'M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5',
  timer: 'M12 7v5l3 2 M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0',
  ext: 'M13 3h8v8m0-8L10 14 M10 5H4v15h15v-6',
};
const ic = (name, size = 18) =>
  '<svg class="ic" aria-hidden="true" width="' +
  size +
  '" height="' +
  size +
  '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  paths[name] +
  '"/></svg>';
const ext = (url, label) =>
  /^https?:\/\//.test(url || '')
    ? '<a class="source" href="' +
      e(url) +
      '" target="_blank" rel="noopener noreferrer">' +
      e(label) +
      ' ' +
      ic('ext', 14) +
      '</a>'
    : '';
const href = (route, label, cls = '') =>
  '<a class="' + cls + '" href="#' + route + '">' + label + '</a>';
const timestamp = (s) =>
  [Math.floor(s / 3600), Math.floor((s % 3600) / 60), Math.floor(s % 60)]
    .map((t) => String(t).padStart(2, '0'))
    .join(':');
const videoLink = (s) =>
  (V.url || 'https://www.bilibili.com/video/BV1Pg11zAEBx/').split('?')[0] + '?t=' + Math.floor(s);
const emptyFit = {
  budget: '',
  seat: '',
  second: '',
  depth: '',
  clear: '',
  space: '',
  pose: '',
  shared: false,
  seatStrict: false,
};
const initial = {
  fit: { ...emptyFit },
  band: 0,
  query: '',
  feature: '',
  view: 'candidate',
  compare: [],
  saved: [],
  trials: {},
  active: '',
  sort: 'match',
};
let state,
  storageOK = true;
try {
  const v = JSON.parse(localStorage.getItem('chair-atlas.v1') || 'null') || {};
  state = { ...initial, ...v, fit: { ...emptyFit, ...v.fit } };
} catch {
  state = structuredClone(initial);
}
for (const key of ['compare', 'saved'])
  state[key] = (Array.isArray(state[key]) ? state[key] : []).filter((id) => get(id));
if (!state.trials || typeof state.trials !== 'object') state.trials = {};
function persist() {
  try {
    localStorage.setItem('chair-atlas.v1', JSON.stringify(state));
  } catch {
    storageOK = false;
    notify('浏览器未允许保存。离开前可下载门店清单。');
  }
}
let toastTimer;
function notify(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('on'), 2600);
}
function assess(c, f = state.fit) {
  const pass = [],
    pending = [],
    fail = [];
  const within = (value, span, label, strict = false) => {
    if (value === '') return;
    if (!span) {
      pending.push(label + '的调节范围未披露，需实测。');
      return;
    }
    const ok = +value >= span[0] && +value <= span[1];
    const sourceRange = '厂商公布 ' + range(span) + '，' + label + ' ' + value + ' cm。';
    if (ok) pass.push(sourceRange + '数值在标示范围内。');
    else if (strict) fail.push(sourceRange + '没有覆盖已设为必需的座高。');
    else pending.push(sourceRange + '与现用椅的参考值有差异，需试坐核对。');
  };
  if (f.budget !== '') {
    if (!Number.isFinite(c.price))
      pending.push('当前价格待询，须确认能否控制在 ¥' + f.budget + ' 内。');
    else
      (c.price > +f.budget ? fail : pass).push(
        '标示价 ' +
          cash(c.price) +
          (c.price > +f.budget ? ' 超过' : ' 在') +
          '预算 ¥' +
          f.budget +
          (c.price > +f.budget ? '。' : ' 以内。'),
      );
  }
  within(f.seat, c.seatH, f.seatStrict ? '必需座高' : '参考座高', f.seatStrict === true);
  if (f.shared) within(f.second, c.seatH, '第二位使用者座高', f.seatStrict === true);
  within(f.depth, c.depth, '参考座深');
  if (f.clear !== '') {
    if (c.armFree) pass.push('按无扶手配置使用，可避开扶手与桌底的干涉。仍需核对腿部与椅座净空。');
    else if (c.armMin == null)
      pending.push(
        '未核实地面至扶手顶最低值。把座椅调到工作高度，实量能否低于 ' + f.clear + ' cm。',
      );
    else if (c.armMin >= +f.clear)
      fail.push('扶手最低 ' + c.armMin + ' cm，达到或超过桌下净高 ' + f.clear + ' cm。');
    else {
      pass.push('厂商最低地面扶手高度 ' + c.armMin + ' cm，低于净高 ' + f.clear + ' cm。');
      pending.push('扶手在个人工作座高可能更高，推进桌底前实量。');
    }
  }
  if (f.space !== '') {
    if (c.width == null) pending.push('整椅宽度待核对，量滚轮底座、扶手最宽处。');
    else
      (c.width >= +f.space ? fail : pass).push(
        '标示椅宽 ' +
          c.width +
          ' cm，桌腿净宽 ' +
          f.space +
          ' cm。' +
          (c.width >= +f.space ? '没有推入余量。' : '另核实底座转动余量。'),
      );
  }
  if (f.shared && (!f.seat || !f.second)) pending.push('两人共用时，仍需核对尚未填写的工作座高。');
  if (f.pose) {
    const v = c.posture?.[f.pose];
    if (v) pass.push(positions[f.pose] + '可试：' + v);
    else
      pending.push(
        positions[f.pose] +
          '的对应调节尚待试坐。' +
          ({
            upright: '试靠背能否在打字时提供支撑。',
            forward: '试向桌面靠近后腰背能否得到支撑。',
            recline: '试启动、回弹和锁定是否可控。',
          }[f.pose] || ''),
      );
  }
  return {
    pass,
    pending,
    fail,
    status: fail.length ? 'fail' : pending.length ? 'pending' : 'pass',
  };
}
function results() {
  let xs = C.filter(
    (c) =>
      !c.atlasOnly && matchesCatalogFeature(c, state.feature) &&
      (!state.band ||
        (Number(state.band) === 5
          ? !Number.isFinite(c.price)
          : band(c.price) === Number(state.band))) &&
      (!state.query ||
        [c.id, c.name, c.brand, c.sku, c.version]
          .join(' ')
          .toLowerCase()
          .includes(state.query.toLowerCase().trim())),
  ).map((c) => ({ c, a: assess(c) }));
  xs.sort((x, y) => {
    if (state.sort === 'match') {
      const rank = { pass: 0, pending: 1, fail: 2 };
      const diff = rank[x.a.status] - rank[y.a.status];
      if (diff) return diff;
      if (state.fit.pose) {
        const xd = x.c.posture?.[state.fit.pose] ? 0 : 1,
          yd = y.c.posture?.[state.fit.pose] ? 0 : 1;
        if (xd !== yd) return xd - yd;
      }
    }
    const px = x.c.price ?? Infinity,
      py = y.c.price ?? Infinity;
    return (
      (state.sort === 'high' ? (y.c.price ?? -1) - (x.c.price ?? -1) : px - py) ||
      x.c.name.localeCompare(y.c.name, 'zh')
    );
  });
  return xs;
}
const heading = (over, title, lead = '') =>
  '<div class="page-head"><div class="eyebrow">' +
  over +
  '</div><h1>' +
  title +
  '</h1>' +
  (lead ? '<p>' + lead + '</p>' : '') +
  '</div>';
const labelStatus = (a) =>
  a.status === 'fail' ? '条件冲突' : a.status === 'pending' ? '需核对' : '';
const tag = (txt, cls = '') => (txt ? '<span class="tag ' + cls + '">' + e(txt) + '</span>' : '');
function brand() {
  return '<a class="brand" href="#home" aria-label="椅尺首页"><img src="assets/icon.svg" alt=""><span>椅尺</span><b>CHAIR<br>ATLAS</b></a>';
}
function topbar(view) {
  const navs = [
    ['home', '展柜首页'],
    ['atlas', '百椅评分'],
    ['catalog', '产品目录'],
    ['fit', '条件选椅'],
    ['scores', '评测与依据'],
  ];
  const nav = (id, name) =>
    '<a href="#' +
    id +
    '" ' +
    (view === id ||
    (['rating','atlascompare','atlasmethod'].includes(view) && id === 'atlas') ||
    (view === 'detail' && id === 'catalog') ||
    (['video', 'reviews', 'sources'].includes(view) && id === 'scores')
      ? 'aria-current="page"'
      : '') +
    '>' +
    name +
    '</a>';
  document.querySelector('#top').innerHTML =
    '<div class="topinner">' +
    brand() +
    '<nav aria-label="主导航">' +
    navs.map((a) => nav(...a)).join('') +
    '</nav><div class="tools">' +
    nav('compare', ic('compare') + '<span>对比</span><b>' + state.compare.length + '</b>') +
    nav('kit', ic('book') + '<span>试坐夹</span><b>' + state.saved.length + '</b>') +
    '</div></div>';
  document.getElementById('footer').innerHTML =
    '<div>' +
    brand() +
    '<span>中国大陆人体工学椅购买指南</span></div><div>' +
    href('sources', '研究与资料来源') +
    href('video', '雨哥椅子评测') +
    '</div>';
}
function action(c, mode) {
  const key = mode === 'save' ? 'saved' : 'compare',
    on = state[key].includes(c.id),
    txt = mode === 'save' ? (on ? '已存试坐夹' : '存入试坐夹') : on ? '已加对比' : '加入对比';
  return (
    '<button class="btn small ' +
    (on ? 'selected' : '') +
    '" data-act="' +
    mode +
    '" data-id="' +
    e(c.id) +
    '" aria-pressed="' +
    on +
    '" aria-label="' +
    e(c.name) +
    ' · ' +
    txt +
    '">' +
    ic(on ? 'check' : mode === 'save' ? 'book' : 'compare', 16) +
    txt +
    '</button>'
  );
}
function dimension(c) {
  const height = c.seatH,
    depth = c.depth;
  const ground = 143,
    scale = 1.34,
    left = 102;
  const y = ground - (height?.[0] ?? 46) * scale;
  const right = left + (depth?.[0] ?? 48) * scale;
  const extension = depth ? (depth[1] - depth[0]) * scale : 0;
  const top = ground - (height?.[1] ?? 46) * scale;
  const mid = (left + right) / 2,
    guide = right + extension + 19;
  const dimLabel = (arr) => (arr ? (arr[0] === arr[1] ? arr[0] : arr.join('–')) : '待量');
  const numbers = `<g class="dimtext" fill="currentColor" font-size="13" text-anchor="middle"><text x="${mid}" y="${y - 20}">${dimLabel(depth)}</text><text x="${guide + 27}" y="${(ground + y) / 2}">${dimLabel(height)}</text></g>`;
  const body = `<g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M${left - 11} ${y - 54}q-3 28 9 46l3 8q27 5 ${right - left} 0l2-4q-23 3 -${right - left - 5} 0l-5-6q-10-18-10-42z" fill="var(--diag-seat)"/><path d="M${mid - 14} ${y + 5}q14 10 28 0 M${mid} ${y + 10}V${ground - 14}m-23 10 23-10 24 10m-24-10-4 12"/><circle cx="${mid - 24}" cy="${ground - 3}" r="3"/><circle cx="${mid + 25}" cy="${ground - 3}" r="3"/><circle cx="${mid - 4}" cy="${ground}" r="3"/></g>`;
  const lines = `<g stroke="var(--diag-line)" fill="none" stroke-width="1.3"><path ${depth ? '' : 'stroke-dasharray="3 3"'} d="M${left} ${y - 13}H${right + extension} M${left} ${y - 17}v8 M${right + extension} ${y - 17}v8"/><path ${height ? '' : 'stroke-dasharray="3 3"'} d="M${guide} ${ground}V${top}m-4 0h8 M${guide - 4} ${ground}h8"/><path stroke-dasharray="2 3" d="M${left - 23} ${ground + 4}H${guide + 15}"/></g>`;
  const travel = `<g stroke="#72916d" stroke-width="3" fill="none">${extension ? `<path d="M${right} ${y - 13}h${extension}"/>` : ''}${height && height[1] > height[0] ? `<path d="M${guide} ${top}V${y}"/>` : ''}</g>`;
  return `<div class="diagram"><svg viewBox="0 0 300 161" role="img" aria-label="${e(c.name)}尺寸示意。座高${range(height)}，座深${range(depth)}">${body}${lines}${travel}${numbers}</svg><span>座深 / 座高 · cm</span></div>`;
}

const route = () => location.hash.slice(1) || 'home';
const go = (r) => {
  if (route() === r) render();
  else location.hash = r;
};
let returnSpots = new Map(),
  lastDetailFrom = 'catalog';
try {
  const entries = JSON.parse(sessionStorage.getItem('chair-navigation') || '[]');
  returnSpots = new Map(entries);
} catch {}
try {
  const prior = sessionStorage.getItem('chair-last-detail-from');
  if (prior && /^(catalog|home|compare|kit|video|scores|reviews|rating|atlascompare|atlas)(\/[^#<>]*)?$/.test(prior))
    lastDetailFrom = prior;
} catch {}
function beforeLeave(target = document.activeElement) {
  const a = target,
    peers = a?.getAttribute('href')
      ? [...main.querySelectorAll('a')].filter(
          (el) => el.getAttribute('href') === a.getAttribute('href'),
        )
      : [];
  returnSpots.set(route(), {
    y: window.scrollY,
    href: a?.getAttribute('href'),
    ordinal: Math.max(0, peers.indexOf(a)),
    id: a?.dataset?.id,
    act: a?.dataset?.act,
  });
  try {
    sessionStorage.setItem('chair-navigation', JSON.stringify([...returnSpots].slice(-45)));
  } catch {}
}
function render(move = false) {
  const [view, id] = route().split('/');
  topbar(view);
  const fn = {
    home: homePage,
    fit: fitPage,
    catalog: catalogPage,
    detail: detailPage,
    compare: comparePage,
    kit: kitPage,
    atlas: atlasPage,
    rating: atlasProfile,
    atlasmethod: atlasMethod,
    atlascompare: atlasCompare,
    scores: scorePage,
    reviews: reviewPage,
    sources: sourcesPage,
    video: videoPage,
  }[view];
  main.innerHTML = fn
    ? fn(id)
    : heading('页面导航', '未找到这页', href('home', '回到首页', 'textlink'));
  document.title =
    (main.querySelector('h1')?.innerText.replace(/\n/g, '') || '购买指南') + ' · 椅尺 Chair Atlas';
  if (move) {
    const spot = returnSpots.get(route());
    requestAnimationFrame(() => {
      const els = [...main.querySelectorAll('a,button')],
        target =
          spot &&
          (spot.href
            ? els.filter((el) => el.getAttribute('href') === spot.href)[spot.ordinal || 0]
            : spot.id
              ? els.find((el) => el.dataset.id === spot.id && el.dataset.act === spot.act)
              : null);
      (target || main).focus({ preventScroll: true });
      window.scrollTo(0, spot ? spot.y : 0);
    });
  }
}
window.addEventListener('hashchange', (event) => {
  if ((new URL(event.newURL).hash.slice(1) || 'home') !== route()) return;
  const previousRoute = new URL(event.oldURL).hash.slice(1) || 'home';
  const shot = chairRouteMotion.prepare(previousRoute, route());
  render(true);
  chairRouteMotion.play(shot);
});
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
document.addEventListener('click', (ev) => {
  const a = ev.target.closest('a[href^="#"]');
  if (a && a.hash !== '#main') {
    beforeLeave(a);
    if (a.hash.startsWith('#detail/') && !route().startsWith('detail/')) {
      lastDetailFrom = route();
      try {
        sessionStorage.setItem('chair-last-detail-from', lastDetailFrom);
      } catch {}
    }
  }
});
window.addEventListener('storage', (ev) => {
  if (ev.key !== 'chair-atlas.v1' || !ev.newValue) return;
  try {
    const next = JSON.parse(ev.newValue);
    if (!next.fit || !Array.isArray(next.saved) || !Array.isArray(next.compare)) return;
    state = { ...initial, ...next };
    if (
      !main.contains(document.activeElement) ||
      !document.activeElement.matches('input,textarea,select')
    )
      render();
    else topbar(route().split('/')[0]);
  } catch {}
});
