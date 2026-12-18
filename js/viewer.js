/* العارض (Lightbox) + صفحة المجموعات + صفحات الأقسام */
window.Viewer = (() => {
'use strict';
const $ = s => document.querySelector(s);
const A = window.APP, el = A.el;
const ALL = window.GALLERY;
const byId = id => ALL.find(g => g.id === id);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let lastFocus = null;

/* ═════ Lightbox ═════ */
const lb = $('#lb'), stage = $('#lb-stage'), img = $('#lb-img'), dots = $('#lb-dots');
const S = { list: [], i: 0, ctx: null, scale: 1, tx: 0, ty: 0, z: 1, scroll: false, ptrs: new Map(), pinch0: 0, scale0: 1, drag: null, slide: 0 };
let onIndex = null, onClose = null;

function title(it) {
  const T = A.L.gallery[it.id];
  return T ? T.title : '';
}
const NS = 'http://www.w3.org/2000/svg';
function swIcon(k) {
  /* شعار البرنامج بشكله الرسمي المعروف (مسار الأيقونة) بألوان أدوبي */
  const d = window.SW[k], svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('aria-hidden', 'true');
  const base = document.createElementNS(NS, 'rect'); base.setAttribute('x', 0); base.setAttribute('y', .3); base.setAttribute('width', 24); base.setAttribute('height', 23.4); base.setAttribute('rx', 4.25); base.setAttribute('fill', d.fg);
  const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d.d); p.setAttribute('fill', d.bg); p.setAttribute('stroke', d.fg); p.setAttribute('stroke-width', .7); p.setAttribute('fill-rule', 'evenodd');
  svg.append(base, p); return svg;
}
function row(label, node) {
  const d = el('div', 'lb-row'); d.appendChild(el('h3', '', label)); d.appendChild(node); return d;
}
function paintInfo(it) {
  const L = A.L, T = L.gallery[it.id] || { title: '', category: '' }, W = (window.WORKS || {})[it.id] || {}, X = W[A.lang] || {}, U = L.ui.work;
  $('#lb-cat').textContent = T.category;
  $('#lb-title').textContent = T.title;
  const rows = $('#lb-rows'); rows.replaceChildren();
  if (X.overview) rows.appendChild(row(U.overview, el('p', '', X.overview)));
  if (X.type) rows.appendChild(row(U.type, el('p', '', X.type)));
  if (W.sw && W.sw.length) {
    const box = el('div', 'lb-sw');
    W.sw.forEach(k => { const sp = el('span'); sp.append(swIcon(k), document.createTextNode(window.SW[k].name)); box.appendChild(sp); });
    rows.appendChild(row(U.software, box));
  }
  if (X.skills && X.skills.length) { const box = el('div', 'lb-tags'); X.skills.forEach(k => box.appendChild(el('span', '', k))); rows.appendChild(row(U.skills, box)); }
  if (X.role) rows.appendChild(row(U.role, el('p', '', X.role)));
  $('#lb-info').scrollTop = 0;
}
function paintCaption() {
  const it = S.list[S.i], L = A.L, sl = it.slides;
  paintInfo(it);
  const cnt = $('#lb-count'); cnt.textContent = `${A.pad(S.i + 1)} ${L.ui.lb.of} ${A.pad(S.list.length)}`;
  if (sl) { const sp = el('span', 'lb-sl', `  ·  ${L.ui.work.slides} ${A.pad(S.slide + 1)}/${A.pad(sl.length)}`); cnt.appendChild(sp); }
  img.alt = title(it) + (sl ? ` ${A.pad(S.slide + 1)}` : '');
  dots.replaceChildren();
  if (sl) sl.forEach((_, k) => dots.appendChild(el('i', k === S.slide ? 'on' : '')));
  $('#lb-prev').hidden = $('#lb-next').hidden = S.list.length < 2;
  const f = $('#lb-full'); f.textContent = lb.classList.contains('full') ? L.ui.work.exitFull : L.ui.work.full;
}
function baseWidth() { return Math.min(stage.clientWidth - (innerWidth < 760 ? 0 : 80), 1100); }
function applyTransform() {
  if (S.scroll) { img.style.transform = ''; img.style.width = baseWidth() * S.z + 'px'; return; }
  img.style.transform = `translate(${S.tx}px,${S.ty}px) scale(${S.scale})`;
  stage.classList.toggle('zoomed', S.scale > 1.02);
}
function clampPan() {
  if (S.scroll) return;
  if (S.scale <= 1) { S.tx = S.ty = 0; return; }
  const r = img.getBoundingClientRect(), w = r.width / S.scale * S.scale, h = r.height;
  const mx = Math.max(0, (w - stage.clientWidth) / 2 + 40), my = Math.max(0, (h - stage.clientHeight) / 2 + 40);
  S.tx = Math.max(-mx, Math.min(mx, S.tx)); S.ty = Math.max(-my, Math.min(my, S.ty));
}
function zoomTo(s, cx, cy) {
  if (S.scroll) { S.z = Math.max(1, Math.min(3, s)); applyTransform(); return; }
  s = Math.max(1, Math.min(6, s));
  if (cx != null) {                                   // keep the point under the cursor fixed
    const r = stage.getBoundingClientRect(), ox = cx - (r.left + r.width / 2) - S.tx, oy = cy - (r.top + r.height / 2) - S.ty, k = s / S.scale;
    S.tx -= ox * (k - 1); S.ty -= oy * (k - 1);
  }
  S.scale = s; clampPan(); applyTransform();
}
function resetZoom() { S.scale = 1; S.tx = S.ty = 0; S.z = 1; applyTransform(); stage.scrollTop = 0; stage.scrollLeft = 0; }
function actualSize() {
  const it = S.list[S.i];
  if (S.scroll) { S.z = Math.min(3, it.w / baseWidth()); applyTransform(); return; }
  const shown = img.offsetWidth || 1; zoomTo(Math.min(6, it.w / shown));
}
function show(i, dir, slide) {
  S.i = (i + S.list.length) % S.list.length;
  const it = S.list[S.i];
  S.slide = it.slides ? Math.max(0, Math.min(it.slides.length - 1, slide || 0)) : 0;
  const srcOf = x => x.slides ? x.slides[S.slide].src : x.src;
  S.scroll = !!it.scroll;
  stage.classList.toggle('lb-scroll', S.scroll);
  stage.classList.add('loading');
  img.classList.remove('in');
  img.style.width = ''; img.style.transform = '';
  const tmp = new Image();
  tmp.onload = tmp.onerror = () => {
    if (S.list[S.i] !== it) return;
    img.src = srcOf(it); resetZoom(); stage.classList.remove('loading');
    img.style.setProperty('--from', dir ? (dir * 40) + 'px' : '0px');
    void img.offsetWidth; img.classList.add('in');
  };
  tmp.src = srcOf(it);
  paintCaption();
  [S.i + 1, S.i - 1].forEach(k => { if (S.list.length > 1) { const n = S.list[(k + S.list.length) % S.list.length], p = new Image(); p.src = n.slides ? n.slides[0].src : n.src; } });
  if (onIndex) onIndex(S.i);
}
/* السحب والأسهم: داخل الكاروسيل تنتقل الشرائح أولًا ثم العمل التالي */
function step(d) {
  const it = S.list[S.i];
  if (it.slides) {
    const k = S.slide + d;
    if (k >= 0 && k < it.slides.length) { show(S.i, d, k); return; }
  }
  workStep(d);
}
function workStep(d) {
  if (S.list.length < 2) return;
  const j = (S.i + d + S.list.length) % S.list.length, n = S.list[j];
  show(j, d, n.slides && d < 0 ? n.slides.length - 1 : 0);
}
function open(list, i, ctx, cbs) {
  S.list = list; S.ctx = ctx || null; onIndex = cbs && cbs.onIndex; onClose = cbs && cbs.onClose;
  if (lb.hidden) { lastFocus = document.activeElement; lb.hidden = false; void lb.offsetWidth; lb.classList.add('open'); $('#lb-x').focus({ preventScroll: true }); }
  show(i);
}
function close() {
  if (lb.hidden) return;
  setFull(false);
  lb.classList.remove('open');
  setTimeout(() => { if (!lb.classList.contains('open')) { lb.hidden = true; img.removeAttribute('src'); } }, 300);
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}
/* ملء الشاشة: يُخفي المعلومات ويُكبّر التصميم دون قص */
const fullBtn = $('#lb-full');
function setFull(on) {
  if (lb.classList.contains('full') === on) return;
  lb.classList.toggle('full', on); fullBtn.setAttribute('aria-pressed', on);
  if (on) { try { if (lb.requestFullscreen) lb.requestFullscreen().catch(() => {}); } catch (e) {} }
  else if (document.fullscreenElement) { try { document.exitFullscreen(); } catch (e) {} }
  fullBtn.textContent = on ? A.L.ui.work.exitFull : A.L.ui.work.full;
  requestAnimationFrame(() => { if (!lb.hidden) { resetZoom(); } });
}
fullBtn.onclick = () => setFull(!lb.classList.contains('full'));
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && lb.classList.contains('full')) setFull(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !lb.hidden && lb.classList.contains('full')) { e.stopImmediatePropagation(); setFull(false); } }, true);
$('#lb-x').onclick = () => Router.up();
$('#lb-prev').onclick = () => workStep(A.DIR < 0 ? 1 : -1);   // arrows are mirrored in RTL: the arrow on the right goes back
$('#lb-next').onclick = () => workStep(A.DIR < 0 ? -1 : 1);
$('#lb-in').onclick = () => zoomTo((S.scroll ? S.z : S.scale) * 1.5);
$('#lb-out').onclick = () => zoomTo((S.scroll ? S.z : S.scale) / 1.5);
$('#lb-fit').onclick = resetZoom;
$('#lb-act').onclick = actualSize;
addEventListener('keydown', e => {
  if (lb.hidden) return;
  const k = e.key;
  if (k === 'ArrowRight') step(A.DIR < 0 ? -1 : 1); else if (k === 'ArrowLeft') step(A.DIR < 0 ? 1 : -1);
  else if (k === '+' || k === '=') $('#lb-in').click(); else if (k === '-') $('#lb-out').click(); else if (k === '0') resetZoom();
});
stage.addEventListener('wheel', e => {
  if (lb.hidden || S.scroll) return;
  e.preventDefault();
  zoomTo(S.scale * (e.deltaY < 0 ? 1.15 : 1 / 1.15), e.clientX, e.clientY);
}, { passive: false });
stage.addEventListener('dblclick', e => {
  if (S.tapAt && performance.now() - S.tapAt < 700) return;
  if (S.scroll) { S.z = S.z > 1 ? 1 : 2; applyTransform(); return; }
  S.scale > 1.02 ? resetZoom() : zoomTo(2.5, e.clientX, e.clientY);
});
stage.addEventListener('pointerdown', e => {
  if (e.target.closest('button')) return;
  S.ptrs.set(e.pointerId, [e.clientX, e.clientY]);
  if (S.ptrs.size === 2) { const [a, b] = [...S.ptrs.values()]; S.pinch0 = Math.hypot(a[0] - b[0], a[1] - b[1]); S.scale0 = S.scale; S.drag = null; }
  else S.drag = { x: e.clientX, y: e.clientY, tx: S.tx, ty: S.ty, moved: false };
  if (!S.scroll) stage.setPointerCapture(e.pointerId);
});
stage.addEventListener('pointermove', e => {
  if (!S.ptrs.has(e.pointerId)) return;
  S.ptrs.set(e.pointerId, [e.clientX, e.clientY]);
  if (S.ptrs.size === 2 && !S.scroll) { const [a, b] = [...S.ptrs.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); zoomTo(S.scale0 * d / S.pinch0, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); return; }
  if (!S.drag || S.scroll) return;
  const dx = e.clientX - S.drag.x, dy = e.clientY - S.drag.y;
  if (Math.hypot(dx, dy) > 6) S.drag.moved = true;
  if (S.scale > 1.02) { S.tx = S.drag.tx + dx; S.ty = S.drag.ty + dy; clampPan(); applyTransform(); }
});
const up = e => {
  if (!S.ptrs.has(e.pointerId)) return;
  S.ptrs.delete(e.pointerId);
  const d = S.drag; if (S.ptrs.size === 0) S.drag = null;
  if (d && S.scale <= 1.02 && !S.scroll && S.list.length > 1) {
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx * A.DIR < 0 ? 1 : -1);
  }
  if (e.pointerType !== 'mouse' && d && !d.moved && !S.scroll && e.type === 'pointerup') {      // double-tap to zoom on touch screens
    const n = performance.now();
    if (S.lastTap && n - S.lastTap.t < 320 && Math.hypot(e.clientX - S.lastTap.x, e.clientY - S.lastTap.y) < 40) { S.lastTap = null; S.tapAt = n; S.scale > 1.02 ? resetZoom() : zoomTo(2.5, e.clientX, e.clientY); }
    else S.lastTap = { t: n, x: e.clientX, y: e.clientY };
  }
  if (S.ptrs.size === 1) { const [p] = [...S.ptrs.values()]; S.drag = { x: p[0], y: p[1], tx: S.tx, ty: S.ty, moved: true }; }
};
stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
stage.addEventListener('click', e => { if (e.target === stage && S.scale <= 1.02 && !S.scroll) { /* click on the dark area closes */ if (innerWidth > 760) Router.up(); } });
addEventListener('resize', () => { if (!lb.hidden) { clampPan(); applyTransform(); } });
A.onLang(() => { if (!lb.hidden && S.list.length) paintCaption(); });

/* ═════ collection sheet ═════ */
const coll = $('#coll'), grid = $('#co-grid');
let collItem = null;
const itemTitle = (g, it, k) => { const L = A.L; return (L.items && L.items[it.id]) || `${L.gallery[g.id].title} ${A.pad(k + 1)}`; };
function renderColl() {
  const g = collItem; if (!g) return;
  const L = A.L, t = L.gallery[g.id];
  $('#co-kicker').textContent = t.category;
  $('#co-title').textContent = t.title;
  const sub = $('#co-sub'); sub.textContent = t.sub || ''; sub.hidden = !t.sub;
  $('#co-count').textContent = `${A.pad(g.items.length)} ${g.items.length === 1 ? L.ui.work : L.ui.works}`;
  grid.replaceChildren();
  g.items.forEach((it, k) => {
    const a = el('a', 'co-item'); a.href = `#/gallery/${g.id}/${k + 1}`;
    const im = el('img'); im.src = it.thumb; im.width = it.w; im.height = it.h; im.loading = 'lazy'; im.decoding = 'async'; im.alt = itemTitle(g, it, k);
    a.appendChild(im);
    if (it.carousel) a.appendChild(el('span', 'co-badge ui', `${A.pad(it.slides.length)} ${L.ui.slides}`));
    grid.appendChild(a);
  });
}
function showColl(g) {
  collItem = g; renderColl();
  if (coll.hidden) { lastFocus = document.activeElement; coll.hidden = false; coll.querySelector('.sheet-scroll').scrollTop = 0; void coll.offsetWidth; coll.classList.add('open'); coll.querySelector('[data-close]').focus({ preventScroll: true }); }
}
function hideColl() {
  if (coll.hidden) return;
  coll.classList.remove('open'); collItem = null;
  setTimeout(() => { if (!coll.classList.contains('open')) { coll.hidden = true; grid.replaceChildren(); } }, 600);
}
coll.querySelector('[data-close]').onclick = () => Router.up();
A.onLang(() => { if (collItem) renderColl(); });

/* ═════ gallery entry points ═════ */
function openSingle(g) {
  open([g], 0, { gal: g });
}
function openInCollection(g, n) {
  showColl(g);
  const it = g.items[n - 1]; if (!it) return;
  if (it.carousel) {
    const L = A.L;
    open(it.slides.map(s => Object.assign({ id: it.id }, s)), 0, { gal: g, title: (_, i) => `${itemTitle(g, it, n - 1)} · ${A.pad(i + 1)}` });
  } else {
    const flat = g.items.filter(x => !x.carousel), idx = flat.indexOf(it);
    open(flat, idx, { gal: g, title: x => itemTitle(g, x, g.items.indexOf(x)) }, { onIndex: i => { const k = g.items.indexOf(flat[i]) + 1; history.replaceState(null, '', `#/gallery/${g.id}/${k}`); } });
  }
}
function showItem(id, n) {
  const cur = A.list ? A.list() : ALL;
  let list = cur, idx = list.findIndex(g => g.id === id);
  if (idx < 0) { list = ALL; idx = list.findIndex(g => g.id === id); }
  if (idx < 0) return false;
  hideColl();
  if (!lb.hidden && S.list === list && S.list[S.i] && S.list[S.i].id === id) return true;
  open(list, idx, null, { onIndex: i => {
    const w = S.list[i];
    history.replaceState(null, '', `#/gallery/${w.id}`);
    if (A.focusId) A.focusId(w.id);
  } });
  return true;
}
function hideAll() { close(); hideColl(); }

/* ═════ section pages ═════ */
const page = $('#page');
let pageSec = null;
function renderPage() {
  const L = A.L, sec = pageSec; if (!sec) return;
  const key = 'page' + sec[0].toUpperCase() + sec.slice(1), T = L.ui[key];
  $('#pg-kicker').textContent = T.kicker; $('#pg-title').textContent = T.title; $('#pg-lead').textContent = T.lead;
  $('#pg-idx').textContent = '';
  const g = $('#pg-grid'); g.replaceChildren(); g.className = 'pg-grid pg-' + sec;
  window.SECTIONS[sec].forEach((id, k) => {
    const p = window.PROJECTS.find(x => x.id === id), t = L.projects[id];
    const a = el('a', 'pg-card' + (p.wide ? ' wide' : '')); a.href = `#/${sec}/${id}`;
    const fr = el('div', 'pg-img'), im = el('img'); im.src = p.cover; im.alt = ''; im.loading = 'lazy'; im.decoding = 'async'; fr.appendChild(im);
    if (sec === 'motion') fr.appendChild(el('span', 'pg-play'));
    const meta = el('div', 'pg-meta');
    meta.append(el('p', 'ui pg-num', `${A.pad(k + 1)}`), el('h3', '', t.title), el('p', 'ui pg-cat', t.category), el('span', 'ui pg-go', L.ui.view + (A.DIR < 0 ? '  ↖' : '  ↗')));
    a.append(fr, meta); g.appendChild(a);
  });
}
function showPage(sec) {
  const changed = pageSec !== sec; pageSec = sec; renderPage();
  if (page.hidden) { lastFocus = document.activeElement; page.hidden = false; page.querySelector('.sheet-scroll').scrollTop = 0; void page.offsetWidth; page.classList.add('open'); page.querySelector('[data-close]').focus({ preventScroll: true }); }
  else if (changed) page.querySelector('.sheet-scroll').scrollTop = 0;
}
function hidePage() {
  if (page.hidden) return;
  page.classList.remove('open'); pageSec = null;
  setTimeout(() => { if (!page.classList.contains('open')) page.hidden = true; }, 600);
}
page.querySelector('[data-close]').onclick = () => Router.up();
A.onLang(() => { if (pageSec) renderPage(); });

return { showItem, hideAll, showPage, hidePage, hideLightbox: close, hideColl, isLb: () => !lb.hidden, isColl: () => !coll.hidden, isPage: () => !page.hidden };
})();
