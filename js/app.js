(() => {
'use strict';
const P = window.PROJECTS, N = P.length;
const $ = s => document.querySelector(s);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const coverSrc = p => (window.COVERS && window.COVERS[p.id]) || p.cover;
const AR_DIG = '٠١٢٣٤٥٦٧٨٩';
let lang = 'ar';
try { if (localStorage.getItem('batool-lang') === 'en') lang = 'en'; } catch (e) {}
let L = window.I18N[lang], DIR = L.dir === 'rtl' ? -1 : 1;
const pad = n => { const s = String(n).padStart(2, '0'); return lang === 'ar' ? s.replace(/\d/g, d => AR_DIG[d]) : s; };
const PT = p => L.projects[p.id];
const fileKey = src => src.split('/').pop().replace(/\.[^.]+$/, '');

/* ── sound ── */
let sfxOn = false, actx = null;
function blip(f) {
  if (!sfxOn) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = 'square'; o.frequency.value = f;
    g.gain.setValueAtTime(.025, actx.currentTime);
    g.gain.exponentialRampToValueAtTime(.0001, actx.currentTime + .09);
    o.connect(g).connect(actx.destination); o.start(); o.stop(actx.currentTime + .1);
  } catch (e) {}
}
$('#sfx').addEventListener('click', e => {
  sfxOn = !sfxOn; e.currentTarget.setAttribute('aria-pressed', sfxOn); blip(660);
});

/* ── project overlay ── */
const det = $('#detail'), dScroll = $('#d-scroll'), dGal = $('#d-gallery'), dBlocks = $('#d-blocks');
let openIdx = -1, lastFocus = null, closeTimer = 0, io = null;
for (let i = 0; i < 35; i++) dBlocks.appendChild(document.createElement('i'));
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
function media(m, t) {
  const f = el('figure', 'd-media' + ['half', 'two', 'tall'].filter(k => m[k]).map(k => ' ' + k).join('') + (m.fit === 'contain' ? ' contain' : ''));
  if (m.bg) f.style.background = m.bg;
  const im = el('img'); im.src = m.src; im.alt = (t.alts && t.alts[fileKey(m.src)]) || ''; im.loading = 'lazy'; im.decoding = 'async';
  f.appendChild(im);
  const cap = t.captions && t.captions[fileKey(m.src)];
  if (cap) f.appendChild(el('figcaption', '', cap));
  return f;
}
function videoBlock(v) {
  const box = el('div', 'd-video');
  const im = el('img'); im.src = v.poster; im.alt = L.ui.videoCover; box.appendChild(im);
  const b = el('button', 'play'); b.type = 'button'; b.setAttribute('aria-label', L.ui.videoPlay);
  b.onclick = () => {
    const vd = el('video'); vd.src = v.src; vd.poster = v.poster; vd.controls = true; vd.playsInline = true; vd.preload = 'auto';
    box.replaceChildren(vd); vd.play().catch(() => {});
  };
  box.appendChild(b); return box;
}
function fill(i, keep) {
  const p = P[i], t = PT(p); openIdx = i;
  const keepTop = keep ? dScroll.scrollTop : 0, keepMax = dScroll.scrollHeight - dScroll.clientHeight;
  $('#d-idx').textContent = `${L.ui.projectWord} ${pad(i + 1)} / ${pad(N)}`;
  $('#d-img').src = coverSrc(p); $('#d-img').alt = L.ui.cover + ' ' + t.title;
  $('#d-cat').textContent = t.category; $('#d-title').textContent = t.title;
  $('#d-overview').textContent = t.overview; $('#d-role').textContent = t.role;
  const ln = $('#d-link');
  ln.hidden = !p.link; if (p.link) { ln.href = p.link; ln.textContent = t.link + (DIR < 0 ? '  ↖' : '  ↗'); }
  dGal.replaceChildren();
  if (p.video) { const s = el('div', 'd-sec'); s.appendChild(p.video.src ? videoBlock(p.video) : media({ src: p.video.poster }, t)); dGal.appendChild(s); }
  (p.sections || []).forEach((sec, k) => {
    const st = t.sections[k];
    const s = el('article', 'd-sec'), h = el('header'), a = el('div'), tx = el('div');
    a.append(el('p', 'ui', `${pad(k + 1)} / ${st.label}`), el('h3', '', st.title));
    (st.text || []).forEach(x => tx.appendChild(el('p', '', x)));
    h.append(a, tx); s.appendChild(h);
    (sec.media || []).forEach(m => s.appendChild(media(m, t)));
    if (sec.palette) {
      const pl = el('div', 'd-pal');
      sec.palette.forEach((c, q) => { const d = el('div'), sw = el('i'), sp = el('span'), hx = el('bdi', '', c); sw.style.background = c; sp.append(el('b', '', t.palette[q]), hx); d.append(sw, sp); pl.appendChild(d); });
      s.appendChild(pl);
    }
    dGal.appendChild(s);
  });
  if (p.gallery) { const s = el('div', 'd-sec'); p.gallery.forEach(m => s.appendChild(media(m, t))); dGal.appendChild(s); }
  if (io) io.disconnect();
  io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { root: dScroll, rootMargin: '120px' });
  dGal.querySelectorAll('.d-media').forEach(x => io.observe(x));
  $('#d-prev b').textContent = PT(P[(i + N - 1) % N]).title;
  $('#d-next b').textContent = PT(P[(i + 1) % N]).title;
  if (keep) {
    dGal.querySelectorAll('.d-media').forEach(x => x.classList.add('in'));
    const max = dScroll.scrollHeight - dScroll.clientHeight;
    dScroll.scrollTop = keepMax > 0 ? keepTop * Math.min(1.5, Math.max(.67, max / keepMax)) : keepTop;
    return;
  }
  dScroll.scrollTop = 0;
  [...dBlocks.children].forEach(c => {
    c.classList.remove('gone');
    clearTimeout(c._t);
    c._t = setTimeout(() => c.classList.add('gone'), reduced.matches ? 0 : 300 + Math.random() * 700);
  });
}
function openProject(i) {
  closePanel();
  clearTimeout(closeTimer);
  lastFocus = document.activeElement;
  fill(i); det.hidden = false; void det.offsetWidth; det.classList.add('open');
  det.querySelector('[data-close]').focus({ preventScroll: true });
  blip(440);
}
function closeProject() {
  if (det.hidden) return;
  det.classList.remove('open');
  det.querySelectorAll('video').forEach(v => v.pause());
  closeTimer = setTimeout(() => { det.hidden = true; dGal.replaceChildren(); openIdx = -1; }, 720);
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}
det.querySelector('[data-close]').onclick = closeProject;
$('#d-prev').onclick = () => fill((openIdx + N - 1) % N);
$('#d-next').onclick = () => fill((openIdx + 1) % N);

/* ── panels ── */
const panel = $('#panel');
let panelTimer = 0;
function openPanel(name) {
  clearTimeout(panelTimer);
  panel.querySelectorAll('[data-body]').forEach(b => b.hidden = b.dataset.body !== name);
  panel.hidden = false; void panel.offsetWidth; panel.classList.add('open');
  panel.querySelector('.p-box').scrollTop = 0;
  panel.querySelector('[data-close]').focus({ preventScroll: true });
}
function closePanel() {
  if (panel.hidden) return;
  panel.classList.remove('open');
  panelTimer = setTimeout(() => panel.hidden = true, 400);
}
document.querySelectorAll('[data-panel]').forEach(b => b.onclick = () => openPanel(b.dataset.panel));
panel.addEventListener('click', e => { if (e.target === panel || e.target.closest('[data-close]')) closePanel(); });
addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (!panel.hidden) closePanel(); else closeProject(); return; }
  if (e.key === 'Tab') {               // keep focus inside an open dialog
    const d = !panel.hidden ? panel : !det.hidden ? det : null; if (!d) return;
    const f = [...d.querySelectorAll('button,a[href],video')].filter(x => x.offsetParent !== null);
    if (!f.length) return;
    const k = f.indexOf(document.activeElement);
    if (e.shiftKey && k <= 0) { f[f.length - 1].focus(); e.preventDefault(); }
    else if (!e.shiftKey && (k === -1 || k === f.length - 1)) { f[0].focus(); e.preventDefault(); }
  }
});

/* accessible project list (keyboard + screen readers) */
P.forEach((p, i) => {
  const li = el('li'), b = el('button');
  b.type = 'button'; b.onclick = () => openProject(i);
  li.appendChild(b); $('#a11y').appendChild(li);
});

/* ── language ── */
const lookup = path => path.split('.').reduce((o, k) => o[k], L);
const langHooks = [];
function applyText() {
  const h = document.documentElement;
  h.lang = lang; h.dir = L.dir;
  document.title = L.ui.docTitle;
  $('meta[name=description]').content = L.ui.docDesc;
  document.querySelectorAll('[data-i18n]').forEach(e => e.textContent = lookup(e.dataset.i18n));
  document.querySelectorAll('[data-i18n-html]').forEach(e => e.innerHTML = lookup(e.dataset.i18nHtml));
  document.querySelectorAll('[data-i18n-aria]').forEach(e => e.setAttribute('aria-label', lookup(e.dataset.i18nAria)));
  const dl = $('#about-rows'); dl.replaceChildren();
  L.about.rows.forEach(([k, v]) => { const d = el('div'); d.append(el('dt', '', k), el('dd', '', v)); dl.appendChild(d); });
  const first = $(`[data-cv="${lang}"]`); first.parentNode.prepend(first);
  [...$('#a11y').querySelectorAll('button')].forEach((b, i) => b.textContent = `${PT(P[i]).title} — ${PT(P[i]).category}`);
  document.querySelectorAll('[data-lang]').forEach(b => { const on = b.dataset.lang === lang; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  if (openIdx >= 0 && !det.hidden) fill(openIdx, true);
  langHooks.forEach(fn => fn());
}
let switching = false;
function setLang(next) {
  if (next === lang || switching) return;
  switching = true;
  document.body.classList.add('switching');
  setTimeout(() => {
    lang = next; L = window.I18N[lang]; DIR = L.dir === 'rtl' ? -1 : 1;
    try { localStorage.setItem('batool-lang', lang); } catch (e) {}
    applyText();
    requestAnimationFrame(() => { document.body.classList.remove('switching'); switching = false; });
  }, reduced.matches ? 0 : 230);
}
document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => setLang(b.dataset.lang));
applyText();

/* ── fallback when WebGL is unavailable ── */
function fallback() {
  document.documentElement.classList.add('no-webgl'); document.body.classList.add('no-webgl');
  const f = $('#fallback'); f.hidden = false; f.replaceChildren();
  langHooks.push(() => [...f.children].forEach((b, i) => b.querySelector('span').textContent = `${pad(i + 1)}  ${PT(P[i]).title}`));
  P.forEach((p, i) => {
    const b = el('button'); b.type = 'button';
    const im = el('img'); im.src = coverSrc(p); im.alt = '';
    b.append(im, el('span', '', `${pad(i + 1)}  ${PT(p).title}`));
    b.onclick = () => openProject(i); f.appendChild(b);
  });
}
let renderer;
try {
  if (!window.THREE || /[?&]nogl/.test(location.search)) throw new Error('no webgl');
  renderer = new THREE.WebGLRenderer({ canvas: $('#gl'), antialias: false, powerPreference: 'high-performance' });
} catch (e) { fallback(); return; }

/* ── scene ── */
const canvas = $('#gl');
renderer.autoClear = false;
const S = window.SHADERS;
let W = 0, H = 0, dpr = 1, maxDpr = Math.min(devicePixelRatio || 1, 2), mobile = false;
let CW = .174, PITCH = .1786;
const COPIES = Math.max(3, Math.ceil(30 / N)), M = N * COPIES;
let SPAN = M * PITCH;
const cam = new THREE.OrthographicCamera(0, 1, 0, 1, -1, 1);
const scene = new THREE.Scene(), bgScene = new THREE.Scene(), postScene = new THREE.Scene();
const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const quad = new THREE.PlaneGeometry(2, 2);
const uBase = { value: new THREE.Vector3(.066, .031, .040) };
bgScene.add(new THREE.Mesh(quad, new THREE.ShaderMaterial({ vertexShader: S.bgVert, fragmentShader: S.bgFrag, uniforms: { uBase }, depthTest: false })));
const rt = new THREE.WebGLRenderTarget(2, 2, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false });
const glassU = { uScene: { value: rt.texture }, uSize: { value: new THREE.Vector2() }, uT: { value: 0 }, uRim: { value: 1 }, uTaps: { value: 5 }, uMood: { value: 1 } };
postScene.add(new THREE.Mesh(quad, new THREE.ShaderMaterial({ vertexShader: S.bgVert, fragmentShader: S.glassFrag, uniforms: glassU, depthTest: false })));

const loader = new THREE.TextureLoader(); loader.setCrossOrigin('anonymous');
const tex = P.map(p => {
  const o = { loaded: { value: 0 }, map: { value: null } };
  o.map.value = loader.load(coverSrc(p), () => o.loaded.value = 1);
  o.map.value.minFilter = THREE.LinearFilter; o.map.value.generateMipmaps = false;
  return o;
});
const geo = new THREE.PlaneGeometry(1, 1, 48, 1);
const res = { value: new THREE.Vector2() }, uGrid = { value: 0 }, uCW = { value: CW }, uMobile = { value: 0 }, uScroll = { value: 0 };
const cards = [];
for (let j = 0; j < M; j++) {
  const i = j % N;
  const u = {
    uX: { value: 0 }, uS: { value: 1 }, uGR: { value: new THREE.Vector4() },
    uRev: { value: 0 }, uSeed: { value: j * 7.31 + 1 }, uHover: { value: 0 }, uAlpha: { value: 1 },
    uTex: tex[i].map, uLoaded: tex[i].loaded, uRes: res, uGrid, uCW, uMobile, uScroll
  };
  const mesh = new THREE.Mesh(geo, new THREE.ShaderMaterial({ vertexShader: S.cardVert, fragmentShader: S.cardFrag, uniforms: u, transparent: true, depthTest: false, side: THREE.DoubleSide }));
  mesh.frustumCulled = false; scene.add(mesh);
  const lab = el('span', '', `${pad(i + 1)}  ${PT(P[i]).title}`); $('#labels').appendChild(lab);
  cards.push({ j, i, u, mesh, lab, x: 0, inside: false, revAt: -1, hover: 0, gridMain: false });
}

/* ── the gold cross (real 3D, drawn over the glass) ── */
const crossScene = new THREE.Scene();
const crossCam = new THREE.PerspectiveCamera(32, 1, .1, 20); crossCam.position.z = 6.2;
const plus = new THREE.Group();
{
  const mat = new THREE.MeshStandardMaterial({ color: 0xc9953d, metalness: .35, roughness: .38, emissive: 0x4a3514 });
  plus.add(new THREE.Mesh(new THREE.BoxGeometry(2.3, .72, .72), mat));
  plus.add(new THREE.Mesh(new THREE.BoxGeometry(.72, 2.3, .72), mat));
  crossScene.add(plus, new THREE.AmbientLight(0xfff0d0, .55));
  const l1 = new THREE.DirectionalLight(0xfff3d6, 1.05); l1.position.set(3, 4, 5); crossScene.add(l1);
  const l2 = new THREE.DirectionalLight(0xe0b766, .5); l2.position.set(-4, -2, 2); crossScene.add(l2);
}
const crossBtn = $('#cross');
let crossBox = null;

/* ── state ── */
let pos = 0, target = 0, gridT = 0, gridTo = 0, centre = -1, frame = 0;
let gridRects = [], gridMax = 0, scrollT = 0, scrollPos = 0;
const wrap = x => ((x + SPAN / 2) % SPAN + SPAN) % SPAN - SPAN / 2;
const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;

function layoutGrid() {
  gridRects = [];
  if (mobile) {
    const gap = 16, side = W * .07, w = (W - side * 2 - gap) / 2, h = w / .68, top = H * .19;
    for (let i = 0; i < N; i++) gridRects.push([side + (i % 2) * (w + gap), top + Math.floor(i / 2) * (h + gap + 26), w, h]);
    gridMax = Math.max(0, top + Math.ceil(N / 2) * (h + gap + 26) - H + 90);
  } else {
    const cols = 3, rows = Math.ceil(N / cols), top = H * .135, gy = 30, room = H * .765;
    let h = Math.min((room - gy) / 2, W * .19 / .68), w = h * .68, gx = Math.max(18, W * .022);
    const x0 = (W - (cols * w + (cols - 1) * gx)) / 2, y0 = top + (room - (2 * h + gy)) / 2 + 12;
    for (let i = 0; i < N; i++) gridRects.push([x0 + (i % cols) * (w + gx), y0 + Math.floor(i / cols) * (h + gy), w, h]);
    gridMax = Math.max(0, y0 + rows * (h + gy) - H + 40);
  }
  if (DIR < 0) gridRects.forEach(r => r[0] = W - r[0] - r[2]);
  scrollT = Math.min(scrollT, gridMax);
}
function resize() {
  W = innerWidth; H = innerHeight;
  mobile = W < 760; uMobile.value = mobile ? 1 : 0;
  const tablet = !mobile && W / H < 1.1;
  CW = mobile ? .50 : tablet ? .235 : .174;
  PITCH = mobile ? .518 : tablet ? .241 : .1786;
  SPAN = M * PITCH; uCW.value = CW;
  dpr = maxDpr;
  renderer.setPixelRatio(dpr); renderer.setSize(W, H, false);
  rt.setSize(Math.round(W * dpr), Math.round(H * dpr));
  glassU.uSize.value.set(Math.round(W * dpr), Math.round(H * dpr));
  res.value.set(W, H);
  cam.right = W; cam.bottom = H; cam.updateProjectionMatrix();
  layoutGrid();
  crossBox = crossBtn.getBoundingClientRect();
}
addEventListener('resize', resize);

/* CPU mirror of the vertex maths — used for labels and picking */
function cardPt(c, u, v) {
  const s = c.u.uS.value, k = mobile ? 1 / 1.6 : 1, x = c.u.uX.value;
  const dxn = x + (u - .5) * CW * s;
  const topY = H * ((mobile ? .26 : .217) - .03 * sstep(.30, .45, Math.abs(dxn) * k));
  const botY = H * ((mobile ? .60 : .659) - (mobile ? .085 : .135) * sstep(.12, .39, Math.abs(x) * k));
  const h = (botY - topY) * s;
  const sx = W / 2 + dxn * W, sy = (topY + botY) / 2 + (v - .5) * h;
  const r = c.u.uGR.value, g = uGrid.value;
  const gx = r.x + r.z / 2 + (u - .5) * r.z * s, gy = r.y + r.w / 2 + (v - .5) * r.w * s - uScroll.value;
  return [mix(sx, gx, g), mix(sy, gy, g)];
}
function pick(px, py) {
  for (const c of cards) {
    if (c.u.uAlpha.value < .5 || (gridTo ? !c.gridMain : Math.abs(c.x) > .75)) continue;
    const a = cardPt(c, 0, 0), b = cardPt(c, 1, 0);
    if (px < a[0] || px > b[0]) continue;
    const u = (px - a[0]) / (b[0] - a[0]);
    if (py >= cardPt(c, u, 0)[1] && py <= cardPt(c, u, 1)[1]) return c;
  }
  return null;
}

/* ── input ── */
const busy = () => !det.hidden || !panel.hidden;
addEventListener('wheel', e => {
  if (busy()) return;
  let d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX * (gridTo ? 1 : DIR) : e.deltaY;
  if (e.deltaMode === 1) d *= 16;
  if (gridTo) { scrollT = Math.min(gridMax, Math.max(0, scrollT + d)); return; }
  target += d * .00042 * (mobile ? 2 : 1);
}, { passive: true });
let drag = null, hovered = null;
canvas.addEventListener('pointerdown', e => {
  if (drag || busy()) return;
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, start: target, sStart: scrollT, moved: false };
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove', e => {
  if (drag && e.pointerId === drag.id) {
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.hypot(dx, dy) > (e.pointerType === 'touch' ? 9 : 5)) drag.moved = true;
    if (drag.moved) {
      if (gridTo) scrollT = Math.min(gridMax, Math.max(0, drag.sStart - dy));
      else target = drag.start - DIR * dx / W * 1.1 * (mobile ? 1.5 : 1);
    }
  } else if (e.pointerType === 'mouse') {
    hovered = busy() ? null : pick(e.clientX, e.clientY);
    canvas.style.cursor = hovered ? 'pointer' : 'default';
  }
});
function endDrag(e) {
  if (!drag || e.pointerId !== drag.id) return;
  if (e.type === 'pointerup' && !drag.moved) { const c = pick(e.clientX, e.clientY); if (c) openProject(c.i); }
  drag = null;
}
canvas.addEventListener('pointerup', endDrag);
canvas.addEventListener('pointercancel', endDrag);
canvas.addEventListener('pointerleave', () => { hovered = null; });
addEventListener('keydown', e => {
  if (busy() || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === (DIR < 0 ? 'ArrowLeft' : 'ArrowRight') || e.key === 'ArrowDown') { if (gridTo) scrollT = Math.min(gridMax, scrollT + 120); else target = (Math.round(target / PITCH) + 1) * PITCH; }
  else if (e.key === (DIR < 0 ? 'ArrowRight' : 'ArrowLeft') || e.key === 'ArrowUp') { if (gridTo) scrollT = Math.max(0, scrollT - 120); else target = (Math.round(target / PITCH) - 1) * PITCH; }
  else if (e.key === 'Enter' && document.activeElement === document.body && centre >= 0 && !gridTo) openProject(centre);
});
crossBtn.onclick = () => {
  target = (Math.round(target / PITCH) + 2 + Math.floor(Math.random() * 3)) * PITCH; blip(220);
};
function setView(grid) {
  if (!!gridTo === grid) return;
  gridTo = grid ? 1 : 0; scrollT = 0;
  document.body.classList.toggle('grid', grid);
  document.querySelectorAll('[data-view]').forEach(b => { const on = (b.dataset.view === 'grid') === grid; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  if (grid) {
    cards.forEach(c => c.gridMain = false);
    for (let i = 0; i < N; i++) {
      let best = null;
      for (const c of cards) if (c.i === i && (!best || Math.abs(c.x) < Math.abs(best.x))) best = c;
      best.gridMain = true;
    }
  }
  cards.forEach(c => { if (Math.abs(c.x) < .9 || c.gridMain) c.revAt = now + Math.random() * .12; });
}
document.querySelectorAll('[data-view]').forEach(b => b.onclick = () => { setView(b.dataset.view === 'grid'); b.blur(); });

/* ── title / counter ── */
const titleEl = $('#title'), countEl = $('#count'), catEl = $('#cat'), tick = $('#tick');
const CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const rnd = n => Array.from({ length: n }, () => CH[Math.random() * 36 | 0]).join('');
const CH_AR = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي';
const rndAr = n => Array.from({ length: n }, () => CH_AR[Math.random() * CH_AR.length | 0]).join('');
const scramble = () => lang === 'ar'
  ? rndAr(2 + (Math.random() < .5)) + ' ' + rndAr(3 + (Math.random() < .5))
  : rnd(2 + (Math.random() < .5)) + ' ' + rnd(3 + (Math.random() < .5));
let shown = '', travel = 0;
function setTitle(t) {
  if (t === shown) return;
  shown = t; titleEl.textContent = t;          // one text node, so Arabic letters stay joined
  titleEl.style.fontSize = '';
  const max = W * (mobile ? .88 : .66), w = titleEl.offsetWidth;
  if (w > max) titleEl.style.fontSize = parseFloat(getComputedStyle(titleEl).fontSize) * max / w + 'px';
}

function placeTick() { tick.style[DIR < 0 ? 'right' : 'left'] = (N > 1 ? centre / (N - 1) * 100 : 0) + '%'; tick.style[DIR < 0 ? 'left' : 'right'] = 'auto'; }
langHooks.push(() => {
  cards.forEach(c => { c.lab.textContent = `${pad(c.i + 1)}  ${PT(P[c.i]).title}`; if (Math.abs(c.x) < .9 || c.gridMain) c.revAt = now + Math.random() * .12; });
  shown = null;
  if (centre >= 0) {
    countEl.textContent = `${pad(centre + 1)} / ${pad(N)}`;
    catEl.textContent = PT(P[centre]).category;
    placeTick(); setTitle(PT(P[centre]).title);
  }
  layoutGrid(); crossBox = crossBtn.getBoundingClientRect();
});

/* ── adaptive quality ── */
let slow = 0, samples = 0, acc = 0;
function govern(dt) {
  if (document.hidden || dt > .5) return;
  acc += dt; samples++;
  if (samples < 90) return;
  slow = acc / samples > .034 ? slow + 1 : 0;
  acc = 0; samples = 0;
  if (slow < 2) return;
  slow = 0;
  if (maxDpr > 1.25) { maxDpr = Math.max(1.25, maxDpr - .5); resize(); }
  else if (glassU.uTaps.value > 3) glassU.uTaps.value = 3;
  else if (maxDpr > 1) { maxDpr = 1; resize(); }
  else glassU.uTaps.value = 1;
}

/* ── loop ── */
let last = performance.now(), now = 0, t0 = 0, spin = 0;
const vis = () => mobile ? 1.15 : .62;
function step(ts) {
  requestAnimationFrame(step);
  const raw = (ts - last) / 1000; last = ts;
  const dt = Math.min(raw, .05);
  if (document.hidden) return;
  govern(raw);
  now = (ts - t0) / 1000; frame++;
  const rm = reduced.matches;

  const prev = pos;
  pos += (target - pos) * (rm ? 1 : 1 - Math.pow(1 - .12, dt * 30));
  gridT += (gridTo - gridT) * (rm ? 1 : 1 - Math.pow(.88, dt * 60));
  uGrid.value = gridT;
  scrollPos += (scrollT - scrollPos) * (1 - Math.pow(.82, dt * 60));
  uScroll.value = scrollPos * gridT;
  glassU.uRim.value = mix(1, mobile ? .12 : .35, gridT);
  glassU.uT.value = rm ? 2 : now;

  let best = null;
  for (const c of cards) {
    const x = DIR * wrap(c.j * PITCH - pos);
    c.x = x; c.u.uX.value = x;
    if (!best || Math.abs(x) < Math.abs(best.x)) best = c;
    const inside = Math.abs(x) < vis();
    if (inside && !c.inside && now > 2.2) c.revAt = now + Math.random() * .12;
    c.inside = inside;
    let rev = 1;
    if (rm) rev = 1;
    else if (c.revAt >= 0) { rev = Math.min(1, Math.max(0, (now - c.revAt) / .75)); if (rev >= 1) c.revAt = -1; }
    else if (now < 3.2) rev = Math.min(1, Math.max(0, (now - .2 - Math.abs(x) * .8) / .9));
    c.u.uRev.value = rev;
    c.hover += ((c === hovered ? 1 : 0) - c.hover) * (1 - Math.pow(.8, dt * 60));
    c.u.uHover.value = c.hover; c.u.uS.value = 1 + .015 * c.hover;
    if (c.gridMain) c.u.uGR.value.fromArray(gridRects[c.i]);
    else c.u.uGR.value.set(W / 2 + x * W - CW * W / 2, H * .22, CW * W, H * .43);
    const alpha = c.gridMain ? 1 : 1 - gridT;
    c.u.uAlpha.value = alpha;
    c.mesh.visible = alpha > .01 && (Math.abs(x) < 1.3 || (c.gridMain && gridT > .01));
    c.mesh.renderOrder = c.gridMain ? 2 : 1;
    if (c.mesh.visible && alpha > .2) {
      const rtl = DIR < 0;
      const a = cardPt(c, rtl ? .88 : 0, 0), b = cardPt(c, rtl ? 1 : .12, 0);
      const o = rtl ? b : a;
      const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
      c.lab.style.opacity = alpha * sstep(.6, 1, rev);
      c.lab.style.transformOrigin = rtl ? '100% 100%' : '0 100%';
      c.lab.style.transform = `translate(${o[0] + (rtl ? -2 : 2)}px,${o[1] - H * .006}px) translate(${rtl ? '-100%' : '0'},-100%) rotate(${ang}rad)`;
    } else c.lab.style.opacity = 0;
  }

  if (best.i !== centre) {
    if (centre !== -1) blip(1400);
    centre = best.i;
    countEl.textContent = `${pad(centre + 1)} / ${pad(N)}`;
    catEl.textContent = PT(P[centre]).category;
    placeTick();
  }
  // Arabic settles at 75% of the original scramble time; the gallery easing itself is untouched
  const gap = Math.abs(target - pos);
  travel = gap > .004 ? Math.max(travel, gap) : 0;
  const settle = lang === 'ar' && travel ? Math.pow(travel, .25) * Math.pow(.004, .75) : .004;
  if (!rm && gap > settle) { if (frame % 3 === 0) setTitle(scramble()); }
  else setTitle(PT(P[centre]).title);

  renderer.setRenderTarget(rt);
  renderer.clear();
  renderer.render(bgScene, postCam);
  renderer.render(scene, cam);
  renderer.setRenderTarget(null);
  renderer.clear();
  renderer.render(postScene, postCam);

  if (gridT < .6 && crossBox) {
    const speed = Math.abs(pos - prev) / Math.max(dt, .001);
    if (!rm) spin += dt * (1.256 + Math.min(speed * 9, 14));
    plus.rotation.set(.55 + Math.sin(spin * .7) * .35, spin, .25);
    plus.scale.setScalar(1 - gridT / .6);
    const b = crossBox, s = b.width;
    renderer.setViewport(b.left, H - b.top - s, s, s);
    renderer.clearDepth();
    renderer.render(crossScene, crossCam);
    renderer.setViewport(0, 0, W, H);
  }
}
resize();
(document.fonts && document.fonts.ready || Promise.resolve()).then(() => {
  requestAnimationFrame(ts => { t0 = last = ts; requestAnimationFrame(step); });
});
window.__lab = { get pos() { return pos; }, get centre() { return centre; }, set target(v) { target = v; }, get target() { return target; }, cards, cardPt, openProject, setView };
})();
