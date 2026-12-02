'use strict';

/* Keep the selected part, product and measurements in their real controls. Only
   the previous image is duplicated while the inspection camera changes framing. */
(() => {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const available = () => !preference.matches && typeof Element.prototype.animate === 'function';
  const running = new Set();
  const captures = new WeakMap();
  const cameraEase = 'cubic-bezier(.2,.72,.19,1)';

  function play(element, name, frames, timing) {
    if (!element || !available()) return null;
    const animation = element.animate(frames, timing);
    animation.id = name;
    running.add(animation);
    animation.finished.then(() => running.delete(animation), () => running.delete(animation));
    return animation;
  }

  function settle() {
    for (const animation of running) animation.cancel();
    running.clear();
    document.querySelectorAll('[data-inspection-overlay]').forEach((el) => el.remove());
  }
  preference.addEventListener('change', settle);
  window.addEventListener('hashchange', settle);

  function partCapture(event) {
    const button = event.target.closest('[data-context="detail"][data-part]');
    if (!button || !available() || button.getAttribute('aria-pressed') === 'true') return;
    const box = button.closest('.inspection');
    const oldPart = box.querySelector('[data-context="detail"][aria-pressed="true"]')?.dataset.part;
    const oldImage = box.querySelector('.inspect-image');
    const model = get(route().split('/')[1]);
    if (!oldPart || !oldImage || !model) return;
    settle();
    captures.set(event, {
      before: oldPart, after: button.dataset.part, model, image: oldImage.cloneNode(true)
    });
  }

  function partTransition(event) {
    const shot = captures.get(event);
    if (!shot || !available()) return;
    const box = document.querySelector('#inspector .inspection');
    const actual = box?.querySelector('[data-context="detail"][aria-pressed="true"]');
    if (actual?.dataset.part !== shot.after || route().split('/')[1] !== shot.model.id) return;
    const art = box.querySelector('.inspection-art');
    const image = box.querySelector('.inspect-image');
    const bounds = art.getBoundingClientRect();
    const before = partInfo(shot.model, shot.before).point;
    const after = partInfo(shot.model, shot.after).point;
    const dx = (after[0] - before[0]) * Math.min(bounds.width / 100, 3);
    const dy = (after[1] - before[1]) * Math.min(bounds.height / 100, 3);
    const movingIn = shot.before === 'whole';
    const movingOut = shot.after === 'whole';
    const former = shot.image;
    former.classList.add('inspection-last-image');
    former.setAttribute('data-inspection-overlay', '');
    former.setAttribute('aria-hidden', 'true');
    former.style.transformOrigin = after[0] + '% ' + after[1] + '%';
    art.append(former);

    const departing = play(former, 'chair-lens-leave', [
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { opacity: .93, offset: .22 },
      { transform: `translate(${-dx}px,${-dy}px) scale(${movingIn ? 1.95 : movingOut ? .73 : 1.23})`, opacity: 0 }
    ], { duration: 590, easing: cameraEase });
    departing?.finished.then(() => former.remove(), () => former.remove());

    image.style.transformOrigin = (movingOut ? before : after).join('% ') + '%';
    play(image, 'chair-lens-arrive', [
      { transform: `translate(${dx * .6}px,${dy * .6}px) scale(${movingOut ? 1.65 : .81})`, opacity: .22 },
      { opacity: 1, offset: .64 },
      { transform: 'translate(0,0) scale(1)', opacity: 1 }
    ], { duration: 740, easing: cameraEase });

    // Four corners frame the image; they identify a focus area, not a ruler.
    const finder = document.createElement('span');
    finder.className = 'inspection-finder';
    finder.setAttribute('data-inspection-overlay', '');
    finder.setAttribute('aria-hidden', 'true');
    art.append(finder);
    const focus = play(finder,'chair-lens-focus', [
      { transform: `translate(calc(-50% + ${-dx * .45}px),calc(-50% + ${-dy * .45}px)) scale(1.22)`, opacity: 0 },
      { opacity: .95, offset: .20 },
      { transform: 'translate(-50%,-50%) scale(.84)', opacity: .95, offset: .72 },
      { transform: 'translate(-50%,-50%) scale(.84)', opacity: 0 }
    ], { duration: 785, easing: cameraEase });
    focus?.finished.then(() => finder.remove(), () => finder.remove());

    // This bracket belongs to the numerical readout, never a measuring overlay
    // on a perspective illustration. Unknown data and absent parts get no line.
    const readout = box.querySelector('.readout');
    if (/\d/.test(readout.querySelector('b').textContent)) {
      const bracket = document.createElement('span');
      bracket.className = 'inspection-caliper';
      bracket.setAttribute('aria-hidden', 'true');
      readout.append(bracket);
      play(bracket, 'chair-measure-bracket', [
        { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }
      ], { duration: 600, delay: 95, easing: cameraEase, fill: 'backwards' });
    }
  }

  document.addEventListener('click', partCapture, true);
  document.addEventListener('click', partTransition);

  function beforeMetric() {
    if (!available()) return null;
    const picker = document.getElementById('desk-metric');
    if (!picker) return null;
    const positions = new Map();
    document.querySelectorAll('.desk-reading[data-slot]').forEach((cell) => {
      const track = cell.querySelector('.desk-track');
      const band = track?.querySelector('.desk-span,.desk-dot');
      if (!band) return;
      const trackBounds = track.getBoundingClientRect();
      const bandBounds = band.getBoundingClientRect();
      if (trackBounds.width > 0) {
        positions.set(cell.dataset.slot, {
          x: (bandBounds.left - trackBounds.left) / trackBounds.width,
          width: bandBounds.width / trackBounds.width
        });
      }
    });
    // The native select has already changed when the user invokes its handler.
    const oldMetric = document.querySelector('.desk-matrix th[scope="row"]')?.id;
    return { oldMetric, positions };
  }

  function afterMetric(previous) {
    if (!previous || !available()) return;
    const rowHeading = document.querySelector('.desk-matrix th[scope="row"]');
    if (!rowHeading || rowHeading.id === previous.oldMetric) return;
    settle();
    const from = cmpMetrics.find((metric) => 'desk-row-' + metric.id === previous.oldMetric);
    const to = cmpMetrics.find((metric) => 'desk-row-' + metric.id === rowHeading.id);
    const comparableUnits = from?.unit && from.unit === to?.unit;
    document.querySelectorAll('.desk-reading[data-slot]').forEach((cell, index) => {
      const content = cell.querySelector('.desk-reading-data');
      const band = cell.querySelector('.desk-track .desk-span,.desk-track .desk-dot');
      const original = previous.positions.get(cell.dataset.slot);
      const delay = 38 * index;
      play(content,'chair-compare-reading', [
        { transform: 'translateY(16px)', opacity: .28 },
        { transform: 'translateY(0)', opacity: 1 }
      ], { duration: 405, delay, easing: cameraEase, fill: 'backwards' });
      if (!band) return;
      if (comparableUnits && original) {
        play(band, 'chair-compare-interval', [
          { left: original.x * 100 + '%', width: original.width * 100 + '%' },
          { left: band.style.left, width: band.style.width }
        ], { duration: 650, delay, easing: cameraEase, fill: 'backwards' });
      } else {
        const track = cell.querySelector('.desk-track');
        play(track, 'chair-compare-scale-reveal', [
          { clipPath: 'inset(-8px 100% -8px -5px)' }, { clipPath: 'inset(-8px -7px -8px -5px)' }
        ], { duration: 560, delay, easing: cameraEase, fill: 'backwards' });
      }
    });
  }
  window.ChairDetailMotion = { beforeMetric, afterMetric };
})();
