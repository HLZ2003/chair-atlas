/* The live page and the portable file use the same trial rows and fit conditions. */
'use strict';

const kitStates = { open: '未查', good: '合适', unsure: '有疑问', bad: '不合适' };
const kitKey = () =>
  window.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
const kitModels = () => state.saved.map(get).filter(Boolean);
const kitRecord = (id, step) => state.trials[id]?.[step] || {};
const kitDone = (id) =>
  T.filter(
    (t) =>
      Object.hasOwn(kitStates, kitRecord(id, t.id).status) && kitRecord(id, t.id).status !== 'open',
  ).length;

function kitConditions() {
  const f = state.fit,
    values = [];
  if (f.budget !== '') values.push(['预算上限', cash(Number(f.budget))]);
  if (f.seat !== '') values.push([f.seatStrict ? '必需座高' : '参考座高', f.seat + ' cm']);
  if (f.shared) values.push(['使用人数', '多人共用']);
  if (f.shared && f.second !== '')
    values.push([f.seatStrict ? '第二人必需座高' : '第二人参考座高', f.second + ' cm']);
  if (f.depth !== '') values.push(['参考座深', f.depth + ' cm']);
  if (f.clear !== '') values.push(['桌下净高', f.clear + ' cm']);
  if (f.space !== '') values.push(['桌腿净宽', f.space + ' cm']);
  if (positions[f.pose]) values.push(['常用姿势', positions[f.pose]]);
  return values;
}

function kitConditionsHtml(offline = false) {
  const items = kitConditions();
  if (!items.length && !offline)
    return (
      '<p class="kit-nofit">可带上家里的座高、桌下净高，到店直接对照。 ' +
      href('fit', '填写我的条件', 'textlink') +
      '</p>'
    );
  return (
    '<section class="kit-conditions"><div class="kit-bar"><h3>我的选椅条件</h3>' +
    (!offline ? href('fit', '编辑条件', 'textlink') : '') +
    '</div>' +
    (items.length
      ? '<dl>' +
        items.map(([k, v]) => '<div><dt>' + e(k) + '</dt><dd>' + e(v) + '</dd></div>').join('') +
        '</dl>'
      : '<p>未填写个人测量值。可先按通用步骤试坐，将实测尺寸记在对应项目下。</p>') +
    '</section>'
  );
}

function kitVersion(c) {
  return (
    [...new Set([c.version, c.sku].filter(Boolean))].map(e).join(' · ') || '门店核对版本与货号'
  );
}

function kitProgress(id) {
  return (
    '<span class="kit-progress" data-kit-count="' +
    e(id) +
    '">已查 ' +
    kitDone(id) +
    ' / ' +
    T.length +
    '</span>'
  );
}

function kitWatch(c) {
  const assessed = assess(c);
  const concerns = [...assessed.fail, ...assessed.pending];
  if (!concerns.length) return '';
  return (
    '<details class="kit-watch"' +
    (concerns.length <= 2 ? ' open' : '') +
    '><summary>按已填条件，到店核对 ' +
    concerns.length +
    ' 项</summary><ul>' +
    concerns.map((s) => '<li>' + e(s) + '</li>').join('') +
    '</ul></details>'
  );
}

let kitView = 'all';
try {
  kitView = sessionStorage.getItem('chair.kit.view.v2') || 'all';
} catch {}
const kitViews = { all: '全部', priority: '优先', open: '未查', flag: '需复核' };

function kitPriorities(c) {
  const f = state.fit,
    reasons = {};
  if (!c) return reasons;
  if (f.seat || f.second || !c.seatH)
    reasons.height = f.seat || f.second ? '已填座高参考' : '座高范围待量';
  if (f.depth || !c.depth) reasons.depth = f.depth ? '已填座深参考' : '座深端点待量';
  if (f.clear || f.space) reasons.desk = '已填桌下尺寸';
  if (f.pose === 'upright') reasons.arms = '常用正坐打字';
  if (f.pose === 'forward') reasons.surface = '常用前倾伏案';
  if (f.pose === 'recline') reasons.tilt = '常用后仰阅读';
  if (f.shared) reasons.shared = '两人共用';
  if (f.budget && (!Number.isFinite(c.price) || c.price > +f.budget))
    reasons.terms = '预算或实付价待核';
  return reasons;
}
function kitMatches(c, t, mode, reasons) {
  const result = kitRecord(c.id, t.id).status || 'open';
  if (mode === 'open') return result === 'open';
  if (mode === 'priority') return Boolean(reasons[t.id]);
  if (mode === 'flag') return result === 'unsure' || result === 'bad';
  return true;
}
function kitCountView(c, mode, reasons) {
  return T.filter((t) => kitMatches(c, t, mode, reasons)).length;
}
function kitPhoto(c) {
  return typeof plateSrc === 'function'
    ? '<img class="kit-plate" src="' + e(plateSrc(c)) + '" alt="">'
    : '';
}
function kitFilters(c, reasons) {
  return (
    '<div class="kit-filters" role="group" aria-label="试坐项目范围">' +
    Object.entries(kitViews)
      .map(
        ([id, label]) =>
          '<button data-kit-action="filter" data-kit-view="' +
          id +
          '" aria-pressed="' +
          (kitView === id) +
          '">' +
          label +
          ' <b data-kit-qty="' +
          id +
          '">' +
          kitCountView(c, id, reasons) +
          '</b></button>',
      )
      .join('') +
    '</div>'
  );
}

function kitRow(t, recordId, editable, offline) {
  const record = recordId === 'generic' ? {} : kitRecord(recordId, t.id);
  const status = Object.hasOwn(kitStates, record.status) ? record.status : 'open';
  const evidence = E.find((x) => x.id === t.sourceId);
  const note = String(record.note || '');
  const data = ' data-kit-record="' + e(recordId) + '" data-kit-step="' + e(t.id) + '"';
  const options = Object.entries(kitStates)
    .map(
      ([key, label]) =>
        '<option value="' +
        key +
        '"' +
        (key === status ? ' selected' : '') +
        '>' +
        label +
        '</option>',
    )
    .join('');
  const priority = !offline && editable ? kitPriorities(get(recordId))[t.id] : null;
  const number = T.findIndex((s) => s.id === t.id) + 1;
  return (
    '<article class="kit-step" data-kit-result="' +
    status +
    '"><div class="kit-stephead"><h3>' +
    (!offline
      ? '<span class="kit-taskno" aria-label="项目 ' +
        number +
        '">' +
        String(number).padStart(2, '0') +
        '</span>'
      : '') +
    e(t.title) +
    '</h3>' +
    (editable
      ? '<label class="kit-pick"><span class="kit-sr">' +
        e(t.title) +
        '的试坐结果</span><select data-kit-field="status"' +
        data +
        '>' +
        options +
        '</select></label>'
      : '') +
    '</div>' +
    (priority ? '<p class="kit-reason">' + e(priority) + '</p>' : '') +
    '<p>' +
    e(t.how) +
    '</p><p class="kit-pass"><strong>合适时</strong> ' +
    e(t.pass) +
    '</p>' +
    (editable
      ? '<details class="kit-note"' +
        (note ? ' open' : '') +
        '><summary>现场备注</summary><label><span class="kit-sr">' +
        e(t.title) +
        '的现场备注</span><textarea data-kit-field="note"' +
        data +
        ' rows="2" placeholder="记下实测尺寸、调节档位或需要追问的事">' +
        e(note) +
        '</textarea></label></details>'
      : '') +
    (evidence
      ? offline
        ? '<p class="kit-source">依据 · ' +
          e(evidence.topic) +
          '　' +
          ext(evidence.url, '查看原文') +
          '</p>'
        : '<div class="kit-source">' + ext(evidence.url, '依据 · ' + evidence.topic) + '</div>'
      : '') +
    '</article>'
  );
}

function kitList(c) {
  return (
    '<button class="kit-model" data-kit-action="model" data-id="' +
    e(c.id) +
    '" aria-pressed="' +
    (kitSelected()?.id === c.id) +
    '">' +
    kitPhoto(c) +
    '<span class="kit-modcopy"><small>' +
    e(c.brand) +
    '</small><strong>' +
    e(c.name) +
    '</strong><small>' +
    kitVersion(c) +
    '</small></span>' +
    kitProgress(c.id) +
    '</button>'
  );
}

function kitSelected() {
  const models = kitModels();
  return models.find((c) => c.id === state.active) || models[0];
}

function kitActions() {
  return (
    '<div class="kit-actions"><button class="btn" data-kit-action="download">' +
    ic('download', 17) +
    '下载离线清单</button><button class="btn" data-kit-action="print">' +
    ic('file', 17) +
    '打印</button></div>'
  );
}

function kitPage() {
  const models = kitModels(),
    active = kitSelected();
  const lead = models.length
    ? '按型号分别记录试坐结果。去门店前可下载清单，在手机浏览器中离线填写。'
    : '从目录存入要试的椅子，即可分款记录结果。下面的通用步骤也可以直接带去门店。';
  const reasons = kitPriorities(active);
  const chosen = active ? T.filter((t) => kitMatches(active, t, kitView, reasons)) : T;
  const listing =
    active && chosen.length
      ? chosen.map((t) => kitRow(t, active.id, true, false)).join('')
      : '<div class="kit-no-rows"><p>' +
        ({
          priority: '该型号没有按现有条件标出的优先项目。',
          open: '九项已全部记录。',
          flag: '目前没有标记为有疑问或不合适的项目。',
        }[kitView] || '暂无试坐项目。') +
        '</p><button data-kit-action="filter" data-kit-view="all">查看全部九项</button></div>';
  const content = active
    ? '<div class="kit-workspace"><aside class="kit-sidebar"><div class="kit-bar"><h2>已存型号</h2><b>' +
      models.length +
      '</b></div><div class="kit-models">' +
      models.map(kitList).join('') +
      '</div>' +
      href('catalog', '继续挑选型号', 'textlink') +
      '</aside><div class="kit-live"><header class="kit-product">' +
      kitPhoto(active) +
      '<div class="kit-prod-id"><span>' +
      e(active.brand) +
      '</span><h2>' +
      e(active.name) +
      '</h2><p>' +
      kitVersion(active) +
      '</p></div><div class="kit-productops">' +
      href('detail/' + active.id, '查看规格与出处', 'textlink') +
      '<button class="kit-remove" data-act="save" data-id="' +
      e(active.id) +
      '" aria-label="从试坐夹移出' +
      e(active.name) +
      '">移出</button></div></header>' +
      kitWatch(active) +
      '<div class="kit-bar kit-record-title"><h2>试坐记录</h2>' +
      kitProgress(active.id) +
      '</div>' +
      kitFilters(active, reasons) +
      listing +
      '</div></div>'
    : '<div class="kit-empty"><p>试坐夹里还没有型号。</p>' +
      href('catalog', '去产品目录', 'btn') +
      '</div><div class="kit-general"><h2>通用试坐清单</h2>' +
      T.map((t) => kitRow(t, 'generic', false, false)).join('') +
      '</div>';
  return (
    '<div class="kit-page"><header class="kit-cover"><div><span>我的试坐夹</span><h1>门店试坐记录册</h1><p>' +
    lead +
    '</p></div>' +
    kitActions() +
    '</header>' +
    kitConditionsHtml() +
    content +
    '</div>'
  );
}

function handleKitChange(el) {
  const field = el?.dataset?.kitField;
  if (field !== 'status' && field !== 'note') return false;
  const id = el.dataset.kitRecord,
    step = el.dataset.kitStep;
  if (!state.saved.includes(id) || !T.some((t) => t.id === step)) return false;
  if (field === 'status' && !Object.hasOwn(kitStates, el.value)) return false;
  const previous = kitRecord(id, step);
  if (previous[field] === el.value) return true;
  const model = state.trials[id] || (state.trials[id] = {});
  model[step] = { ...previous, [field]: el.value };
  persist();
  if (field === 'status') {
    el.closest('.kit-step').dataset.kitResult = el.value;
    document.querySelectorAll('[data-kit-count]').forEach((count) => {
      if (count.dataset.kitCount === id)
        count.textContent = '已查 ' + kitDone(id) + ' / ' + T.length;
    });
    const c = get(id),
      reasons = kitPriorities(c),
      item = T.find((t) => t.id === step);
    document.querySelectorAll('[data-kit-qty]').forEach((n) => {
      n.textContent = kitCountView(c, n.dataset.kitQty, reasons);
    });
    if (!kitMatches(c, item, kitView, reasons)) {
      const visible = Array.from(main.querySelectorAll('select[data-kit-field="status"]'));
      const index = visible.indexOf(el);
      render();
      const updated = main.querySelectorAll('select[data-kit-field="status"]');
      const next =
        updated[Math.min(index, updated.length - 1)] ||
        main.querySelector('[data-kit-view="' + kitView + '"]');
      next?.focus({ preventScroll: true });
      notify('已记录。当前筛选中剩余 ' + updated.length + ' 项。');
    }
  }
  return true;
}

function handleKitClick(btn) {
  const mode = btn?.dataset?.kitAction;
  if (!mode) return false;
  if (mode === 'filter' && Object.hasOwn(kitViews, btn.dataset.kitView)) {
    kitView = btn.dataset.kitView;
    try {
      sessionStorage.setItem('chair.kit.view.v2', kitView);
    } catch {}
    const y = window.scrollY;
    render();
    main
      .querySelector('.kit-filters [data-kit-view="' + kitView + '"]')
      ?.focus({ preventScroll: true });
    window.scrollTo(0, y);
    return true;
  }
  if (mode === 'model' && state.saved.includes(btn.dataset.id)) {
    state.active = btn.dataset.id;
    persist();
    render();
    Array.from(main.querySelectorAll('.kit-model'))
      .find((el) => el.dataset.id === state.active)
      ?.focus({ preventScroll: true });
    return true;
  }
  if (mode === 'download') {
    const a = document.createElement('a'),
      url = URL.createObjectURL(new Blob([kitPortable()], { type: 'text/html;charset=utf-8' }));
    a.href = url;
    a.download = '椅尺-门店试坐清单.html';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    notify('离线清单已生成，可用手机浏览器打开填写。');
    return true;
  }
  if (mode === 'print') {
    const frame = document.createElement('iframe');
    frame.className = 'kit-printframe';
    frame.title = '打印全部试坐清单';
    frame.onload = () => {
      const w = frame.contentWindow;
      w.addEventListener('afterprint', () => setTimeout(() => frame.remove(), 1000), {
        once: true,
      });
      w.focus();
      w.print();
    };
    frame.srcdoc = kitPortable();
    document.body.append(frame);
    return true;
  }
  return false;
}

/* This function only uses dependencies embedded in the exported HTML. */
function kitOfflineRuntime() {
  const root = document.documentElement,
    status = document.getElementById('kit-offline-message');
  const inputs = Array.from(document.querySelectorAll('[data-kit-field]'));
  const key = 'chair-atlas.offline.' + root.dataset.copy;
  const fieldId = (el) =>
    JSON.stringify([el.dataset.kitRecord, el.dataset.kitStep, el.dataset.kitField]);
  const values = () => Object.fromEntries(inputs.map((el) => [fieldId(el), el.value]));
  function refresh() {
    const counts = {};
    inputs
      .filter((el) => el.tagName === 'SELECT')
      .forEach((el) => {
        el.closest('.kit-step').dataset.kitResult = el.value;
        const id = el.dataset.kitRecord;
        counts[id] ||= [0, 0];
        counts[id][0] += Number(el.value !== 'open');
        counts[id][1]++;
      });
    document.querySelectorAll('[data-kit-count]').forEach((el) => {
      const c = counts[el.dataset.kitCount];
      if (c) el.textContent = '已查 ' + c[0] + ' / ' + c[1];
    });
  }
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '{}');
    inputs.forEach((el) => {
      const value = saved[fieldId(el)];
      if (
        typeof value === 'string' &&
        (el.tagName !== 'SELECT' || Array.from(el.options).some((opt) => opt.value === value))
      )
        el.value = value;
      if (el.tagName === 'TEXTAREA' && el.value) el.closest('details').open = true;
    });
  } catch {
    status.textContent = '当前浏览器不允许在此文件中自动保存。填写后请下载更新副本。';
  }
  refresh();
  function save(ev) {
    if (!ev.target.matches('[data-kit-field]')) return;
    try {
      localStorage.setItem(key, JSON.stringify(values()));
      status.textContent = '改动已保存在此浏览器。换设备前请下载更新副本。';
    } catch {
      status.textContent = '当前浏览器未保存改动。请点击“下载更新副本”保留填写结果。';
    }
    if (ev.target.tagName === 'SELECT') refresh();
  }
  document.addEventListener('input', save);
  document.addEventListener('change', save);
  function preparePrint() {
    document.querySelectorAll('.kit-print-value').forEach((el) => el.remove());
    for (const field of inputs) {
      const p = document.createElement('p');
      p.className = 'kit-print-value';
      if (field.tagName === 'SELECT')
        p.textContent = '结果　' + field.options[field.selectedIndex].textContent;
      else if (field.value.trim()) p.textContent = '备注　' + field.value;
      else continue;
      field.closest('.kit-step').append(p);
    }
  }
  window.addEventListener('beforeprint', preparePrint);
  document.getElementById('kit-print').addEventListener('click', () => window.print());
  document.getElementById('kit-copy').addEventListener('click', () => {
    const clone = root.cloneNode(true);
    clone.querySelectorAll('.kit-print-value').forEach((el) => el.remove());
    clone.dataset.copy = Date.now().toString(36) + Math.random().toString(36).slice(2);
    const current = values();
    clone.querySelectorAll('[data-kit-field]').forEach((el) => {
      const v = current[fieldId(el)] || '';
      if (el.tagName === 'SELECT')
        Array.from(el.options).forEach((opt) => opt.toggleAttribute('selected', opt.value === v));
      else el.textContent = v;
    });
    clone.querySelector('#kit-offline-message').textContent =
      '此副本包含导出时的记录，可在本页继续填写。';
    const file = new Blob(['<!doctype html>\n' + clone.outerHTML], {
      type: 'text/html;charset=utf-8',
    });
    const a = document.createElement('a'),
      url = URL.createObjectURL(file);
    a.href = url;
    a.download = '椅尺-门店试坐记录.html';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  });
}

function kitPortable() {
  const models = kitModels();
  const documents = models.length ? models : [null];
  const panels = documents
    .map((c) => {
      const id = c?.id || 'generic';
      const title = c ? c.brand + ' · ' + c.name : '通用试坐清单';
      const specs = c
        ? '<p>' +
          kitVersion(c) +
          '</p><p>标示价格 ' +
          cash(c.price) +
          '　座高 ' +
          range(c.seatH) +
          '　座深 ' +
          range(c.depth) +
          '</p><p>' +
          e(c.region || '中国大陆') +
          ' · ' +
          e(c.priceDate || '查询日期未记录') +
          ' · ' +
          e(c.priceNote || '当前报价待确认') +
          '</p>' +
          ext(c.url, '厂商资料') +
          '　' +
          (c.priceUrl ? ext(c.priceUrl, '价格出处') : '') +
          kitWatch(c)
        : '';
      return (
        '<section class="kit-offmodel"><h2>' +
        e(title) +
        '</h2>' +
        specs +
        '<p data-kit-count="' +
        e(id) +
        '">已查 ' +
        (c ? kitDone(id) : 0) +
        ' / ' +
        T.length +
        '</p>' +
        T.map((t) => kitRow(t, id, true, true)).join('') +
        '</section>'
      );
    })
    .join('');
  const title = '椅尺 · 门店试坐清单';
  return (
    '<!doctype html><html lang="zh-CN" data-copy="' +
    kitKey() +
    '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>' +
    title +
    '</title><style>' +
    kitOfflineCSS +
    '</style></head><body><main><header class="off-header"><span>椅尺 / CHAIR ATLAS</span><h1>门店试坐清单</h1><p>' +
    e(new Date().toLocaleDateString('zh-CN', { timeZone: 'Asia/Shanghai' })) +
    ' 导出 · ' +
    (models.length ? models.length + ' 把椅子' : '通用清单') +
    '</p></header><div class="off-controls"><button id="kit-copy">下载更新副本</button><button id="kit-print">打印</button><small id="kit-offline-message" role="status">可直接填写。换浏览器或设备时，下载更新副本以带走记录。</small></div>' +
    kitConditionsHtml(true) +
    panels +
    '</main><script>(' +
    kitOfflineRuntime.toString() +
    ')();</script></body></html>'
  );
}

const kitOfflineCSS = `
.kit-print-value{display:none;white-space:pre-wrap;overflow-wrap:anywhere}@media print{.kit-step>.kit-print-value{display:block}.kit-step .kit-note,.kit-step .kit-pick{display:none}}
*{box-sizing:border-box}html{color:#1b1d1e;background:#f4f1e8;font:16px/1.55 system-ui,"Microsoft YaHei",sans-serif}body{margin:0}main{max-width:54rem;margin:auto;padding:2rem 1.2rem 4rem}h1,h2,h3,p{margin:0 0 .55rem}h1{font-size:2.2rem}h2{font-size:1.5rem}h3{font-size:1.1rem}button,select,textarea{font:inherit;color:inherit}button,select{padding:.52rem .8rem;border:1px solid #9d9384;background:#fff;border-radius:0}button{cursor:pointer}button:first-child{background:#1b1d1e;color:white}a{color:#863f2a}a svg{vertical-align:middle}.off-header{border-bottom:3px solid #1b1d1e;margin-bottom:1rem}.off-header>span{font-size:.85rem;font-weight:750;letter-spacing:.025em}.off-controls{display:flex;flex-wrap:wrap;gap:.6rem;margin-bottom:1.3rem}.off-controls small{width:100%}.kit-conditions,.kit-offmodel{margin:1rem 0 1.5rem}.kit-conditions dl{display:flex;flex-wrap:wrap;gap:.6rem 1.35rem}.kit-conditions dl>div{display:flex;gap:.4rem}.kit-conditions dl dd{margin:0;font-weight:700}.kit-nofit,.kit-watch{margin:.65rem 0}.kit-offmodel>h2{border-top:2px solid #1b1d1e;padding-top:1rem}.kit-step{background:#fff;border:1px solid #c8bead;padding:1rem;margin:.65rem 0;border-radius:0;break-inside:avoid}.kit-stephead{display:flex;align-items:start;justify-content:space-between;gap:1rem}.kit-pass,.kit-source,.kit-note{font-size:.9rem}.kit-step [data-kit-field=note]{width:100%;display:block;margin:.35rem 0;padding:.5rem;border:1px solid #a69b88;border-radius:0}summary{cursor:pointer}.kit-source{margin:.45rem 0 0}.kit-sr{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}.kit-step[data-kit-result=good]{border-left:4px solid #43784f}.kit-step[data-kit-result=bad]{border-left:4px solid #a64132}.kit-step[data-kit-result=unsure]{border-left:4px solid #a57c30}@media(max-width:32rem){main{padding:1.2rem .8rem 3rem}.kit-stephead{display:block}.kit-pick{display:block;margin:0 0 .6rem}}@media print{html{color:#111;background:white;font-size:10pt}main{padding:0}.off-controls,.kit-source,.kit-offmodel>a,.kit-note summary{display:none}.kit-step{padding:.45rem .6rem;margin:.35rem 0}.kit-note{display:block}details::details-content{display:block;content-visibility:visible}textarea{min-height:1.8rem;field-sizing:content;resize:none}select{appearance:none;border:0;padding:0}header h1{font-size:16pt}.kit-offmodel~.kit-offmodel{break-before:page}.kit-step p{margin-bottom:.15rem}@page{margin:12mm}}`;
