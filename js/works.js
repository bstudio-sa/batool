/* تفاصيل الأعمال (نافذة العمل) — تُعرض فقط الحقول المؤكَّدة؛ الحقل الفارغ لا يظهر.
   sw      : البرامج المستخدمة (مفاتيح من SW) — لا تُضاف إلا بعد تأكيدها
   ar/en   : overview نبذة · type نوع المشروع · role دوري · skills المهارات والتقنيات
   الأعمال التي ليس فيها sw أو type أو skills بانتظار تأكيدكِ (انظري قائمة التأكيد). */
(() => {
const I = window.I18N;

/* تسميات النافذة */
Object.assign(I.ar.ui, { work: { overview: 'نبذة عن العمل', software: 'البرامج المستخدمة', skills: 'المهارات والتقنيات', type: 'نوع المشروع', role: 'دوري في العمل', slides: 'الشرائح', slideOf: 'من', full: 'ملء الشاشة', exitFull: 'خروج', swipeHint: 'اسحب لتصفح الشرائح' } });
Object.assign(I.en.ui, { work: { overview: 'Project Overview', software: 'Software Used', skills: 'Skills & Techniques', type: 'Project Type', role: 'My Role', slides: 'Slides', slideOf: 'of', full: 'Full screen', exitFull: 'Exit', swipeHint: 'Swipe to browse the slides' } });

/* عناوين وتصنيفات الأعمال التي كانت داخل مجموعات */
const SOCIAL_AR = 'سوشال ميديا', SOCIAL_EN = 'Social Media', ILL_AR = 'رسم رقمي', ILL_EN = 'Digital Illustration';
const g = (lang, o) => Object.assign(I[lang].gallery, o);
g('ar', {
  soc01: { title: 'كيف توصل لجمهورك', category: SOCIAL_AR }, soc02: { title: 'ليش محد يوقف عند منشورك', category: SOCIAL_AR },
  soc03: { title: 'مو كل ترند يناسب مشروعك', category: SOCIAL_AR }, soc04: { title: 'كل لايك يعني إنك نجحت؟', category: SOCIAL_AR },
  soc05: { title: 'الشعار مو الهوية كلها', category: SOCIAL_AR }, soc06: { title: 'وش تنشر اليوم', category: SOCIAL_AR },
  soc07: { title: 'قبل تطلق إعلانك', category: SOCIAL_AR }, soc08: { title: 'تصميمك واضح من أول نظرة', category: SOCIAL_AR },
  soc09: { title: 'وش يصير بعد ما تبدأ معنا', category: SOCIAL_AR }, socfam: { title: 'منشور لعبة العائلة', category: SOCIAL_AR },
  carousel: { title: 'كاروسيل: خمسة أسئلة قبل أن تصمم', category: SOCIAL_AR },
  'ill-char': { title: 'تصميم شخصية', category: ILL_AR }, 'ill-line': { title: 'لاين آرت', category: ILL_AR },
  'ill-deer': { title: 'غزال لو بولي', category: ILL_AR }, 'ill-land': { title: 'منظر طبيعي', category: ILL_AR }, 'ill-fruit': { title: 'سلة فواكه', category: ILL_AR }
});
g('en', {
  soc01: { title: 'How to Reach Your Audience', category: SOCIAL_EN }, soc02: { title: 'Why No One Stops at Your Post', category: SOCIAL_EN },
  soc03: { title: 'Not Every Trend Fits Your Business', category: SOCIAL_EN }, soc04: { title: 'Does Every Like Mean Success?', category: SOCIAL_EN },
  soc05: { title: 'A Logo Is Not the Whole Identity', category: SOCIAL_EN }, soc06: { title: 'What to Post Today', category: SOCIAL_EN },
  soc07: { title: 'Before You Launch Your Ad', category: SOCIAL_EN }, soc08: { title: 'Clear at First Glance', category: SOCIAL_EN },
  soc09: { title: 'What Happens After You Start With Us', category: SOCIAL_EN }, socfam: { title: 'Family Game Post', category: SOCIAL_EN },
  carousel: { title: 'Carousel: Five Questions Before You Design', category: SOCIAL_EN },
  'ill-char': { title: 'Character Design', category: ILL_EN }, 'ill-line': { title: 'Line Art', category: ILL_EN },
  'ill-deer': { title: 'Low-Poly Deer', category: ILL_EN }, 'ill-land': { title: 'Landscape', category: ILL_EN }, 'ill-fruit': { title: 'Fruit Basket', category: ILL_EN }
});

/* البرامج (شارات بألوان أدوبي المعروفة) */
window.SW = {
  ai: { name: "Adobe Illustrator", d: "M10.53 10.73c-.1-.31-.19-.61-.29-.92-.1-.31-.19-.6-.27-.89-.08-.28-.15-.54-.22-.78h-.02c-.09.43-.2.86-.34 1.29-.15.48-.3.98-.46 1.48-.14.51-.29.98-.44 1.4h2.54c-.06-.211-.14-.46-.23-.721-.09-.269-.18-.559-.27-.859zM19.75.3H4.25C1.9.3 0 2.2 0 4.55v14.9c0 2.35 1.9 4.25 4.25 4.25h15.5c2.35 0 4.25-1.9 4.25-4.25V4.55C24 2.2 22.1.3 19.75.3zM14.7 16.83h-2.091c-.069.01-.139-.04-.159-.11l-.82-2.38H7.91l-.76 2.35c-.02.09-.1.15-.19.141H5.08c-.11 0-.14-.061-.11-.18L8.19 7.38c.03-.1.06-.21.1-.33.04-.21.06-.43.06-.65-.01-.05.03-.1.08-.11h2.59c.08 0 .12.03.13.08l3.65 10.3c.03.109 0 .16-.1.16zm3.4-.15c0 .11-.039.16-.129.16H16.01c-.1 0-.15-.061-.15-.16v-7.7c0-.1.041-.14.131-.14h1.98c.09 0 .129.05.129.14v7.7zm-.209-9.03c-.231.24-.571.37-.911.35-.33.01-.65-.12-.891-.35-.23-.25-.35-.58-.34-.92-.01-.34.12-.66.359-.89.242-.23.562-.35.892-.35.391 0 .689.12.91.35.22.24.34.56.33.89.01.34-.11.67-.349.92z", bg: '#330000', fg: '#FF9A00' },
  id: { name: "Adobe InDesign", d: "M4.25.3C1.9.3 0 2.2 0 4.55v14.9c0 2.35 1.9 4.25 4.25 4.25h15.5c2.35 0 4.25-1.9 4.25-4.25V4.55C24 2.2 22.1.3 19.75.3zm11.31 5.13h2.03c.05-.01.09.03.1.07v9.54c0 .18.01.38.02.6.02.21.03.41.04.58 0 .07-.03.13-.1.16-.52.22-1.07.38-1.63.48-.5.09-1.02.14-1.54.14-.74.01-1.48-.14-2.15-.45-.63-.29-1.15-.77-1.51-1.36-.37-.61-.55-1.37-.55-2.28-.01-.74.18-1.47.55-2.11.38-.65.93-1.19 1.59-1.55.7-.39 1.54-.58 2.53-.58.05 0 .12 0 .21.01s.19.01.31.02V5.54c0-.07.03-.11.1-.11zm-8.93.86h1.95c.06-.01.12.03.13.1.01.01.01.02.01.03v10.26c0 .11-.05.16-.14.16H6.62c-.09 0-.13-.05-.13-.16V6.42c0-.09.05-.13.14-.13zm8.23 4.24c-.39 0-.78.08-1.13.26-.34.17-.63.42-.85.74-.22.32-.33.75-.33 1.27-.01.35.05.7.17 1.03.1.27.25.51.45.71.19.18.42.32.68.4.27.09.55.13.83.13.15 0 .29-.01.42-.02.13.01.25-.01.36-.05v-4.4c-.09-.02-.18-.04-.27-.05-.11-.01-.22-.02-.33-.02z", bg: '#49021F', fg: '#FF3366' },
  ps: { name: "Adobe Photoshop", d: "M9.85 8.42c-.37-.15-.77-.21-1.18-.2-.26 0-.49 0-.68.01-.2-.01-.34 0-.41.01v3.36c.14.01.27.02.39.02h.53c.39 0 .78-.06 1.15-.18.32-.09.6-.28.82-.53.21-.25.31-.59.31-1.03.01-.31-.07-.62-.23-.89-.17-.26-.41-.46-.7-.57zM19.75.3H4.25C1.9.3 0 2.2 0 4.55v14.899c0 2.35 1.9 4.25 4.25 4.25h15.5c2.35 0 4.25-1.9 4.25-4.25V4.55C24 2.2 22.1.3 19.75.3zm-7.391 11.65c-.399.56-.959.98-1.609 1.22-.68.25-1.43.34-2.25.34-.24 0-.4 0-.5-.01s-.24-.01-.43-.01v3.209c.01.07-.04.131-.11.141H5.52c-.08 0-.12-.041-.12-.131V6.42c0-.07.03-.11.1-.11.17 0 .33 0 .56-.01.24-.01.49-.01.76-.02s.56-.01.87-.02c.31-.01.61-.01.91-.01.82 0 1.5.1 2.06.31.5.17.96.45 1.34.82.32.32.57.71.73 1.14.149.42.229.85.229 1.3.001.86-.199 1.57-.6 2.13zm7.091 3.89c-.28.4-.671.709-1.12.891-.49.209-1.09.318-1.811.318-.459 0-.91-.039-1.359-.129-.35-.061-.7-.17-1.02-.32-.07-.039-.121-.109-.111-.189v-1.74c0-.029.011-.07.041-.09.029-.02.06-.01.09.01.39.23.8.391 1.24.49.379.1.779.15 1.18.15.38 0 .65-.051.83-.141.16-.07.27-.24.27-.42 0-.141-.08-.27-.24-.4-.16-.129-.489-.279-.979-.471-.51-.18-.979-.42-1.42-.719-.31-.221-.569-.51-.761-.85-.159-.32-.239-.67-.229-1.021 0-.43.12-.84.341-1.21.25-.4.619-.72 1.049-.92.469-.239 1.059-.349 1.769-.349.41 0 .83.03 1.24.09.3.04.59.12.86.23.039.01.08.05.1.09.01.04.02.08.02.12v1.63c0 .04-.02.08-.05.1-.09.02-.14.02-.18 0-.3-.16-.62-.27-.96-.34-.37-.08-.74-.13-1.12-.13-.2-.01-.41.02-.601.07-.129.03-.24.1-.31.2-.05.08-.08.18-.08.27s.04.18.101.26c.09.11.209.2.34.27.229.12.47.23.709.33.541.18 1.061.43 1.541.73.33.209.6.49.789.83.16.318.24.67.23 1.029.011.471-.129.94-.389 1.331z", bg: '#001E36', fg: '#31A8FF' }
};

const SOC_TYPE = { ar: 'محتوى لعلامتي B Studio', en: 'Content for my own brand, B Studio' };
const soc = (ar, en) => ({ ar: { overview: `منشور ضمن سلسلة B Studio على السوشال ميديا، موضوعه: «${ar}».`, type: SOC_TYPE.ar },
                           en: { overview: `A post from the B Studio social media series, on the topic: “${en}”.`, type: SOC_TYPE.en } });
const ill = (ar, en, skillsAr, skillsEn) => ({ sw: ['ai'], ar: { overview: ar, skills: skillsAr || ['رسم متجهي'] }, en: { overview: en, skills: skillsEn || ['Vector illustration'] } });

window.WORKS = {
  checkmate: { ar: { overview: 'بوستر بعنوان «كش ملك»: قطع شطرنج على قمة جبل أمام قرص ذهبي كبير، مع عبارة «The king has nowhere to go».', type: 'مشروع شخصي' },
               en: { overview: 'A poster titled “Checkmate”: chess pieces on a mountain peak in front of a large golden disc, with the line “The king has nowhere to go”.', type: 'Personal project' } },
  info27: { ar: { overview: 'إنفوجرافيك عن حضور السوشال ميديا في حياتنا، يعرض أربع إحصاءات حول شخصية تتصفح هاتفها.' },
            en: { overview: 'An infographic on the presence of social media in our lives, showing four statistics around a figure browsing a phone.' } },
  info28: { ar: { overview: 'إنفوجرافيك عن سلبيات السوشال ميديا وأثرها على الحياة اليومية، بتكوين رمزي لرأس وساعة رملية، ومعروض في موك أب.' },
            en: { overview: 'An infographic on the downsides of social media in daily life, built around a symbolic head and hourglass, shown in a mockup.' } },
  jeep: { ar: { overview: 'إعلان لسيارة جيب رانجلر بخلفية حمراء داكنة وعنوان عريض، مع عبارة «Built for real adventure».' },
          en: { overview: 'An ad for the Jeep Wrangler on a dark red background with a bold title and the line “Built for real adventure”.' } },
  lostintime: { ar: { overview: 'بوستر فيلم بعنوان Lost in Time: رجل يمشي على طريق حجري بين أعمدة أثرية أمام ساعة ضخمة، مع عبارة «Coming Soon».' },
                en: { overview: 'A film poster titled Lost in Time: a man walks a stone road between ancient columns in front of a giant clock, with “Coming Soon”.' } },
  ghareeb: { ar: { overview: 'بوستر فيلم «غريب الدار»: شخصية عند باب قديم في إضاءة خافتة، مع تايبوجرافي عربي ذهبي.' },
             en: { overview: 'A film poster, “A Stranger at Home”: a figure at an old door in dim light, with golden Arabic typography.' } },
  tamrah: { ar: { overview: 'إعلان لمشروب غازي بنكهة التمر «تمرة» بعنوان «تمر… بس فوّار»، مع تناثر السائل وحبات التمر حول العلبة.', type: 'مشروع افتراضي' },
            en: { overview: 'An ad for “Tamrah”, a date-flavoured soda, titled “Dates… but fizzy”, with liquid splashes and dates around the can.', type: 'Concept project' } },
  villa: { ar: { overview: 'إعلان عقاري لفيلا بعنوان «بالموقع المثالي»، مع أيقونات للمزايا وزر للتواصل.' },
           en: { overview: 'A real-estate ad for a villa titled “In the perfect location”, with feature icons and a contact button.' } },
  furniture: { ar: { overview: 'إعلان تخفيضات نهاية الموسم بخصم 50% على الأثاث المنزلي، بألوان الأخضر والأبيض.' },
               en: { overview: 'An end-of-season sale ad with 50% off home furniture, in green and white.' } },
  tea: { ar: { overview: 'تصميم تايبوجرافي عربي لعبارة «في رحاب الشاي تأتي المسرّة»، تتوسطه كأس شاي.' },
         en: { overview: 'An Arabic typographic design of the phrase “In the company of tea, joy arrives”, with a tea glass at its centre.' } },
  jalees: { ar: { overview: 'تصميم تايبوجرافي عربي لعبارة «جليس توده ويودّك» بحروف ممدودة على خلفية بيج.' },
            en: { overview: 'An Arabic typographic design of the phrase “Jalees Toudah wa Yoduk”, with stretched letters on a beige background.' } },
  kufic: { sw: ['ai'], ar: { overview: 'تصميم بالخط الكوفي المربع، مستوحى من الهندسة الإسلامية والتوازن البصري، يعتمد على بناء هندسي وشبكة مربعات موحّدة، ومعروض في موك أب.' },
           en: { overview: 'A square Kufic calligraphy design inspired by Islamic geometry and visual balance, built on a precise geometric construction and a unified square grid, shown in a mockup.', skills: ['Square Kufic calligraphy', 'Geometric construction on a square grid'] } },
  sitar: { sw: ['id'], ar: { overview: 'غلاف العدد الأول من مجلة «السِّتار»، مجلة عربية عن تاريخ المسرح والفنون الأدائية، وموضوع العدد الأقنعة والأزياء المسرحية.' },
           en: { overview: 'The cover of the first issue of “Al-Sitar”, an Arabic magazine on theatre history and the performing arts, themed on masks and theatrical costume.' } },
  woman: { ar: { overview: 'غلاف مجلة بعنوان WOMAN: عنوان كبير بحروف لاتينية يتداخل مع بورتريه، ونصوص صغيرة أسفل الغلاف.', role: 'التصميم الجرافيكي للغلاف: العنوان وتوزيع العناصر والنصوص.' },
           en: { overview: 'A magazine cover titled WOMAN: a large Latin title overlapping a portrait, with small text blocks at the bottom.', role: 'The graphic design of the cover: the title, layout and text.' } },
  riyadh: { sw: ['id'], ar: { overview: 'الصفحة الأولى من جريدة «الرياض» بتصميم تحريري: صورة رئيسية كبيرة وأعمدة نصية.' },
            en: { overview: 'The front page of the “Al-Riyadh” newspaper in an editorial layout: a large lead image and text columns.' } },
  'ill-char': ill('شخصية فتاة بأسلوب الفلات: قميص أخضر زيتي وبنطال بيج وحقيبة قماشية وكوب قهوة.', 'A flat-style girl character in an olive-green shirt and beige trousers, with a tote bag and a coffee cup.'),
  'ill-line': ill('رسم خطي لمزهرية بزهرتين وبرعم داخل إطار مقوّس، مع شمس وطيور.', 'A line drawing of a vase with two flowers and a bud inside an arched frame, with a sun and birds.', ['رسم خطي (لاين آرت)'], ['Line art']),
  'ill-deer': ill('رأس غزال بأسلوب لو بولي، مبني من مثلثات بتدرجات البني.', 'A low-poly deer head built from triangles in shades of brown.', ['رسم متجهي', 'أسلوب لو بولي'], ['Vector illustration', 'Low-poly style']),
  'ill-land': ill('منظر طبيعي بأسلوب الفلات: جبال ثلجية وبحيرة وغابة صنوبر تحت شمس صفراء.', 'A flat-style landscape: snowy mountains, a lake and a pine forest under a yellow sun.'),
  'ill-fruit': ill('سلة فواكه بأسلوب الفلات: عنب وتفاح وبرتقال وموز وكمثرى وفراولة.', 'A flat-style fruit basket: grapes, apples, an orange, bananas, a pear and a strawberry.'),
  soc01: soc('كيف توصل لجمهورك', 'How to reach your audience'), soc02: soc('ليش محد يوقف عند منشورك', 'Why no one stops at your post'),
  soc03: soc('مو كل ترند يناسب مشروعك', 'Not every trend fits your business'), soc04: soc('كل لايك يعني إنك نجحت؟', 'Does every like mean success?'),
  soc05: soc('الشعار مو الهوية كلها', 'A logo is not the whole identity'), soc06: soc('وش تنشر اليوم', 'What to post today'),
  soc07: soc('قبل تطلق إعلانك', 'Before you launch your ad'), soc08: soc('تصميمك واضح من أول نظرة', 'Clear at first glance'),
  soc09: soc('وش يصير بعد ما تبدأ معنا', 'What happens after you start with us'),
  socfam: { ar: { overview: 'منشور ضمن سلسلة B Studio يدعو أصحاب أفكار الألعاب العائلية إلى إرسالها لتُصمَّم لهم.', type: SOC_TYPE.ar },
            en: { overview: 'A post from the B Studio series inviting people with family-game ideas to send them in to be designed.', type: SOC_TYPE.en } },
  carousel: { ar: { overview: 'كاروسيل من سبع شرائح بعنوان «خمسة أسئلة قبل أن تصمم»، ضمن سلسلة B Studio.', type: SOC_TYPE.ar },
              en: { overview: 'A seven-slide carousel titled “Five questions before you design”, part of the B Studio series.', type: SOC_TYPE.en } }
};

/* البرامج والمهارات المعتمدة (قائمة المستخدمة، 18 ديسمبر) — الأسماء الإنجليزية مفتاح، والعربية ترجمتها */
const SKILLS = {"checkmate": ["ps", ["Art Direction", "Visual Composition", "Typography", "Cinematic Poster Design"], ["التوجيه الفني", "التكوين البصري", "التايبوجرافي", "تصميم البوستر السينمائي"]], "jeep": ["ps", ["Advertising Design", "Product Presentation", "Visual Composition"], ["التصميم الإعلاني", "عرض المنتج", "التكوين البصري"]], "lostintime": ["ps", ["Cinematic Poster Design", "Typography", "Visual Storytelling"], ["تصميم البوستر السينمائي", "التايبوجرافي", "السرد البصري"]], "tamrah": ["ps", ["Product Advertising", "Visual Composition", "Color Contrast"], ["إعلانات المنتجات", "التكوين البصري", "التباين اللوني"]], "villa": ["ps", ["Real Estate Advertising", "Information Hierarchy", "Layout Design"], ["الإعلان العقاري", "تسلسل المعلومات", "تصميم التخطيط"]], "furniture": ["ps", ["Promotional Design", "Visual Hierarchy", "Color Composition"], ["التصميم الترويجي", "التسلسل البصري", "التكوين اللوني"]], "woman": ["ps", ["Magazine Cover Design", "Editorial Typography", "Visual Composition"], ["تصميم أغلفة المجلات", "التايبوجرافي التحريري", "التكوين البصري"]], "info27": ["ai", ["Data Visualization", "Information Design", "Iconography"], ["تمثيل البيانات بصريًا", "تصميم المعلومات", "تصميم الأيقونات"]], "info28": ["ai", ["Infographic Design", "Visual Hierarchy", "Information Design"], ["تصميم الإنفوجرافيك", "التسلسل البصري", "تصميم المعلومات"]], "ghareeb": ["ai", ["Poster Design", "Arabic Typography", "Visual Storytelling"], ["تصميم البوستر", "التايبوجرافي العربي", "السرد البصري"]], "tea": ["ai", ["Creative Typography", "Visual Integration", "Composition"], ["التايبوجرافي الإبداعي", "التكامل البصري", "التكوين"]], "jalees": ["ai", ["Arabic Typography", "Visual Rhythm", "Conceptual Design"], ["التايبوجرافي العربي", "الإيقاع البصري", "التصميم المفاهيمي"]], "carousel": ["ai", ["Carousel Design", "Visual Storytelling", "Content Hierarchy"], ["تصميم الكاروسيل", "السرد البصري", "تسلسل المحتوى"]], "socfam": ["ai", ["Social Media Design", "Brand Consistency", "Marketing Design"], ["تصميم السوشال ميديا", "اتساق الهوية البصرية", "التصميم التسويقي"]], "ill-char": ["ai", ["Vector Illustration", "Character Illustration"], ["الرسم المتجهي", "رسم الشخصيات"]], "ill-line": ["ai", ["Vector Illustration", "Line Art"], ["الرسم المتجهي", "الرسم الخطي"]], "ill-deer": ["ai", ["Vector Illustration", "Low Poly"], ["الرسم المتجهي", "أسلوب اللو بولي"]], "ill-land": ["ai", ["Vector Illustration"], ["الرسم المتجهي"]], "ill-fruit": ["ai", ["Vector Illustration"], ["الرسم المتجهي"]], "kufic": ["ai", ["Geometric Kufic Typography"], ["الخط الكوفي الهندسي"]], "sitar": ["id", ["Editorial Design", "Cover Design", "Typography", "Visual Hierarchy"], ["التصميم التحريري", "تصميم الأغلفة", "التايبوجرافي", "التسلسل البصري"]], "riyadh": ["id", ["Editorial Layout", "Grid Systems", "Column Design", "Typography"], ["التخطيط التحريري", "أنظمة الشبكات", "تصميم الأعمدة", "التايبوجرافي"]], "soc01": ["ai", ["Social Media Design", "Brand Consistency", "Marketing Design"], ["تصميم السوشال ميديا", "اتساق الهوية البصرية", "التصميم التسويقي"]], "soc02": ["ai", ["Social Media Design", "Brand Consistency", "Marketing Design"], ["تصميم السوشال ميديا", "اتساق الهوية البصرية", "التصميم التسويقي"]], "soc03": ["ai", ["Social Media Design", "Brand Consistency", "Marketing Design"], ["تصميم السوشال ميديا", "اتساق الهوية البصرية", "التصميم التسويقي"]], "soc04": ["ai", ["Social Media Design", "Brand Consistency", "Marketing Design"], ["تصميم السوشال ميديا", "اتساق الهوية البصرية", "التصميم التسويقي"]], "soc05": ["ai", ["Social Media Design", "Brand Consistency", "Marketing Design"], ["تصميم السوشال ميديا", "اتساق الهوية البصرية", "التصميم التسويقي"]], "soc06": ["ai", ["Social Media Design", "Brand Consistency", "Marketing Design"], ["تصميم السوشال ميديا", "اتساق الهوية البصرية", "التصميم التسويقي"]], "soc07": ["ai", ["Social Media Design", "Brand Consistency", "Marketing Design"], ["تصميم السوشال ميديا", "اتساق الهوية البصرية", "التصميم التسويقي"]], "soc08": ["ai", ["Social Media Design", "Brand Consistency", "Marketing Design"], ["تصميم السوشال ميديا", "اتساق الهوية البصرية", "التصميم التسويقي"]], "soc09": ["ai", ["Social Media Design", "Brand Consistency", "Marketing Design"], ["تصميم السوشال ميديا", "اتساق الهوية البصرية", "التصميم التسويقي"]]};
for (const id in SKILLS) {
  const [sw, en, ar] = SKILLS[id], W = window.WORKS[id] = window.WORKS[id] || { ar: {}, en: {} };
  W.sw = [sw]; W.ar = W.ar || {}; W.en = W.en || {}; W.ar.skills = ar; W.en.skills = en;
}
})();
