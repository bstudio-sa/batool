/* ═══════════════════════════════════════════════════════════════
   نصوص الأقسام الجديدة (القائمة، المعرض، الفلتر، العارض، الهويات، الموشن، التفاعلي).
   تُدمج في window.I18N القديم. لإضافة عمل جديد في المعرض أضيفي عنوانه تحت gallery.
   ═══════════════════════════════════════════════════════════════ */
(() => {
const add = (lang, o) => {
  const L = window.I18N[lang];
  Object.keys(o).forEach(k => { L[k] = Object.assign(L[k] || {}, o[k]); });
};

add('ar', {
  ui: {
    nav: { gallery: 'المعرض', identities: 'الهويات البصرية', motion: 'الموشن', interactive: 'التجارب التفاعلية', about: 'نبذة عني', resume: 'السيرة الذاتية', contact: 'تواصل معي' },
    menu: 'القائمة', menuClose: 'إغلاق القائمة', sectionWord: 'القسم', back: 'رجوع',
    filter: 'التصنيف', filterAll: 'الكل',
    filters: { all: 'الكل', poster: 'بوسترات', ad: 'إعلانات', typography: 'تايبوجرافي', social: 'سوشال ميديا', infographic: 'إنفوجرافيك', editorial: 'تصميم تحريري', illustration: 'رسوم رقمية' },
    works: 'أعمال', work: 'عمل', slides: 'شرائح', slide: 'شريحة',
    lb: { close: 'إغلاق', next: 'التالي', prev: 'السابق', zoomIn: 'تكبير', zoomOut: 'تصغير', fit: 'ملاءمة', actual: 'الحجم الكامل', of: 'من', open: 'فتح العمل', swipe: 'اسحب للتنقل بين الشرائح', collection: 'المجموعة' },
    player: { play: 'تشغيل', pause: 'إيقاف مؤقت', mute: 'كتم الصوت', unmute: 'تشغيل الصوت', volume: 'مستوى الصوت', fullscreen: 'ملء الشاشة', exitFs: 'إنهاء ملء الشاشة', seek: 'شريط التقدم' },
    playNow: 'العب الآن',
    open: 'استعرض', view: 'عرض المشروع', caseWord: 'دراسة حالة',
    pageIdentities: { kicker: '٠٢ · الهويات البصرية', title: 'الهويات البصرية', lead: 'من الفكرة إلى الشعار إلى كل ما يحمله: نظام بصري كامل لكل علامة.' },
    pageMotion: { kicker: '٠٣ · الموشن', title: 'الموشن', lead: 'حركة بسيطة وواضحة، تحكي فكرة في ثوانٍ.' },
    pageInteractive: { kicker: '٠٤ · التجارب التفاعلية', title: 'التجارب التفاعلية', lead: 'أفكار تُلعب لا تُشاهد فقط.' },
    docTitleSection: 'بتول الشبيب'
  },
  gallery: {
    checkmate: { title: 'كش ملك', category: 'بوستر' },
    info27: { title: 'السوشل ميديا أقرب مما تتصور', category: 'إنفوجرافيك' },
    jeep: { title: 'جيب رانجلر', category: 'إعلان' },
    social: { title: 'تصاميم التواصل الاجتماعي', category: 'سوشال ميديا', sub: 'B Studio — Social Media Collection' },
    lostintime: { title: 'Lost in Time', category: 'بوستر فيلم' },
    tea: { title: 'في رحاب الشاي', category: 'تايبوجرافي' },
    kufic: { title: 'الخط الكوفي المربع', category: 'تايبوجرافي' },
    sitar: { title: 'السِّتار', category: 'تصميم غلاف مجلة' },
    illustrations: { title: 'الرسوم الرقمية', category: 'رسوم رقمية', sub: 'Digital Illustrations' },
    tamrah: { title: 'تمرة', category: 'إعلان' },
    villa: { title: 'إعلان عقاري', category: 'إعلان' },
    woman: { title: 'WOMAN', category: 'تصميم غلاف مجلة' },
    furniture: { title: 'تخفيضات نهاية الموسم', category: 'إعلان' },
    ghareeb: { title: 'غريب الدار', category: 'بوستر فيلم' },
    jalees: { title: 'جليس توده ويودّك', category: 'تايبوجرافي' },
    info28: { title: 'سلبيات السوشال ميديا', category: 'إنفوجرافيك' },
    riyadh: { title: 'جريدة الرياض', category: 'تصميم تحريري' }
  },
  items: {
    'ill-fruit': 'سلة فواكه', 'ill-char': 'تصميم شخصية', 'ill-line': 'لاين آرت', 'ill-deer': 'غزال لو بولي', 'ill-land': 'منظر طبيعي',
    carousel: 'كاروسيل: خمسة أسئلة قبل أن تصمم', socfam: 'منشور لعبة العائلة'
  },
  projects: {
    'lost-pen': {
      title: 'القلم الضائع',
      category: 'رسوم متحركة للشخصيات',
      overview: 'رسم متحرك ثنائي الأبعاد مدته 30 ثانية بدقة 1920×1080، بشخصية جاهزة قمتُ بتحريكها.',
      role: 'تحريك الشخصية ثنائي الأبعاد باستخدام Adobe After Effects، بالاعتماد على شخصية جاهزة.',
      alts: { 'lost-pen-poster': 'لقطة من فيلم القلم الضائع' }
    },
    'forest-walk': {
      title: 'رحلة في الغابة',
      category: 'رسوم متحركة للشخصيات',
      overview: 'رسم متحرك ثنائي الأبعاد مدته 15 ثانية بدقة 1920×1080، من رسمي وتحريكي بالكامل: الشخصية والبيئة والحركة.',
      role: 'رسم الشخصية والخلفية وتحريكهما بالكامل.',
      alts: { 'forest-walk-poster': 'لقطة من أنميشن رحلة في الغابة' }
    },
    'darb-tuwaiq': {
      title: 'درب طويق',
      category: 'لعبة منصات بفن البكسل · تجربة تفاعلية',
      overview: 'لعبة منصات ثنائية الأبعاد بفن البكسل وهوية سعودية. يبدأ اللاعب من واحة نخيل في نجد، ويعبر القرى الطينية والكورنيش وحقول الورد والحِجر وقاع البحر، ويجمع العملات الذهبية ويتجاوز العقارب والحفر. تعمل من المتصفح مباشرة، على الكمبيوتر والجوال.',
      role: 'الفكرة الأصلية والتوجيه الإبداعي والتصميم البصري وتجربة اللعب.',
      link: 'العب الآن',
      sections: [
        { label: 'الفكرة', title: 'رحلة في المملكة بلعبة منصات', text: ['أردت لعبة بسيطة يفهمها أي شخص من أول دقيقة، لكن عالمها يحمل تفاصيل المكان: النخيل والتمر والبيوت الطينية والبحر والجبال.', 'كل منطقة لها ألوانها وبيئتها وعناصرها وموسيقاها.'] },
        { label: 'الشخصيات', title: 'مطلق ونورة', text: ['يختار اللاعب بين شخصيتين بفن البكسل: مطلق بثوبه وشماغه، ونورة بعباءتها وحجابها.', 'ويكتب اسمه ليظهر في لوحة أبطال لأفضل 10 نتائج.'] },
        { label: 'العوالم', title: 'خريطة ومراحل من لقطات اللعبة', text: ['خريطة للمملكة تنقل اللاعب بين المناطق، و26 مرحلة قابلة للعب في أربع مناطق: الرياض ونجد، والمنطقة الشرقية، ومكة المكرمة، والمدينة المنورة.', 'اللقطات هنا مأخوذة من داخل اللعبة نفسها.'] },
        { label: 'آليات اللعب', title: 'بسيطة في أول دقيقة', text: ['المشي والقفز والقفزة المزدوجة، والقفز فوق العقارب للتخلص منها.', 'تمرة ذهبية تمنح قدرة رمي النواة لوقت محدود.', 'ألغاز بيئية بمفاتيح وبوابات، وماء وتيارات، ورمال متحركة، ورياح، وعملات وقلوب في كل مرحلة.', 'أزرار لمس للجوال قابلة للتخصيص.'] },
        { label: 'دوري', title: 'الفكرة والتوجيه والتصميم', text: ['الفكرة الأصلية، والتوجيه الإبداعي، والتصميم البصري وتجربة اللعب: الشخصيات والمناطق والمراحل وآليات اللعب، ومراجعة النتيجة.'] }
      ],
      alts: { 'darb-start': 'شاشة البداية', 'darb-chars': 'شخصيتا اللعبة مطلق ونورة', 'darb-map': 'خريطة المملكة', 'darb-oasis': 'مرحلة واحة النخيل', 'darb-khobar': 'مرحلة كورنيش الخبر', 'darb-qatif': 'مرحلة بساتين القطيف', 'darb-makkah': 'مرحلة حقول الورد', 'darb-alula': 'مرحلة الحِجر', 'darb-yanbu': 'مرحلة ينبع التاريخية', 'darb-sea': 'مرحلة أعماق ينبع' }
    }
  }
});

add('en', {
  ui: {
    nav: { gallery: 'Gallery', identities: 'Brand Identities', motion: 'Motion', interactive: 'Interactive', about: 'About', resume: 'Resume', contact: 'Contact' },
    menu: 'Menu', menuClose: 'Close menu', sectionWord: 'Section', back: 'Back',
    filter: 'Filter', filterAll: 'All',
    filters: { all: 'All', poster: 'Posters', ad: 'Ads', typography: 'Typography', social: 'Social Media', infographic: 'Infographics', editorial: 'Editorial', illustration: 'Illustration' },
    works: 'works', work: 'work', slides: 'slides', slide: 'slide',
    lb: { close: 'Close', next: 'Next', prev: 'Previous', zoomIn: 'Zoom in', zoomOut: 'Zoom out', fit: 'Fit', actual: 'Full size', of: 'of', open: 'Open work', swipe: 'Swipe to move between slides', collection: 'Collection' },
    player: { play: 'Play', pause: 'Pause', mute: 'Mute', unmute: 'Unmute', volume: 'Volume', fullscreen: 'Fullscreen', exitFs: 'Exit fullscreen', seek: 'Seek' },
    playNow: 'PLAY NOW',
    open: 'Open', view: 'View project', caseWord: 'Case study',
    pageIdentities: { kicker: '02 · Brand Identities', title: 'Brand Identities', lead: 'From the idea to the logo to everything it carries: a complete visual system for each brand.' },
    pageMotion: { kicker: '03 · Motion', title: 'Motion', lead: 'Simple, clear movement that tells an idea in seconds.' },
    pageInteractive: { kicker: '04 · Interactive', title: 'Interactive', lead: 'Ideas you play, not just look at.' },
    docTitleSection: 'Batool Al Shabeeb'
  },
  gallery: {
    checkmate: { title: 'CHECKMATE', category: 'Poster' },
    info27: { title: 'Social Media, Closer Than You Think', category: 'Infographic' },
    jeep: { title: 'Jeep Wrangler', category: 'Ad' },
    social: { title: 'Social Media Collection', category: 'Social Media', sub: 'B Studio — Social Media Collection' },
    lostintime: { title: 'Lost in Time', category: 'Film Poster' },
    tea: { title: 'In the Company of Tea', category: 'Typography' },
    kufic: { title: 'Square Kufic', category: 'Typography' },
    sitar: { title: 'Al-Sitar', category: 'Magazine Cover Design' },
    illustrations: { title: 'Digital Illustrations', category: 'Illustration', sub: 'Digital Illustrations' },
    tamrah: { title: 'TAMRAH', category: 'Ad' },
    villa: { title: 'Real Estate Ad', category: 'Ad' },
    woman: { title: 'WOMAN', category: 'Magazine Cover Design' },
    furniture: { title: 'End-of-Season Sale', category: 'Ad' },
    ghareeb: { title: 'A Stranger at Home', category: 'Film Poster' },
    jalees: { title: 'Jalees Toudah wa Yoduk', category: 'Typography' },
    info28: { title: 'The Downsides of Social Media', category: 'Infographic' },
    riyadh: { title: 'Al-Riyadh Newspaper', category: 'Editorial' }
  },
  items: {
    'ill-fruit': 'Fruit basket', 'ill-char': 'Character design', 'ill-line': 'Line art', 'ill-deer': 'Low-poly deer', 'ill-land': 'Landscape',
    carousel: 'Carousel: five questions before you design', socfam: 'Family game post'
  },
  projects: {
    'lost-pen': {
      title: 'THE LOST PEN',
      category: 'Character Animation',
      overview: 'A 30-second 2D animation at 1920×1080, with a pre-designed character that I animated.',
      role: '2D character animation in Adobe After Effects using a pre-designed character.',
      alts: { 'lost-pen-poster': 'Still from The Lost Pen' }
    },
    'forest-walk': {
      title: 'A WALK IN THE FOREST',
      category: 'Character Animation',
      overview: 'A 15-second 2D animation at 1920×1080, fully drawn and animated by me: the character, the environment and the motion.',
      role: 'Illustration of the character and background, and their full animation.',
      alts: { 'forest-walk-poster': 'Still from A Walk in the Forest' }
    },
    'darb-tuwaiq': {
      title: 'DARB TUWAIQ',
      category: 'Pixel-art Platformer · Interactive',
      overview: 'A 2D pixel-art platformer with a Saudi identity. The player starts in a palm oasis in Najd and crosses mud-brick villages, the seafront, rose fields, Hegra and the sea floor, collecting gold coins and getting past scorpions and pits. It runs straight in the browser, on desktop and mobile.',
      role: 'Original concept, creative direction, visual design and play experience.',
      link: 'PLAY NOW',
      sections: [
        { label: 'The idea', title: 'A journey through the Kingdom, as a platformer', text: ['I wanted a simple game anyone understands in the first minute, in a world that carries the details of the place: palms, dates, mud-brick houses, the sea and the mountains.', 'Every region has its own colours, environment, objects and music.'] },
        { label: 'Characters', title: 'Mutlaq and Noura', text: ['The player picks one of two pixel-art characters: Mutlaq in thobe and shemagh, or Noura in abaya and hijab.', 'Players enter a name to appear on a top-10 leaderboard.'] },
        { label: 'Worlds', title: 'A map and levels, from the game itself', text: ['A map of the Kingdom moves the player between regions, with 26 playable levels in four regions: Riyadh and Najd, the Eastern Province, Makkah and Madinah.', 'The screens here were captured from the game itself.'] },
        { label: 'Mechanics', title: 'Simple in the first minute', text: ['Walk, jump and double-jump; land on scorpions to defeat them.', 'A golden date gives a time-limited pit-throwing power.', 'Environmental puzzles with keys and gates, water and currents, quicksand and wind, plus coins and hearts in every level.', 'Customisable touch controls for mobile.'] },
        { label: 'My role', title: 'Concept, direction and design', text: ['The original concept, creative direction, visual design and play experience: characters, regions, levels and mechanics, and reviewing the result.'] }
      ],
      alts: { 'darb-start': 'Start screen', 'darb-chars': 'The two characters, Mutlaq and Noura', 'darb-map': 'Map of the Kingdom', 'darb-oasis': 'Palm oasis level', 'darb-khobar': 'Khobar seafront level', 'darb-qatif': 'Qatif orchards level', 'darb-makkah': 'Rose fields level', 'darb-alula': 'Hegra level', 'darb-yanbu': 'Historic Yanbu level', 'darb-sea': 'Yanbu underwater level' }
    }
  }
});
})();
