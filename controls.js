let fitDraft = { ...state.fit };
try {
  fitDraft = { ...state.fit, ...JSON.parse(sessionStorage.getItem('chair-fit-draft') || '{}') };
} catch {}
function rememberDraft() {
  try {
    sessionStorage.setItem('chair-fit-draft', JSON.stringify(fitDraft));
  } catch {}
}
function readFit(form) {
  const data = new FormData(form);
  return Object.fromEntries(
    Object.keys(emptyFit).map((k) => [
      k,
      k === 'shared' || k === 'seatStrict' ? data.has(k) : String(data.get(k) || '').trim(),
    ]),
  );
}
function saveMutation(c, key) {
  const items = state[key];
  const added = !items.includes(c.id);
  if (added && key === 'compare' && items.length >= 3) {
    notify('对比栏已有 3 款，请在同屏对比中移除一款。');
    return false;
  }
  if (added) items.push(c.id);
  else state[key] = items.filter((id) => id !== c.id);
  if (key === 'saved' && added) state.active = c.id;
  persist();
  notify(
    (key === 'saved'
      ? added
        ? '已存入试坐夹'
        : '已从试坐夹移出'
      : added
        ? '已加入对比'
        : '已从对比移除') +
      ' · ' +
      c.name,
  );
  return true;
}
function redraw(btn) {
  const y = window.scrollY,
    act = btn?.dataset.act,
    id = btn?.dataset.id;
  render();
  if (act) {
    [...main.querySelectorAll('[data-act]')]
      .find((x) => x.dataset.act === act && x.dataset.id === id)
      ?.focus({ preventScroll: true });
  }
  window.scrollTo(0, y);
}
function goCatalog(fresh = false) {
  beforeLeave();
  if (fresh) {
    returnSpots.delete('catalog');
  }
  go('catalog');
}
document.addEventListener('submit', (ev) => {
  if (ev.target.id !== 'fit-form') return;
  ev.preventDefault();
  fitDraft = readFit(ev.target);
  state.fit = { ...fitDraft };
  rememberDraft();
  state.band = 0;
  state.query = '';
  state.feature = '';
  state.view = 'candidate';
  persist();
  goCatalog(true);
});
document.addEventListener('input', (ev) => {
  const el = ev.target;
  if (typeof handleKitChange === 'function' && handleKitChange(el)) return;
  if (el.closest('#fit-form')) {
    fitDraft = readFit(el.form);
    rememberDraft();
  }
  if (el.id === 'catalog-q') {
    state.query = el.value;
    state.view = 'candidate';
    persist();
    document.querySelector('#catalog-results').innerHTML = resultList();
  }
});
document.addEventListener('change', (ev) => {
  const el = ev.target;
  if (typeof handleKitChange === 'function' && handleKitChange(el)) return;
  if (el.name === 'shared') {
    fitDraft = readFit(el.form);
    document.getElementById('second-seat').hidden = !el.checked;
    el.form.elements.second.disabled = !el.checked;
  }
  if (el.id === 'sort') {
    state.sort = el.value;
    persist();
    document.querySelector('#catalog-results').innerHTML = resultList();
    document.querySelector('#sort')?.focus({ preventScroll: true });
  }
  if (el.id === 'addcompare' && el.value) {
    if (saveMutation(get(el.value), 'compare')) {
      render();
      (document.querySelector('#addcompare') || main.querySelector('.cmp-name'))?.focus({
        preventScroll: true,
      });
    }
  }
});
document.addEventListener('click', (ev) => {
  const skip = ev.target.closest('.skip');
  if (skip) {
    ev.preventDefault();
    main.focus();
    return;
  }
  const b = ev.target.closest('button');
  if (!b) return;
  if (typeof handleKitClick === 'function' && handleKitClick(b)) return;
  const { act, id } = b.dataset,
    c = get(id);
  if (act === 'save' || act === 'compare') {
    if (c && saveMutation(c, act === 'save' ? 'saved' : 'compare')) redraw(b);
    return;
  }
  if (act === 'pin') {
    const pop = document.getElementById('pin-read');
    const open = b.getAttribute('aria-expanded') !== 'true';
    document.querySelectorAll('.pin').forEach((p) => p.setAttribute('aria-expanded', 'false'));
    pop.hidden = !open;
    if (open) {
      b.setAttribute('aria-expanded', 'true');
      pop.innerHTML =
        '<div><b>' +
        pinInfo[id][0] +
        '</b><button data-act="closepin" data-id="' +
        id +
        '" aria-label="关闭试坐要点">' +
        ic('x', 16) +
        '</button></div><p>' +
        pinInfo[id][1] +
        '</p>';
    }
    return;
  }
  if (act === 'closepin') {
    const p = document.querySelector('.pin[aria-expanded="true"]');
    p?.click();
    p?.focus();
    return;
  }
  if (act === 'homeBand' || act === 'unknown') {
    state.band = act === 'unknown' ? 5 : Number(id);
    state.view = 'candidate';
    state.query = '';
    state.feature = '';
    persist();
    goCatalog(true);
    return;
  }
  if (act === 'band' || act === 'resultView') {
    if (act === 'band') {
      state.band = Number(id);
      state.view = 'candidate';
    } else state.view = id;
    persist();
    redraw(b);
    return;
  }
  if (act === 'clearFit' || act === 'clearCatalog') {
    state.fit = { ...emptyFit };
    fitDraft = { ...emptyFit };
    rememberDraft();
    state.view = 'candidate';
    if (act === 'clearCatalog') {
      state.query = '';
      state.feature = '';
      state.band = 0;
    }
    persist();
    render();
    main.querySelector('#catalog-q')?.focus({ preventScroll: true });
    return;
  }
  if (act === 'resetFit') {
    fitDraft = { ...emptyFit };
    rememberDraft();
    render();
    document.getElementById('f-budget').focus();
    return;
  }
  if (act === 'scenario') {
    fitDraft =
      id === 'small'
        ? { ...emptyFit, budget: '1000', clear: '61' }
        : { ...emptyFit, shared: true, seatStrict: true, seat: '44', second: '53' };
    rememberDraft();
    render();
    document.getElementById('f-budget').focus();
    notify('已填入示例，可修改后查看结果');
  }
});
document.addEventListener('keydown', (ev) => {
  if (ev.key === 'Escape' && document.querySelector('.pin[aria-expanded="true"]')) {
    const b = document.querySelector('.pin[aria-expanded="true"]');
    b.click();
    b.focus();
  }
});
render();
