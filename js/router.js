/* التنقل بالروابط المباشرة: #/gallery · #/gallery/<id> · #/gallery/social/3 · #/identities[/qutna|sanam] · #/motion[/lost-pen] · #/interactive[/darb-tuwaiq] · #/about · #/resume · #/contact */
window.Router = (() => {
'use strict';
const A = window.APP, V = window.Viewer, $ = s => document.querySelector(s);
const SECS = Object.keys(window.SECTIONS), PANELS = ['about', 'resume', 'contact'];
const parse = () => {
  const [path, query] = location.hash.replace(/^#\/?/, '').split('?');
  return { parts: path.split('/').filter(Boolean), q: new URLSearchParams(query || '') };
};
const menu = $('#menu'), burger = $('#burger');
function setMenu(open) {
  menu.hidden = !open; burger.setAttribute('aria-expanded', open);
  document.body.classList.toggle('menu-open', open);
  if (open) menu.querySelector('#menu-x').focus({ preventScroll: true });
}
burger.onclick = () => setMenu(true);
$('#menu-x').onclick = () => setMenu(false);
const go = p => { location.hash = '#/' + p; };

function apply() {
  const { parts, q } = parse(), sec = parts[0] || 'gallery', id = parts[1], n = parseInt(parts[2], 10) || 0;
  setMenu(false);
  document.querySelectorAll('[data-route]').forEach(a => a.toggleAttribute('aria-current', a.dataset.route === sec));
  if (sec === 'gallery') {
    A.closePanel(); V.hidePage(); A.hideCase();
    if (A.setFilter && q.has('f') && q.get('f') !== A.filter()) A.setFilter(q.get('f'));
    if (id) { if (!V.showItem(id, n)) { V.hideAll(); } } else V.hideAll();
  } else if (SECS.includes(sec)) {
    A.closePanel(); V.hideAll();
    V.showPage(sec);
    if (id && window.SECTIONS[sec].includes(id)) A.showCase(sec, id); else A.hideCase();
  } else if (PANELS.includes(sec)) {
    V.hideAll(); V.hidePage(); A.hideCase();
    A.openPanel(sec);
  } else { location.replace('#/gallery'); return; }
  const L = A.L;
  document.title = L.ui.docTitle;
}
function up() {
  if (!menu.hidden) { setMenu(false); return; }
  const { parts } = parse(), sec = parts[0] || 'gallery', id = parts[1], n = parts[2];
  if (sec === 'gallery') { if (n) go(`gallery/${id}`); else if (id) go('gallery'); }
  else if (SECS.includes(sec)) go(id ? sec : 'gallery');
  else if (PANELS.includes(sec)) go('gallery');
}
addEventListener('hashchange', apply);
A.onLang(() => { document.title = A.L.ui.docTitle; });
const api = { go, up, apply, sync() {} };
// first paint
if (!location.hash || location.hash === '#') history.replaceState(null, '', '#/gallery');
apply();
return api;
})();
