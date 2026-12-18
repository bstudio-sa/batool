/* ═══════════════════════════════════════════════════════════════
   كل نصوص الموقع بالعربية والإنجليزية — عدّلي أي جملة هنا مباشرة.

   لإضافة مشروع جديد:
   1) أضيفي بياناته وصوره في js/projects.js بمعرّف id جديد
   2) أضيفي نصوصه تحت projects بنفس الـ id، مرة داخل ar ومرة داخل en
   ═══════════════════════════════════════════════════════════════ */
window.I18N = {

/* ─────────────────────────  العربية  ───────────────────────── */
ar: {
  dir: 'rtl',
  ui: {
    docTitle: 'بتول الشبيب — مصممة جرافيك',
    docDesc: 'ملف أعمال بتول الشبيب، مصممة جرافيك: الهوية البصرية، تصميم المطبوعات، والموشن جرافيك.',
    name: 'بتول الشبيب',
    gallery: 'المعرض', grid: 'الشبكة',
    about: 'نبذة', resume: 'السيرة الذاتية', talk: 'تواصل معي',
    sfx: 'الصوت',
    role: 'مصممة جرافيك', location: 'المنطقة الشرقية، السعودية', copyright: '© بتول الشبيب',
    close: 'إغلاق',
    projectWord: 'المشروع',
    overview: 'عن المشروع', myRole: 'دوري في المشروع',
    scrollHint: 'مرّر لمشاهدة صور المشروع ↓',
    prev: '→ المشروع السابق', next: 'المشروع التالي ←',
    videoPlay: 'تشغيل الفيديو', videoCover: 'غلاف الفيديو',
    cover: 'غلاف مشروع',
    a11yNav: 'القائمة الرئيسية', a11yView: 'طريقة العرض', a11yProjects: 'المشاريع',
    a11yJump: 'الانتقال إلى مشروع آخر', a11yGallery: 'صور المشروع', a11yLang: 'اللغة'
  },
  about: {
    kicker: 'نبذة',
    nameHtml: 'بتول<br>الشبيب',
    lead: 'أنا بتول الشبيب، مصممة جرافيك من المنطقة الشرقية، أعمل في مجال التصميم منذ عام 2019. أتخصص في تصميم الهويات البصرية والمطبوعات والموشن جرافيك، وأجمع بين التصميم والتنفيذ الطباعي، بدءًا من تطوير الفكرة وحتى الوصول إلى المنتج النهائي.\n\nأهتم بالتفاصيل التي تمنح كل مشروع شخصيته، وأسعى إلى ابتكار حلول بصرية تجمع بين الجمال والوظيفة وتخدم أهداف العلامة التجارية.',
    rows: [
      ['الخبرة', 'مصممة جرافيك مستقلة، 2019 – حتى الآن. مشاريع عملاء، وخط منتجات مطبوعة خاص بي أقدمه حاليًا تحت علامتي B Studio.'],
      ['التخصصات', 'الهوية البصرية · تصميم المطبوعات · الإخراج الفني للصفحات · تصميم وسائل التواصل · الموشن جرافيك'],
      ['البرامج', 'أدوبي إليستريتور وفوتوشوب (إتقان) · أدوبي أفتر إفكتس (مستوى متوسط) · أتدرب حاليًا على إن ديزاين وبريميير برو'],
      ['الطباعة والإنتاج', 'تجهيز الملفات للطباعة وضبط المقاسات والهوامش وخطوط القص · الطباعة على Epson L8050 · القص على Silhouette Cameo · الخامات والتجليد والتغليف والتشطيب'],
      ['التعليم', 'دبلوم التصميم الجرافيكي، قيد الدراسة منذ أغسطس 2025'],
      ['التدريب التعاوني 2027', 'متاحة للتدريب التعاوني، والبداية المتوقعة في مايو 2027 (بعد تأكيد المعهد). أفضّل التدريب الحضوري في المنطقة الشرقية.']
    ]
  },
  resumePanel: {
    kicker: 'السيرة الذاتية',
    title: 'حمّل نسختك.',
    cvAr: 'السيرة الذاتية بالعربية', cvEn: 'السيرة الذاتية بالإنجليزية',
    pdf: 'PDF'
  },
  contact: {
    kicker: 'تواصل معي',
    titleHtml: 'لنصنع عملًا ينجح على الشاشة <em>وعلى الورق.</em>',
    email: 'البريد الإلكتروني', linkedin: 'لينكدإن', instagram: 'إنستغرام'
  },
  projects: {
    'qutna': {
      title: 'قُطنة',
      category: 'هوية بصرية وتغليف',
      overview: 'هوية بصرية ومنظومة تغليف لعلامة أعواد قطنية، تقوم على فكرة صغيرة واحدة: قطعة القطن في طرف العود.',
      role: 'تصميم الهوية وفكرة التغليف.',
      sections: [
        { label: 'الفكرة', title: 'قطنة', text: ['«قُطنة» هي قطعة القطن نفسها التي في طرف العود. اسم قصير، مألوف في كل بيت عربي، وسهل النطق والحفظ.', 'زهرة القطن مدمجة في التاء المربوطة فصارت جزءًا من الكلمة، وخمس نقاط معيّنة الشكل توازن التكوين.'] },
        { label: 'النظام', title: 'صُمّمت لتُستخدم', text: ['مساحة الأمان حول الشعار تساوي ارتفاع نقطة واحدة. أقل عرض: 25 مم في الطباعة و120 بكسل على الشاشة. الخط: Readex Pro.'] },
        { label: 'اللغة البصرية', title: 'حديقة من تفاصيل صغيرة', text: ['زهور القطن والسيقان والبتلات تتكرر في نمط واحد، بنسختين فاتحة وداكنة. والنمط يحمل حضور العلامة حتى حين يغيب الشعار.'] },
        { label: 'التغليف', title: 'عبوة تستحق أن تبقى', text: ['تبقى: علبة الزهرة صُممت لتظل على الرف.', 'تُعاد تعبئتها: كيس خفيف يحمل الدفعة التالية من الأعواد.', 'تتكرر: علبة واحدة، تعبئات كثيرة، وتغليف أقل في النفايات.'] }
      ],
      palette: ['عاجي دافئ', 'توتي عميق', 'وردي قطني', 'أزرق ضبابي', 'أصفر زبدي'],
      captions: { 'qutna-box': 'علبة الزهرة، تصوّر للمنتج', 'qutna-pouch': 'كيس إعادة التعبئة، الواجهة' },
      alts: { 'qutna-logo': 'شعار قطنة', 'qutna-clearspace': 'مساحة الأمان حول الشعار', 'qutna-pattern-dark': 'النمط الداكن', 'qutna-pattern-light': 'النمط الفاتح', 'qutna-icons': 'مجموعة الأيقونات الخطية', 'qutna-box': 'علبة الزهرة', 'qutna-pouch': 'كيس إعادة التعبئة' }
    },
    'checkmate': {
      title: 'كش ملك',
      category: 'تصميم ملصق وتوجيه فني',
      overview: 'ملصق سينمائي من أعمالي الشخصية: ملك في أعلى نقطة، تحاصره القطع التي أطبقت عليه. قرص أصفر واحد يمسك العين، وكل ما عداه يصعد نحوه.',
      role: 'التوجيه الفني، التكوين، المعالجة الطباعية، الإخراج والتشطيب.',
      alts: { 'checkmate-poster': 'ملصق كش ملك' }
    },
    'sanam': {
      title: 'سنام',
      category: 'شعار وهوية بصرية · مشروع افتراضي',
      overview: 'مشروع افتراضي لهوية علامة عبايات. شعار كتابي عربي بخط ثقيل راسخ، بدرجات بنية من لون الوبر.',
      role: 'تصميم الشعار والهوية البصرية وتطبيقاتها: الواجهة وبطاقة الأعمال والستيكرات. التطبيقات معروضة على قوالب موك أب جاهزة.',
      alts: { 'sanam-facade': 'شعار سنام على واجهة مبنى', 'sanam-card': 'وجه بطاقة أعمال سنام', 'sanam-stickers': 'ورقة ستيكرات سنام' }
    },
    'tamrah': {
      title: 'تمرة',
      category: 'تصميم إعلاني · مشروع افتراضي',
      overview: 'تمر، لكنه فوّار. العلبة ثابتة والرذاذ هو الذي يتكلم، بإضاءة كهرمانية على خلفية تكاد تكون سوداء، وسطر عربي قصير يحمل خفة الظل.',
      role: 'التصميم الجرافيكي، التكوين البصري، والتوجيه الفني.',
      alts: { 'tamrah-poster': 'إعلان مشروب تمرة' }
    },
    'design-mistakes': {
      title: '٥ أخطاء شائعة في التصميم',
      category: 'توجيه إبداعي وموشن',
      overview: 'فيديو توضيحي بالعربية مدته 28 ثانية: خمسة أخطاء شائعة في التصميم الجرافيكي، يُسمّى كل خطأ، ويُعرض، ثم يُصحَّح على الشاشة.',
      role: 'تطوير الفكرة والتوجيه الإبداعي.',
      alts: { 'mistakes-1': 'شاشة العنوان', 'mistakes-12': 'التباين، قبل وبعد', 'mistakes-16': 'المحاذاة، قبل وبعد', 'mistakes-20': 'التسلسل البصري، قبل وبعد' }
    },
    'darb-tuwaiq': {
      title: 'درب طويق',
      category: 'تصميم تفاعلي وفكرة لعبة',
      overview: 'مشروع تفاعلي شخصي: لعبة منصات بفن البكسل، في عالم مستوحى من نجد والمنطقة الشرقية: قرى الطين والنخيل والتمر والعملات الذهبية.',
      role: 'الفكرة والتوجيه الإبداعي: الشخصيات، العالم، المراحل، آليات اللعب والمراجعة.',
      link: 'جرّب اللعبة',
      alts: { 'darb-2': 'شاشة البداية واختيار الشخصية', 'darb-10': 'من داخل اللعبة', 'darb-20': 'لقطة قفز من داخل اللعبة', 'darb-25': 'بوابة القرية' }
    }
  }
},

/* ─────────────────────────  English  ───────────────────────── */
en: {
  dir: 'ltr',
  ui: {
    docTitle: 'Batool Al Shabeeb — Graphic Designer',
    docDesc: 'Portfolio of Batool Al Shabeeb, graphic designer: brand identity, print and motion graphics.',
    name: 'Batool Al Shabeeb',
    gallery: 'Gallery', grid: 'Grid',
    about: 'About', resume: 'Resume', talk: 'Let’s Talk',
    sfx: 'SFX',
    role: 'Graphic Designer', location: 'Eastern Province, Saudi Arabia', copyright: '© Batool Al Shabeeb',
    close: 'Close',
    projectWord: 'Project',
    overview: 'Project overview', myRole: 'My role',
    scrollHint: 'Scroll for the project gallery ↓',
    prev: '← Previous project', next: 'Next project →',
    videoPlay: 'Play video', videoCover: 'Video cover',
    cover: 'Cover:',
    a11yNav: 'Main', a11yView: 'View', a11yProjects: 'Projects',
    a11yJump: 'Jump ahead', a11yGallery: 'Project gallery', a11yLang: 'Language'
  },
  about: {
    kicker: 'About',
    nameHtml: 'Batool<br>Al Shabeeb',
    lead: 'I’m Batool Al Shabeeb, a graphic designer based in Saudi Arabia’s Eastern Province, working in design since 2019. I specialise in brand identity, print design and motion graphics, and I pair design with hands-on print production, taking each project from early concept to finished product.\n\nI care about the details that give a project its character, and I create visual solutions that balance beauty with function and serve the goals of the brand.',
    rows: [
      ['Experience', 'Freelance Graphic Designer, 2019 – present. Client work and my own printed product line, currently under my brand B Studio.'],
      ['Specialties', 'Brand identity · Print design · Layout · Social media design · Motion graphics'],
      ['Software', 'Adobe Illustrator and Photoshop (proficient) · Adobe After Effects (intermediate) · currently training in InDesign and Premiere Pro'],
      ['Print & production', 'Print-ready files, dimensions, margins and cut lines · Printing on Epson L8050 · Cutting on Silhouette Cameo · Materials, binding, packaging and finishing'],
      ['Education', 'Graphic Design Diploma, in progress since August 2025'],
      ['Co-op 2027', 'Available for cooperative training, expected to start in May 2027 (subject to confirmation by the institute). Preferred: on-site in the Eastern Province.']
    ]
  },
  resumePanel: {
    kicker: 'Resume',
    title: 'Take a copy.',
    cvAr: 'Arabic CV', cvEn: 'English CV',
    pdf: 'PDF'
  },
  contact: {
    kicker: 'Let’s talk',
    titleHtml: 'Let’s make something that works on screen <em>and on paper.</em>',
    email: 'Email', linkedin: 'LinkedIn', instagram: 'Instagram'
  },
  projects: {
    'qutna': {
      title: 'QUTNA',
      category: 'Brand Identity & Packaging',
      overview: 'A visual identity and packaging system for a cotton-swab brand, built around one small idea: the piece of cotton at the tip of the swab.',
      role: 'Identity design and packaging concept.',
      sections: [
        { label: 'The idea', title: 'Qutna', text: ['“Qutna” is the small piece of cotton itself, exactly what sits on the tip of a swab. Short, familiar in every Arab home, and easy to say and remember.', 'The cotton flower is built into the ta’ marbuta, so it becomes part of the word. Five diamond dots balance the composition.'] },
        { label: 'System', title: 'Built to be used', text: ['Clear space equals the height of one dot. Minimum width: 25 mm in print, 120 px on screen. Typeface: Readex Pro.'] },
        { label: 'Visual language', title: 'A garden of small things', text: ['Cotton flowers, stems and petals form one repeat, in a light and a dark version. The pattern carries the brand even when the logo is out of view.'] },
        { label: 'Packaging', title: 'A pack worth keeping', text: ['Keep — the flower box is designed to stay on the shelf.', 'Refill — a light pouch brings the next set of swabs.', 'Repeat — one box, many refills, less packaging thrown away.'] }
      ],
      palette: ['Warm Ivory', 'Deep Berry', 'Cotton Rose', 'Mist Blue', 'Butter Yellow'],
      captions: { 'qutna-box': 'Flower box, product visualisation', 'qutna-pouch': 'Refill pouch, front' },
      alts: { 'qutna-logo': 'Qutna Arabic wordmark', 'qutna-clearspace': 'Logo clear space', 'qutna-pattern-dark': 'Dark pattern', 'qutna-pattern-light': 'Light pattern', 'qutna-icons': 'Line icon set', 'qutna-box': 'Flower box', 'qutna-pouch': 'Refill pouch front' }
    },
    'checkmate': {
      title: 'CHECKMATE',
      category: 'Poster Design & Art Direction',
      overview: 'A personal cinematic poster: a king on the highest ground, surrounded by the pieces that closed in on him. One yellow disc holds the eye; everything else climbs toward it.',
      role: 'Art direction, composition, typographic treatment, layout and finishing.',
      alts: { 'checkmate-poster': 'Checkmate poster' }
    },
    'sanam': {
      title: 'SANAM',
      category: 'Logo & Visual Identity · Concept Project',
      overview: 'A concept identity for an abaya brand. An Arabic wordmark with a heavy, grounded line, set in camel browns.',
      role: 'Logo design and visual identity with its applications: facade, business card and stickers. Applications are shown on ready-made mockup templates.',
      alts: { 'sanam-facade': 'Sanam wordmark on a facade', 'sanam-card': 'Sanam business card, front', 'sanam-stickers': 'Sanam sticker sheet' }
    },
    'tamrah': {
      title: 'TAMRAH',
      category: 'Advertising Design · Concept Project',
      overview: 'Dates, but fizzy. The can stays still while the splash does the talking, lit in amber against near-black, with a short Arabic line carrying the humour.',
      role: 'Graphic design, visual composition and art direction.',
      alts: { 'tamrah-poster': 'Tamrah Soda poster' }
    },
    'design-mistakes': {
      title: '5 COMMON DESIGN MISTAKES',
      category: 'Creative Direction & Motion Project',
      overview: 'A 28-second Arabic explainer: five common graphic design mistakes, each one named, shown, then fixed on screen.',
      role: 'Concept Development & Creative Direction.',
      alts: { 'mistakes-1': 'Title screen', 'mistakes-12': 'Contrast, before and after', 'mistakes-16': 'Alignment, before and after', 'mistakes-20': 'Visual hierarchy, before and after' }
    },
    'darb-tuwaiq': {
      title: 'DARB TUWAIQ',
      category: 'Interactive Design & Game Concept',
      overview: 'A personal interactive project: a pixel-art platformer set in a world inspired by Najd and the Eastern Province: mud-brick villages, palms, dates and gold coins.',
      role: 'Concept and creative direction: characters, world, levels, mechanics and review.',
      link: 'PLAY THE GAME',
      alts: { 'darb-2': 'Start screen and character selection', 'darb-10': 'Gameplay', 'darb-20': 'Gameplay, jump', 'darb-25': 'Village gate' }
    }
  }
}
};
