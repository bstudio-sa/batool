(() => {
'use strict';
const ALL = window.GALLERY, CASES = window.PROJECTS;
const MINLOOP = 8;                       // below this many cards the carousel would repeat itself → grid only
let P = ALL.slice(), N = P.length;
const $ = s => document.querySelector(s);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const coverSrc = p => p.cover;
const AR_DIG = '٠١٢٣٤٥٦٧٨٩';
let lang = 'ar', userGrid = false, filter = 'all';
try { if (localStorage.getItem('batool-lang') === 'en') lang = 'en'; } catch (e) {}
let L = window.I18N[lang], DIR = L.dir === 'rtl' ? -1 : 1;
const pad = n => { const s = String(n).padStart(2, '0'); return lang === 'ar' ? s.replace(/\d/g, d => AR_DIG[d]) : s; };
const PT = p => L.gallery[p.id];
const CT = p => L.projects[p.id];
const go = path => { location.hash = '#/' + path; };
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

/* ── case-study overlay (Identities / Motion / Interactive) ── */
const det = $('#detail'), dScroll = $('#d-scroll'), dGal = $('#d-gallery'), dBlocks = $('#d-blocks');
let openCase = null, lastFocus = null, closeTimer = 0, io = null;   // openCase = { id, group:[ids], i }
for (let i = 0; i < 35; i++) dBlocks.appendChild(document.createElement('i'));
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
function media(m, t) {
  const f = el('figure', 'd-media' + ['half', 'two', 'tall'].filter(k => m[k]).map(k => ' ' + k).join('') + (m.fit === 'contain' ? ' contain' : '') + (m.pixel ? ' pixel' : ''));
  if (m.bg) f.style.background = m.bg;
  const im = el('img'); im.src = m.src; im.alt = (t.alts && t.alts[fileKey(m.src)]) || ''; im.loading = 'lazy'; im.decoding = 'async';
  f.appendChild(im);
  const cap = t.captions && t.captions[fileKey(m.src)];
  if (cap) f.appendChild(el('figcaption', '', cap));
  return f;
}
const caseById = id => CASES.find(c => c.id === id);
function fill(keep) {
  const { id, group, i } = openCase, p = caseById(id), t = CT(p), n = group.length;
  const keepTop = keep ? dScroll.scrollTop : 0, keepMax = dScroll.scrollHeight - dScroll.clientHeight;
  $('#d-idx').textContent = `${L.ui.nav[group.sec]}  ${pad(i + 1)} / ${pad(n)}`;
  $('#d-img').src = coverSrc(p); $('#d-img').alt = L.ui.cover + ' ' + t.title;
  det.classList.toggle('wide', !!p.wide);
  $('#d-cat').textContent = t.category; $('#d-title').textContent = t.title;
  $('#d-overview').textContent = t.overview; $('#d-role').textContent = t.role;
  const ln = $('#d-link');
  ln.hidden = !p.link; if (p.link) { ln.href = p.link; ln.textContent = t.link + (DIR < 0 ? '  ↖' : '  ↗'); }
  dGal.replaceChildren();
  if (p.video) { const s = el('div', 'd-sec'); s.appendChild(window.Player.make(p.video, L.ui.player, t.alts && t.alts[fileKey(p.video.poster)])); dGal.appendChild(s); }
  (p.sections || []).forEach((sec, k) => {
    const st = t.sections && t.sections[k]; if (!st) return;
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
  if (p.link && p.sections) {            // second "play" button at the end of the case
    const s = el('div', 'd-sec d-cta'); const b = el('a', 'd-btn', t.link + (DIR < 0 ? '  ↖' : '  ↗')); b.href = p.link; b.target = '_blank'; b.rel = 'noopener'; s.appendChild(b); dGal.appendChild(s);
  }
  if (io) io.disconnect();
  io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { root: dScroll, rootMargin: '120px' });
  dGal.querySelectorAll('.d-media').forEach(x => io.observe(x));
  const nav = $('.d-nav'); nav.hidden = n < 2;
  if (n > 1) {
    $('#d-prev b').textContent = CT(caseById(group[(i + n - 1) % n])).title;
    $('#d-next b').textContent = CT(caseById(group[(i + 1) % n])).title;
  }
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
function showCase(sec, id) {
  const group = Object.assign([...window.SECTIONS[sec]], { sec });
  const i = Math.max(0, group.indexOf(id));
  const already = !det.hidden && openCase && openCase.id === id;
  openCase = { id, group, i };
  if (already) return;
  clearTimeout(closeTimer);
  lastFocus = document.activeElement;
  fill(); det.hidden = false; void det.offsetWidth; det.classList.add('open');
  det.querySelector('[data-close]').focus({ preventScroll: true });
  blip(440);
}
function hideCase() {
  if (det.hidden) return;
  det.classList.remove('open');
  det.querySelectorAll('video').forEach(v => v.pause());
  closeTimer = setTimeout(() => { det.hidden = true; dGal.replaceChildren(); openCase = null; }, 720);
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}
det.querySelector('[data-close]').onclick = () => Router.up();
const stepCase = d => { const { group, i } = openCase; go(`${group.sec}/${group[(i + d + group.length) % group.length]}`); };
$('#d-prev').onclick = () => stepCase(-1);
$('#d-next').onclick = () => stepCase(1);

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
panel.addEventListener('click', e => { if (e.target === panel || e.target.closest('[data-close]')) Router.up(); });
const dialogs = () => ['#lb', '#menu', '#panel', '#coll', '#detail', '#page'].map($).filter(d => d && !d.hidden);
addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (!document.fullscreenElement) Router.up(); return; }
  if (e.key === 'Tab') {               // keep focus inside the top open dialog
    const d = dialogs()[0]; if (!d) return;
    const f = [...d.querySelectorAll('button,a[href],video,input')].filter(x => x.offsetParent !== null || x.getClientRects().length);
    if (!f.length) return;
    const k = f.indexOf(document.activeElement);
    if (e.shiftKey && k <= 0) { f[f.length - 1].focus(); e.preventDefault(); }
    else if (!e.shiftKey && (k === -1 || k === f.length - 1)) { f[0].focus(); e.preventDefault(); }
  }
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
  syncFilterUI();
  document.querySelectorAll('[data-lang]').forEach(b => { const on = b.dataset.lang === lang; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  if (openCase && !det.hidden) fill(true);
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
window.APP = {
  get L() { return L; }, get lang() { return lang; }, get DIR() { return DIR; }, pad, el, blip, setLang, openPanel, closePanel, showCase, hideCase,
  onLang: fn => langHooks.push(fn), caseOpen: () => !det.hidden && !!openCase, fileKey
};

/* ── fallback when WebGL is unavailable ── */
function fallback() {
  document.documentElement.classList.add('no-webgl'); document.body.classList.add('no-webgl');
  const f = $('#fallback'); f.hidden = false; f.replaceChildren();
  langHooks.push(() => [...f.children].forEach((b, i) => b.querySelector('span').textContent = `${pad(i + 1)}  ${PT(P[i]).title}`));
  P.forEach((p, i) => {
    const b = el('button'); b.type = 'button';
    const im = el('img'); im.src = coverSrc(p); im.alt = '';
    b.append(im, el('span', '', `${pad(i + 1)}  ${PT(p).title}`));
    b.onclick = () => go('gallery/' + p.id); f.appendChild(b);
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
let COPIES = 1, M = N;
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
const texCache = {};
function texFor(p) {
  if (texCache[p.id]) return texCache[p.id];
  /* تحميل كسول: الصورة لا تُطلب حتى يقترب الكارت من الشاشة */
  const o = { loaded: { value: 0 }, map: { value: new THREE.Texture() }, src: coverSrc(p), req: false, asp: { value: p.w && p.h ? p.w / p.h : .68 } };
  return texCache[p.id] = o;
}
function wake(o) {
  if (o.req) return; o.req = true;
  loader.load(o.src, t => { t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; o.map.value.image = t.image; o.map.value.minFilter = THREE.LinearFilter; o.map.value.generateMipmaps = false; o.map.value.needsUpdate = true; o.asp.value = t.image.width / t.image.height; o.loaded.value = 1; });
}
const geo = new THREE.PlaneGeometry(1, 1, 48, 1);
const uTopF = { value: .217 }, uBotF = { value: .66 }, uAng = { value: .5 };
let MAXANG = .6;
const res = { value: new THREE.Vector2() }, uGrid = { value: 0 }, uCW = { value: CW }, uMobile = { value: 0 }, uScroll = { value: 0 };
const cards = [];
function buildCards(list) {
  cards.forEach(c => { scene.remove(c.mesh); c.mesh.material.dispose(); c.lab.remove(); });
  cards.length = 0;
  P = list; N = P.length;
  COPIES = N < MINLOOP ? 1 : Math.max(3, Math.ceil(30 / N)); M = N * COPIES;
  for (let j = 0; j < M; j++) {
    const i = j % N, tx = texFor(P[i]);
    const u = {
      uX: { value: 0 }, uS: { value: 1 }, uGR: { value: new THREE.Vector4() },
      uRev: { value: 0 }, uSeed: { value: j * 7.31 + 1 }, uHover: { value: 0 }, uAlpha: { value: 1 },
      uTex: tx.map, uLoaded: tx.loaded, uAsp: tx.asp, uAng: { value: 0 }, uK: { value: 1 }, uDim: { value: 1 }, uRes: res, uGrid, uCW, uMobile, uScroll, uTopF, uBotF
    };
    const mesh = new THREE.Mesh(geo, new THREE.ShaderMaterial({ vertexShader: S.cardVert, fragmentShader: S.cardFrag, uniforms: u, transparent: true, depthTest: false, side: THREE.DoubleSide }));
    mesh.frustumCulled = false; scene.add(mesh);
    const lab = el('span', '', `${pad(i + 1)}  ${PT(P[i]).title}`); $('#labels').appendChild(lab);
    cards.push({ j, i, u, mesh, lab, tx, x: 0, inside: false, revAt: -1, hover: 0, gridMain: false });
  }
  layoutStrip();
  const ul = $('#a11y'); ul.replaceChildren();
  P.forEach(p => { const li = el('li'), b = el('button'); b.type = 'button'; b.onclick = () => go('gallery/' + p.id); b.textContent = `${PT(p).title} — ${PT(p).category}`; li.appendChild(b); ul.appendChild(li); });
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
  const row = (i, cols) => { const r = Math.floor(i / cols), inRow = Math.min(cols, N - r * cols); return [r, i % cols, inRow]; };
  if (mobile) {
    const cols = 2, gap = 16, side = W * .07, w = (W - side * 2 - gap) / 2, h = w / .68, top = H * .19, rows = Math.ceil(N / cols);
    for (let i = 0; i < N; i++) { const [r, c, n] = row(i, cols); gridRects.push([side + (c + (cols - n) / 2) * (w + gap), top + r * (h + gap + 26), w, h]); }
    gridMax = Math.max(0, top + rows * (h + gap + 26) - H + 90);
  } else {
    const cols = N <= 4 ? Math.max(1, N) : N > 6 ? 4 : 3, rows = Math.ceil(N / cols), top = H * .16, gy = 30, room = H * .74;
    const gx = Math.max(18, W * .022), vis = Math.min(rows, 2);
    let h = Math.min((room - (vis - 1) * gy) / vis, ((W * .86 - (cols - 1) * gx) / cols) / .68, room * .84), w = h * .68;
    const y0 = rows <= 2 ? top + (room - (rows * h + (rows - 1) * gy)) / 2 + 12 : top + 12;
    for (let i = 0; i < N; i++) { const [r, c, n] = row(i, cols); const x0 = (W - (n * w + (n - 1) * gx)) / 2; gridRects.push([x0 + c * (w + gx), y0 + r * (h + gy), w, h]); }
    gridMax = Math.max(0, y0 + rows * (h + gy) - H + 40);
  }
  if (DIR < 0) gridRects.forEach(r => r[0] = W - r[0] - r[2]);
  scrollT = Math.min(scrollT, gridMax);
}
/* ── تخطيط ديناميكي: المساحات تُحسب من الارتفاع الفعلي لشريط التنقل والأزرار والعنوان السفلي ── */
function vlayout() {
  const q = s => document.querySelector(s);
  const nv = q('.n-view'), fb = $('#filter-btn');
  if (!nv || !fb || !nv.offsetWidth) return;
  const ctrlB = Math.max(nv.getBoundingClientRect().bottom, fb.getBoundingClientRect().bottom);
  const top = ctrlB + (!mobile && H < 700 ? 16 : 32);                                 // لا أسماء فوق البطاقات: ≥32px تحت أزرار التصنيف
  const cs = getComputedStyle(titleEl), fsz = parseFloat(cs.fontSize) || 40;
  const lh = parseFloat(cs.lineHeight) || fsz * 1.2;
  const titleTop = parseFloat(cs.top) - lh / 2;
  const c = crossBtn.offsetHeight || 64, g = mobile ? Math.max(24, .03 * H) : Math.max(10, .022 * H);
  const avail = titleTop - top - c - 2 * g;
  MAXANG = mobile ? .45 : .6;
  /* البطاقة المركزية = 100%: تأخذ ~50% من ارتفاع الشاشة (أو المتاح)، والجانبيات 75% ثم 55% */
  const slotA = Math.max(H * .3, Math.min(avail, H * .5));
  const slotW = mobile ? W * .68 : Math.min(W * (W / H < 1.1 ? .6 : .36), slotA * 1.3);
  CW = slotW / W; uCW.value = CW;
  const e = Math.max(0, avail - slotA) / 3;               // الفائض يُوزَّع: فوق المعرض، قبل +، بعد +
  const cyc = top + e + slotA / 2;
  uTopF.value = (cyc - slotA / 2) / H; uBotF.value = (cyc + slotA / 2) / H;
  crossBtn.style.top = (top + e + slotA + g + e + c / 2) + 'px';
}
/* مسافات أفقية موحّدة بين الحواف الفعلية للتصاميم */
let GAPPX = 20;
/* عرض الصورة الفعلي (بعد Contain) لكل بطاقة بمقياس 100% — المسافات تُحسب من حدود الصور لا من الخانات */
function layoutStrip() {
  if (!N) return;
  const slotH = (uBotF.value - uTopF.value) * H, slotW = CW * W, sa = slotW / slotH;
  /* الكمبيوتر/التابلت الأفقي: المسافة بين البطاقات تُوزَّع ليغطي الخمسة ~80% من عرض الشاشة */
  const nw = Math.min(slotW, slotH * .6);
  GAPPX = mobile ? 12 : Math.max(20, Math.min(.06 * W, (.8 * W - 3.6 * nw) / 4));
  for (const c of cards) { const p = P[c.j % N], ia = p.w && p.h ? p.w / p.h : .68; c.vw = ia > sa ? slotW : slotH * ia; c.k = 1; }
}
/* منحنى الأحجام: 100% / 75% / 55% / 38% … مع تدرّج ناعم بين العقد */
const SNODE = [1, .75, .55, .38, .26, .2];
function profile(a) { const i = Math.min(Math.floor(a), SNODE.length - 2), f = Math.min(1, a - i), e = f * f * (3 - 2 * f); return SNODE[i] + (SNODE[i + 1] - SNODE[i]) * e; }
/* Virtualized infinite carousel: تُحسب وتُرسم فقط البطاقات القريبة من المركز، مهما كان عدد الأعمال */
function coverLayout(p) {
  const win = [];
  for (const c of cards) {
    let s = c.j - p; s -= Math.round(s / M) * M; c.s = s;
    if (Math.abs(s) < 4.2) win.push(c); else { c.sc = .2; c.xT = Math.sign(s) * 3; c.ang = 0; }
  }
  win.sort((a, b) => a.s - b.s);
  const gap = GAPPX / W;
  for (const c of win) {
    const a = Math.abs(c.s), t = Math.min(1, a / 1.3);
    c.sc = profile(a); c.ang = MAXANG * t * t * (3 - 2 * t);
    c.w = c.vw * c.sc * Math.cos(c.ang) / W;
  }
  const sp = (a, b) => (a.w + b.w) / 2 + gap;
  let r = win.findIndex(c => c.s >= 0); if (r < 0) r = win.length;
  if (r > 0 && r < win.length) {
    const d = sp(win[r - 1], win[r]); win[r].xT = win[r].s / (win[r].s - win[r - 1].s) * d; win[r - 1].xT = win[r].xT - d;
    for (let i = r + 1; i < win.length; i++) win[i].xT = win[i - 1].xT + sp(win[i - 1], win[i]);
    for (let i = r - 2; i >= 0; i--) win[i].xT = win[i + 1].xT - sp(win[i], win[i + 1]);
  }
}
function resize() {
  W = innerWidth; H = innerHeight;
  mobile = W < 760; uMobile.value = mobile ? 1 : 0;
  const tablet = !mobile && W / H < 1.1;
  CW = mobile ? .50 : tablet ? .235 : .174;
  PITCH = mobile ? .518 : tablet ? .241 : .1786;
  uCW.value = CW;
  dpr = maxDpr;
  renderer.setPixelRatio(dpr); renderer.setSize(W, H, false);
  rt.setSize(Math.round(W * dpr), Math.round(H * dpr));
  glassU.uSize.value.set(Math.round(W * dpr), Math.round(H * dpr));
  res.value.set(W, H);
  cam.right = W; cam.bottom = H; cam.updateProjectionMatrix();
  vlayout(); layoutStrip();
  layoutGrid();
  crossBox = crossBtn.getBoundingClientRect();
}
addEventListener('resize', resize);

/* CPU mirror of the vertex maths — used for labels and picking */
function cardPt(c, u, v) {
  const s = c.u.uS.value, K = c.u.uK.value, sk = s * K, k = mobile ? 1 / 1.6 : 1, x = c.u.uX.value;
  const dxn = x + (u - .5) * CW * sk;
  const topY = H * (uTopF.value - .03 * sstep(.30, .45, Math.abs(dxn) * k));
  const botY = H * (uBotF.value - (mobile ? .085 : .135) * sstep(.12, .39, Math.abs(x) * k));
  const h = (botY - topY) * sk;
  const px = (u - .5) * CW * W * sk, ang = c.u.uAng.value;
  const z = -Math.sign(x) * px * Math.sin(ang), pf = 1 / (1 + z / (H * 1.1));
  const sx = W / 2 + x * W + px * Math.cos(ang) * pf, sy = (topY + botY) / 2 + (v - .5) * h * pf;
  const r = c.u.uGR.value, g = uGrid.value;
  const gx = r.x + r.z / 2 + (u - .5) * r.z * s, gy = r.y + r.w / 2 + (v - .5) * r.w * s - uScroll.value;
  return [mix(sx, gx, g), mix(sy, gy, g)];
}
function pick(px, py) {
  const sa = CW * W / Math.max(1, (uBotF.value - uTopF.value) * H);
  for (const c of cards.slice().sort((p, q) => Math.abs(p.x) - Math.abs(q.x))) {
    if (c.u.uAlpha.value < .5 || (gridTo ? !c.gridMain : Math.abs(c.x) > .75)) continue;
    /* الالتقاط بحدود الصورة الفعلية لا بالخانة */
    let u0 = 0, u1 = 1, v0 = 0, v1 = 1;
    if (!gridTo) { const ia = c.tx.asp.value, fw = ia > sa ? 1 : ia / sa, fh = ia > sa ? sa / ia : 1; u0 = .5 - fw / 2; u1 = .5 + fw / 2; v0 = .5 - fh / 2; v1 = .5 + fh / 2; }
    const a = cardPt(c, u0, v0), b = cardPt(c, u1, v0);
    if (px < Math.min(a[0], b[0]) || px > Math.max(a[0], b[0])) continue;
    const u = u0 + (px - a[0]) / (b[0] - a[0]) * (u1 - u0);
    if (py >= cardPt(c, u, v0)[1] && py <= cardPt(c, u, v1)[1]) return c;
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
  target += d * .00042 * (mobile ? 2 : 1); snapAt = performance.now() + 160;
}, { passive: true });
let drag = null, hovered = null, snapAt = 0;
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
  if (e.type === 'pointerup' && !drag.moved) { const c = pick(e.clientX, e.clientY); if (c) { if (c.i === centre && Math.abs(c.x) < PITCH * .5 || gridTo) go('gallery/' + P[c.i].id); else { const cur = Math.round(target / PITCH); let d = (((c.j - cur) % M) + M) % M; if (d > M / 2) d -= M; target = (cur + d) * PITCH; } } }
  drag = null; snapAt = performance.now() + 120;
}
canvas.addEventListener('pointerup', endDrag);
canvas.addEventListener('pointercancel', endDrag);
canvas.addEventListener('pointerleave', () => { hovered = null; });
addEventListener('keydown', e => {
  if (busy() || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === (DIR < 0 ? 'ArrowLeft' : 'ArrowRight') || e.key === 'ArrowDown') { if (gridTo) scrollT = Math.min(gridMax, scrollT + 120); else target = (Math.round(target / PITCH) + 1) * PITCH; }
  else if (e.key === (DIR < 0 ? 'ArrowRight' : 'ArrowLeft') || e.key === 'ArrowUp') { if (gridTo) scrollT = Math.max(0, scrollT - 120); else target = (Math.round(target / PITCH) - 1) * PITCH; }
  else if (e.key === 'Enter' && document.activeElement === document.body && centre >= 0 && !gridTo) go('gallery/' + P[centre].id);
});
crossBtn.onclick = () => {
  target = (Math.round(target / PITCH) + 2 + Math.floor(Math.random() * 3)) * PITCH; blip(220);
};
function setView(grid, force) {
  if (!force && !!gridTo === grid) return;
  gridTo = grid ? 1 : 0; scrollT = 0;
  document.body.classList.toggle('grid', grid);
  document.querySelectorAll('[data-view]').forEach(b => { const on = (b.dataset.view === 'grid') === (grid && !document.body.classList.contains('fixed-grid') || (userGrid && grid)); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  if (grid) {
    cards.forEach(c => c.gridMain = false);
    for (let i = 0; i < N; i++) {
      let best = null;
      for (const c of cards) if (c.i === i && (!best || Math.abs(c.x) < Math.abs(best.x))) best = c;
      if (best) best.gridMain = true;
    }
  }
  cards.forEach(c => { if (Math.abs(c.x) < .9 || c.gridMain) c.revAt = now + Math.random() * .12; });
}
function setFilter(f) {
  if (!f || !window.FILTERS.includes(f)) f = 'all';
  filter = f;
  buildCards(f === 'all' ? ALL.slice() : ALL.filter(p => p.cat === f));
  pos = target = 0; centre = -1; scrollT = scrollPos = 0;
  const fixed = N < MINLOOP;
  document.body.classList.toggle('fixed-grid', fixed);
  layoutGrid();
  setView(fixed || userGrid, true);
  syncFilterUI();
}
window.APP.setFilter = f => setFilter(f);
window.APP.filter = () => filter;
window.APP.list = () => P;
window.APP.focusId = id => {
  const i = P.findIndex(p => p.id === id); if (i < 0 || gridTo) return;
  const cur = Math.round(target / PITCH); let d = (((i - cur) % N) + N) % N; if (d > N / 2) d -= N;
  target = (cur + d) * PITCH;
};
function syncFilterUI() {
  const b = $('#filter-btn'); if (!b) return;
  $('#filter-label').textContent = L.ui.filters[filter];
  document.querySelectorAll('[data-filter]').forEach(c => { const on = c.dataset.filter === filter; c.classList.toggle('on', on); c.setAttribute('aria-pressed', on); c.textContent = L.ui.filters[c.dataset.filter] + ' · ' + pad(c.dataset.filter === 'all' ? ALL.length : ALL.filter(p => p.cat === c.dataset.filter).length); });
}
document.querySelectorAll('[data-view]').forEach(b => b.onclick = () => { userGrid = b.dataset.view === 'grid'; setView(userGrid); b.blur(); });
const fb = $('#filter-btn'), fp = $('#filter-pop');
const toggleFilter = open => { fp.hidden = !open; fb.setAttribute('aria-expanded', open); };
fb.onclick = e => { e.stopPropagation(); toggleFilter(fp.hidden); };
fp.addEventListener('click', e => { const c = e.target.closest('[data-filter]'); if (c) { setFilter(c.dataset.filter); toggleFilter(false); } });
addEventListener('click', e => { if (!fp.hidden && !e.target.closest('#filter-pop')) toggleFilter(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !fp.hidden) toggleFilter(false); });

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
  vlayout(); layoutStrip(); layoutGrid(); crossBox = crossBtn.getBoundingClientRect();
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

  if (snapAt && !drag && !gridTo && performance.now() > snapAt) { snapAt = 0; target = Math.round(target / PITCH) * PITCH; }   // مغناطيس: أقرب تصميم يستقر في المنتصف
  const prev = pos;
  pos += (target - pos) * (rm ? 1 : 1 - Math.pow(1 - .12, dt * 30));
  gridT += (gridTo - gridT) * (rm ? 1 : 1 - Math.pow(.88, dt * 60));
  uGrid.value = gridT;
  scrollPos += (scrollT - scrollPos) * (1 - Math.pow(.82, dt * 60));
  uScroll.value = scrollPos * gridT;
  glassU.uRim.value = mix(1, mobile ? .12 : .35, gridT);
  glassU.uT.value = rm ? 2 : now;

  coverLayout(pos / PITCH);
  let best = null;
  for (const c of cards) {
    const ax = Math.abs(c.s), x = DIR * c.xT;
    c.x = x; c.u.uX.value = x;
    c.u.uK.value = c.sc; c.u.uAng.value = c.ang;
    c.u.uDim.value = 1 - .34 * sstep(.05, 2.6, ax);
    c.fade = 1 - sstep(2.05, 2.6, ax);
    if (!c.tx.req && (gridTo || Math.abs(x) < 1.1)) wake(c.tx);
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
    const alpha = c.gridMain ? 1 : (1 - gridT) * c.fade;
    c.u.uAlpha.value = alpha;
    c.mesh.visible = alpha > .01 && (Math.abs(c.s) < 3.2 || (c.gridMain && gridT > .01));
    c.mesh.renderOrder = c.gridMain ? 2 : 10 + Math.round((5 - Math.min(5, ax)) * 100);   // الأقرب للمركز أعلى أولوية
    if (c.mesh.visible && alpha > .2) {
      const rtl = DIR < 0;
      /* حدود الصورة الفعلية داخل الخانة (Contain) — الاسم يلتصق بها لا بالخانة */
      const sw = Math.hypot(cardPt(c, 1, .5)[0] - cardPt(c, 0, .5)[0], cardPt(c, 1, .5)[1] - cardPt(c, 0, .5)[1]);
      const sh = Math.hypot(cardPt(c, .5, 1)[0] - cardPt(c, .5, 0)[0], cardPt(c, .5, 1)[1] - cardPt(c, .5, 0)[1]);
      const sa = sw / Math.max(sh, 1), ia = c.tx.asp.value;
      const fw = ia > sa ? 1 : ia / sa, fh = ia > sa ? sa / ia : 1;
      const u0 = .5 - fw / 2, u1 = .5 + fw / 2, v0 = .5 - fh / 2;
      const a = cardPt(c, u0, v0), b = cardPt(c, u1, v0);
      const o = rtl ? b : a;
      const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
      c.lab.style.opacity = alpha * sstep(.6, 1, rev) * sstep(.3, 1, gridT);   // لا أسماء فوق بطاقات المعرض المنحني
      c.lab.style.width = Math.max(40, sw * fw) + 'px';
      c.lab.style.transformOrigin = rtl ? '100% 100%' : '0 100%';
      c.lab.style.transform = `translate(${o[0]}px,${o[1] - 10}px) translate(${rtl ? '-100%' : '0'},-100%) rotate(${ang}rad)`;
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
setFilter('all');
(document.fonts && document.fonts.ready || Promise.resolve()).then(() => { vlayout(); layoutStrip(); crossBox = crossBtn.getBoundingClientRect();
  requestAnimationFrame(ts => { t0 = last = ts; requestAnimationFrame(step); });
});
window.__lab = { get pos() { return pos; }, get centre() { return centre; }, set target(v) { target = v; }, get target() { return target; }, cards, cardPt, setView, setFilter, get N() { return N; }, get filter() { return filter; }, get items() { return P; } };
})();
