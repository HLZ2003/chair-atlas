'use strict';

window.ChairGalleryMotion = (() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const settle = 'cubic-bezier(.19,.79,.25,1)';
  const animations = new Set();
  const overlays = new Set();
  let tour = null;

  function play(node, keyframes, options, name) {
    if (!node || reduced.matches || !node.animate) return;
    const animation = node.animate(keyframes, options);
    animation.id = 'chair-gallery-' + name;
    animations.add(animation);
    animation.finished.then(
      () => animations.delete(animation),
      () => animations.delete(animation),
    );
    return animation;
  }

  function transient(node, animation) {
    if (!animation) {
      node.remove();
      return;
    }
    overlays.add(node);
    const remove = () => {
      node.remove();
      overlays.delete(node);
    };
    animation.finished.then(remove, remove);
  }

  function reset() {
    for (const a of animations) a.cancel();
    animations.clear();
    for (const node of overlays) node.remove();
    overlays.clear();
  }

  function capture(gallery) {
    const image = gallery.querySelector('.hero-chair');
    if (!image || reduced.matches) {
      reset();
      return null;
    }
    // Sample the displayed position before cancelling a flight that may still be in progress.
    const marker = gallery.querySelector('.locator');
    const mount = marker.offsetParent;
    const computed = getComputedStyle(marker);
    const frame = {
      image: image.getBoundingClientRect(),
      url: image.currentSrc || image.src,
      opacity: Number(getComputedStyle(mount).opacity),
      point: [
        100 * parseFloat(computed.left) / mount.clientWidth,
        100 * parseFloat(computed.top) / mount.clientHeight,
      ],
      selected: gallery.querySelector('[data-exhibit][aria-pressed="true"]').getBoundingClientRect(),
    };
    reset();
    return frame;
  }

  function moveRail(gallery, previous) {
    const rail = gallery.querySelector('.exhibit-rail');
    const selected = rail.querySelector('[aria-pressed="true"]');
    const rect = selected.getBoundingClientRect();
    const cursor = document.createElement('span');
    cursor.className = 'chair-rail-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    cursor.style.left = rect.left - rail.getBoundingClientRect().left + 'px';
    cursor.style.width = rect.width + 'px';
    rail.append(cursor);
    transient(cursor, play(cursor, [
      {transform: `translateX(${previous.left - rect.left}px)`},
      {transform: 'translateX(0)'},
    ], {duration: 620, easing: settle}, 'rail'));
  }

  function exchange(gallery, frame, order, from, to) {
    if (!frame || reduced.matches) return;
    const stage = gallery.querySelector('.gallery-stage');
    const mount = stage.querySelector('.stage-object');
    const incoming = stage.querySelector('.object-wrap');
    const rect = mount.getBoundingClientRect();
    const old = frame.image;
    let delta = order.indexOf(to) - order.indexOf(from);
    if (Math.abs(delta) > order.length / 2) delta -= Math.sign(delta) * order.length;
    const dir = Math.sign(delta) || 1;
    const travel = Math.min(410, rect.width * .88) * dir;
    const outgoing = document.createElement('img');
    outgoing.className = 'chair-exit-frame';
    outgoing.src = frame.url;
    outgoing.alt = '';
    outgoing.setAttribute('aria-hidden','true');
    Object.assign(outgoing.style, {
      left: old.left - rect.left + 'px',
      top: old.top - rect.top + 'px',
      width: old.width + 'px',
      height: old.height + 'px',
    });
    mount.append(outgoing);
    transient(outgoing, play(outgoing, [
      {transform:'translateX(0) scale(1)',opacity:frame.opacity},
      {transform:`translateX(${-travel * .54}px) scale(.79)`,opacity:.87 * frame.opacity,offset:.55},
      {transform:`translateX(${-travel}px) scale(.53)`,opacity:0},
    ], {duration:650,easing:'cubic-bezier(.41,.06,.58,.93)'}, 'outgoing'));
    incoming.style.transformOrigin = '50% 88%';
    play(incoming, [
      {transform:`translateX(${travel}px) scale(.53)`,opacity:.13},
      {transform:`translateX(${travel * .55}px) scale(.75)`,opacity:.86,offset:.35},
      {transform:`translateX(${-dir * 4}px) scale(1.012)`,opacity:1,offset:.82},
      {transform:'translateX(0) scale(1)',opacity:1},
    ], {duration:850,easing:'cubic-bezier(.24,.24,.22,1)'}, 'incoming');
    play(stage.querySelector('.orbit'), [
      {transform:`translateX(${dir * 17}%) scaleX(.7)`,opacity:.35},
      {transform:'none',opacity:1},
    ], {duration:760,easing:settle}, 'floor');
    play(stage.querySelector('h1'), [
      {clipPath:'inset(0 0 92% 0)',transform:'translateY(16px)'},
      {clipPath:'inset(0)',transform:'translateY(0)'},
    ], {duration:580,easing:settle}, 'model-name');
    play(stage.querySelector('.lens .macro'), [
      {transform:'scale(.72)',opacity:.35}, {transform:'scale(1)',opacity:1},
    ], {duration:600,easing:settle}, 'new-material');
    moveRail(gallery, frame.selected);
  }

  function inspect(gallery, frame, point) {
    if (!frame || reduced.matches) return;
    const wrap = gallery.querySelector('.object-wrap');
    const marker = wrap.querySelector('.locator');
    const camera = gallery.querySelector('.lens .macro');
    wrap.style.transformOrigin = point[0] + '% ' + point[1] + '%';
    play(wrap, [
      {transform:'scale(1)'},
      {transform:'scale(1.13)',offset:.38},
      {transform:'scale(1.10)',offset:.60},
      {transform:'scale(1)'},
    ], {duration:960,easing:'cubic-bezier(.25,.3,.26,1)'}, 'part-camera');
    const start = {left: frame.point[0] + '%', top: frame.point[1] + '%'};
    const end = {left: point[0] + '%', top: point[1] + '%'};
    play(marker, [start,end], {duration:480,easing:settle}, 'locator');
    const bracket = document.createElement('i');
    bracket.className = 'chair-focus-frame';
    bracket.setAttribute('aria-hidden','true');
    Object.assign(bracket.style, end);
    wrap.append(bracket);
    transient(bracket, play(bracket, [
      {...start,transform:'scale(.72)',opacity:.45},
      {...end,transform:'scale(1.25)',opacity:1,offset:.44},
      {...end,transform:'scale(1)',opacity:1,offset:.72},
      {...end,transform:'scale(1)',opacity:0},
    ], {duration:1080,easing:settle}, 'focus'));
    play(camera, [
      {clipPath:'circle(13% at 50% 50%)',transform:'scale(1.32)'},
      {clipPath:'circle(75% at 50% 50%)',transform:'scale(1)'},
    ], {duration:680,easing:settle}, 'optic');
    play(gallery.querySelector('.lens-metric strong'), [
      {transform:'translateY(10px)',opacity:.44}, {transform:'translateY(0)',opacity:1},
    ], {duration:510,easing:settle}, 'part-reading');
  }

  function firstLook() {
    const stage = document.querySelector('#gallery .gallery-stage');
    if (!stage || reduced.matches) return;
    const wrap = stage.querySelector('.object-wrap');
    wrap.style.transformOrigin = '50% 42%';
    play(wrap, [
      {transform:'translate(3%,-2%) scale(1.45)',clipPath:'inset(9% 0 16% 0)',opacity:.53},
      {opacity:1,offset:.36},
      {transform:'translate(0,0) scale(1)',clipPath:'inset(0%)'},
    ], {duration:1180,easing:'cubic-bezier(.16,.72,.24,1)'}, 'opening');
    play(stage.querySelector('.stage-grid'), [
      {transform:'translateY(-36px)',opacity:0}, {transform:'translateY(0)',opacity:.32},
    ], {duration:1060,easing:settle}, 'opening-grid');
    play(stage.querySelector('.orbit'), [
      {transform:'scaleX(.25)',opacity:0},{transform:'scaleX(1)',opacity:1},
    ], {duration:1000,easing:settle}, 'opening-floor');
  }

  function stopTour() {
    if (!tour) return;
    clearTimeout(tour.timer);
    const button = tour.gallery.querySelector('[data-gallery-tour]');
    button.setAttribute('aria-pressed','false');
    button.querySelector('span').textContent = '播放展柜';
    tour = null;
  }

  function startTour(gallery) {
    const ids = [...gallery.querySelectorAll('[data-exhibit]')].map(b => b.dataset.exhibit);
    if (ids.length < 2) return;
    const button = gallery.querySelector('[data-gallery-tour]');
    button.setAttribute('aria-pressed','true');
    button.querySelector('span').textContent = '暂停展柜';
    tour = {gallery, timer:0};
    let remaining = ids.length;
    function advance() {
      if (!tour || !gallery.isConnected || document.hidden || !remaining) {
        stopTour();
        return;
      }
      const selection = galleryState();
      const next = ids[(ids.indexOf(selection.id) + 1) % ids.length];
      updateGallery(next, selection.part, true);
      remaining--;
      tour.timer = setTimeout(advance, remaining ? 2600 : 900);
    }
    advance();
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('[data-gallery-tour]');
    if (button) {
      if (tour) {stopTour(); reset();}
      else startTour(button.closest('.gallery'));
    } else if (event.target.closest('[data-exhibit],[data-part],.locator,.stage-actions a')) {
      stopTour();
    }
  });
  window.addEventListener('hashchange', () => {stopTour(); reset();});
  window.addEventListener('pagehide', () => {stopTour(); reset();});
  window.addEventListener('resize', reset);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {stopTour(); reset();}
  });
  reduced.addEventListener('change', () => {
    if (reduced.matches) {stopTour(); reset();}
  });
  document.addEventListener('DOMContentLoaded', firstLook, {once:true});
  return {capture, exchange, inspect};
})();
