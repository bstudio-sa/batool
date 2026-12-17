/* ═══════════════════════════════════════════════
   صور المشاريع وترتيبها. النصوص (عربي وإنجليزي) في js/i18n.js بنفس الـ id.
   لإضافة مشروع: أضيفي كائنًا هنا + نصوصه في i18n.js، والمعرض والشبكة والعداد يتحدثون وحدهم.
   cover   : صورة عمودية 800×1176 داخل assets/covers
   gallery : صور صفحة المشروع داخل assets/projects
   ═══════════════════════════════════════════════ */
const D = 'assets/projects/';
window.PROJECTS = [
  { id: 'qutna', cover: 'assets/covers/qutna.webp',
    sections: [
      { media: [ { src: D+'qutna-logo.webp', bg: '#f7f1e6' } ] },
      { media: [ { src: D+'qutna-clearspace.webp', bg: '#f7f1e6' } ],
        palette: ['#F5EEE5', '#783B50', '#D9A6A8', '#A9BBC0', '#F0CE83'] },
      { media: [ { src: D+'qutna-pattern-dark.webp', half: true },
                 { src: D+'qutna-pattern-light.webp', half: true },
                 { src: D+'qutna-icons.webp', bg: '#f7f1e6' } ] },
      { media: [ { src: D+'qutna-box.webp', two: true },
                 { src: D+'qutna-pouch.webp', two: true, bg: '#efe8dc', fit: 'contain' } ] }
    ] },
  { id: 'checkmate', cover: 'assets/covers/checkmate.webp',
    gallery: [ { src: D+'checkmate-poster.webp', tall: true } ] },
  { id: 'sanam', cover: 'assets/covers/sanam.webp',
    gallery: [ { src: D+'sanam-facade.webp' }, { src: D+'sanam-card.webp' } ] },
  { id: 'tamrah', cover: 'assets/covers/tamrah.webp',
    gallery: [ { src: D+'tamrah-poster.webp', tall: true } ] },
  { id: 'design-mistakes', cover: 'assets/covers/design-mistakes.webp',
    /* عند وصول النسخة المصححة: ضعيها في assets/projects واكتبي مسارها مكان null
       مثال: video: { src: D+'design-mistakes.mp4', poster: D+'mistakes-1.webp' } */
    video: { src: null, poster: D+'mistakes-1.webp' },
    gallery: [ { src: D+'mistakes-12.webp' }, { src: D+'mistakes-16.webp' }, { src: D+'mistakes-20.webp' } ] },
  { id: 'darb-tuwaiq', cover: 'assets/covers/darb-tuwaiq.webp',
    link: 'https://bstudio-sa.github.io/darb-tuwaiq/',
    gallery: [ { src: D+'darb-2.webp' }, { src: D+'darb-10.webp' }, { src: D+'darb-20.webp' }, { src: D+'darb-25.webp' } ] }
];
