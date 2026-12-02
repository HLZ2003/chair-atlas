'use strict';

// Preserve a view of the selected product while the router swaps the page under it.
// Only this disposable image layer moves. The real buttons keep their focus and hit areas.
const chairRouteMotion = (() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let pendingFrame = 0;
  let floatingArt = null;
  let running = [];

  function clear() {
    cancelAnimationFrame(pendingFrame);
    pendingFrame = 0;
    for (const animation of running) animation.cancel();
    running = [];
    floatingArt?.remove();
    floatingArt = null;
  }

  function targetFor(view, id) {
    if (view === 'detail') return main.querySelector('.inspect-image .macro, .inspect-whole');
    if (view === 'home') {
      if (main.querySelector('.gallery-stage')?.dataset.model === id) {
        return main.querySelector('.hero-chair');
      }
      return main.querySelector(`.home-samples a[href="#detail/${CSS.escape(id)}"] img`);
    }
    return main.querySelector(`.model-image[href="#detail/${CSS.escape(id)}"] img`);
  }

  function frameOf(el) {
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    if (rect.width < 8 || rect.height < 8 || rect.top >= innerHeight - 16 || rect.bottom < 32) return null;
    let { x, y, width, height } = rect;
    if (el.tagName === 'IMG' && el.naturalWidth) {
      const css = getComputedStyle(el);
      const left = parseFloat(css.paddingLeft), top = parseFloat(css.paddingTop);
      const w = width - left - parseFloat(css.paddingRight), h = height - top - parseFloat(css.paddingBottom);
      const scale = Math.min(w / el.naturalWidth, h / el.naturalHeight);
      width = el.naturalWidth * scale;
      height = el.naturalHeight * scale;
      x += left + (w - width) / 2;
      y += top + (h - height) / 2;
    }
    return { x, y, width, height };
  }

  function prepare(oldRoute, newRoute) {
    clear();
    if (reduced.matches || document.hidden || !Element.prototype.animate) return null;
    const [from, oldId] = oldRoute.split('/');
    const [to, newId] = newRoute.split('/');
    const entering = to === 'detail' && (from === 'catalog' || from === 'home');
    const leaving = from === 'detail' && (to === 'catalog' || to === 'home');
    if (!entering && !leaving) return null;
    const id = entering ? newId : oldId, el = targetFor(from, id);
    const rect = frameOf(el);
    if (!rect) return null;
    const art = el.cloneNode(true);
    art.removeAttribute('id');
    Object.assign(art.style, {width:'100%',height:'100%',maxWidth:'none',maxHeight:'none',
      left:'0',top:'0',padding:'0',margin:'0',position:'absolute',transform:'none',filter:'none'});
    return {id, to, newRoute, entering, rect, art};
  }

  function play(shot) {
    if (!shot) return;
    pendingFrame = requestAnimationFrame(() => {
      pendingFrame = 0;
      if (reduced.matches || route() !== shot.newRoute) return;
      const target = targetFor(shot.to, shot.id), dest = frameOf(target);
      if (!dest) return;
      const from = shot.rect;
      const ghost = document.createElement('div');
      ghost.setAttribute('aria-hidden','true');
      ghost.inert = true;
      Object.assign(ghost.style, {position:'fixed',zIndex:'20',pointerEvents:'none',overflow:'hidden',
        top:from.y+'px',left:from.x+'px',width:from.width+'px',height:from.height+'px',
        transformOrigin:'center',contain:'layout paint'});
      ghost.append(shot.art);
      document.body.append(ghost);
      floatingArt = ghost;

      const dx = dest.x + dest.width / 2 - from.x - from.width / 2;
      const dy = dest.y + dest.height / 2 - from.y - from.height / 2;
      const scale = Math.min(dest.width/from.width, dest.height/from.height);
      const end = `translate(${dx}px,${dy}px) scale(${scale})`;
      const duration = shot.entering ? 620 : 480;
      const timing = {duration, easing:'cubic-bezier(.34,0,.16,1)'};
      const travel = ghost.animate([
        {transform:'none',opacity:1}, {offset:.64,opacity:.9}, {transform:end,opacity:0}
      ], timing);
      travel.id = 'chair-model-travel';
      const reveal = target.animate([
        {opacity:0,clipPath:'inset(9% 11% 9% 11%)'},
        {offset:.48,opacity:.08}, {opacity:1,clipPath:'inset(0%)'}
      ], timing);
      reveal.id = 'chair-model-arrival';
      running = [travel, reveal];
      travel.onfinish = () => { if (floatingArt === ghost) clear(); };
    });
  }
  reduced.addEventListener('change', clear);
  document.addEventListener('pointerdown', clear, true);
  document.addEventListener('keydown', clear, true);
  document.addEventListener('visibilitychange', clear);
  return {prepare, play};
})();
