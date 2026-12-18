/* ═══════════════════════════════════════════════════════════════
   بيانات الموقع — كل شيء هنا بنسق واحد سهل الإضافة:

   GALLERY  : بطاقات المعرض الرئيسي — كل عمل بطاقة مستقلة (بالترتيب اليدوي ORDER).
              cover (800×1176) + src (الصورة الكاملة) + w,h  — والكاروسيل له slides.
              لإضافة عمل: سطر في BY + اسمه في ORDER + عنوانه في i18n-more.js + تفاصيله في works.js
   IDENTITIES / MOTION / INTERACTIVE : أقسام الصفحات الخاصة. كل عنصر يشير إلى id في CASES.
   CASES    : صفحات الدراسات (قُطنة، سنام، القلم الضائع، درب طويق) — نصوصها في i18n.js و i18n-more.js
   ═══════════════════════════════════════════════════════════════ */
const G = 'assets/g/', S = 'assets/s/', D = 'assets/projects/', I = 'assets/i/', M = 'assets/m/';

/* المعرض: كل عمل بطاقة مستقلة (بالترتيب اليدوي المعروض — Checkmate أولًا فيظهر في المنتصف عند الفتح) */
const W1 = (id, cat, folder, w, h, extra) => Object.assign({ id, cat, type: 'single', cover: G + id + '-c.webp', src: folder + id + '.webp', w, h }, extra || {});
const SOC = id => W1(id, 'social', S, 1920, 2400);
const ILL = (id, w, h) => W1(id, 'illustration', G, w, h);
const BY = {
  checkmate: W1('checkmate', 'poster', G, 1080, 1921),
  info27: W1('info27', 'infographic', G, 2121, 3000, { scroll: true }),
  jeep: W1('jeep', 'ad', G, 1080, 1479),
  lostintime: W1('lostintime', 'poster', G, 1024, 1536),
  tea: W1('tea', 'typography', G, 2160, 2160),
  kufic: W1('kufic', 'typography', G, 1945, 1904),
  sitar: W1('sitar', 'poster', G, 1980, 2800),
  tamrah: W1('tamrah', 'ad', G, 1839, 2600),
  villa: W1('villa', 'ad', G, 1080, 1350),
  woman: W1('woman', 'poster', G, 1080, 1920),
  furniture: W1('furniture', 'ad', G, 1080, 1350),
  ghareeb: W1('ghareeb', 'poster', G, 1950, 2600),
  jalees: W1('jalees', 'typography', G, 2160, 2160),
  info28: W1('info28', 'infographic', G, 1912, 3200, { scroll: true }),
  riyadh: W1('riyadh', 'editorial', G, 2122, 3000, { scroll: true }),
  'ill-char': ILL('ill-char', 1623, 2296), 'ill-line': ILL('ill-line', 1725, 2156), 'ill-deer': ILL('ill-deer', 1623, 2296),
  'ill-land': ILL('ill-land', 2352, 1568), 'ill-fruit': ILL('ill-fruit', 2156, 1725),
  soc01: SOC('soc01'), soc02: SOC('soc02'), soc03: SOC('soc03'), soc04: SOC('soc04'), soc05: SOC('soc05'),
  soc06: SOC('soc06'), soc07: SOC('soc07'), soc08: SOC('soc08'), soc09: SOC('soc09'),
  socfam: W1('socfam', 'social', S, 1080, 1350),
  carousel: Object.assign(W1('car1', 'social', S, 1920, 2400), { id: 'carousel', cover: G + 'car1-c.webp', slides: [{ src: S+'car1.webp', w: 1920, h: 2400 }, { src: S+'car2.webp', w: 1920, h: 2400 }, { src: S+'car3.webp', w: 1920, h: 2400 }, { src: S+'car4.webp', w: 1920, h: 2400 }, { src: S+'car5.webp', w: 1920, h: 2400 }, { src: S+'car6.webp', w: 1920, h: 2400 }, { src: S+'car7.webp', w: 1920, h: 2400 }] })
};
const ORDER = ['checkmate', 'ill-char', 'soc01', 'jeep', 'lostintime', 'soc03', 'info27', 'sitar', 'soc07', 'ill-land', 'tamrah', 'soc02',
  'woman', 'furniture', 'soc05', 'ghareeb', 'ill-line', 'carousel', 'kufic', 'riyadh', 'soc04', 'ill-deer', 'villa', 'soc08',
  'tea', 'socfam', 'info28', 'ill-fruit', 'soc06', 'jalees', 'soc09'];
window.GALLERY = ORDER.map(id => BY[id]);
window.FILTERS = ['all', 'poster', 'ad', 'typography', 'social', 'infographic', 'editorial', 'illustration'];

/* الأقسام الخاصة */
window.SECTIONS = {
  identities:  ['qutna', 'sanam'],
  motion:      ['lost-pen', 'forest-walk'],
  interactive: ['darb-tuwaiq']
};

/* دراسات الحالة */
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
  { id: 'sanam', cover: 'assets/covers/sanam.webp',
    gallery: [ { src: D+'sanam-facade.webp' }, { src: D+'sanam-card.webp' }, { src: D+'sanam-stickers.webp' } ] },
  { id: 'lost-pen', wide: true, cover: M+'lost-pen-poster.webp',
    video: { src: M+'lost-pen.mp4', poster: M+'lost-pen-poster.webp' } },
  { id: 'forest-walk', wide: true, cover: M+'forest-walk-poster.webp',
    video: { src: M+'forest-walk.mp4', poster: M+'forest-walk-poster.webp' } },
  { id: 'darb-tuwaiq', wide: true, cover: I+'darb-start.webp',
    link: 'https://bstudio-sa.github.io/darb-tuwaiq/',
    sections: [
      { media: [ { src: I+'darb-start.webp' } ] },
      { media: [ { src: I+'darb-chars.webp', bg: '#f6ebdd', fit: 'contain', pixel: true } ] },
      { media: [ { src: I+'darb-map.webp' },
                 { src: I+'darb-oasis.webp', half: true }, { src: I+'darb-khobar.webp', half: true },
                 { src: I+'darb-qatif.webp', half: true }, { src: I+'darb-makkah.webp', half: true },
                 { src: I+'darb-alula.webp', half: true }, { src: I+'darb-yanbu.webp', half: true },
                 { src: I+'darb-sea.webp' } ] },
      { media: [] },
      { media: [] }
    ] }
];
