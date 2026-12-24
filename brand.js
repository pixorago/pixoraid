/* بيانات الهوية — هذا الملف الوحيد الذي يُعدَّل لكل عميل.
   Brand data — the only file edited per client.
   أي قسم تحذف مفتاحه (logo / colors / fonts / guides / downloads) يختفي من الصفحة تلقائياً. */
window.BRAND = {
  meta: {
    name: { ar: "Pixora", en: "Pixora" },
    title: { ar: "دليل الهوية", en: "Brand guide" },
    version: "1.1",
    defaultLang: "ar"
  },

  // علامات النص: *نص* = أصفر، و | = سطر جديد.   Marks: *text* = accent colour, | = new line.
  tagline: { ar: "علامتك. حضورك الرقمي.|*شريك واحد.*", en: "Your brand. Your digital presence.|*One partner.*" },
  footer: { start: "بيكسورا · وكالة رقمية", end: "DIGITAL AGENCY" },

  // عنوان كل قسم بنظام المنشور: سطر أبيض ثم سطر أصفر.   Section headlines: white line, then yellow line.
  heads: {
    story: { ar: "كل علامة|*تبدأ بنقطة.*", en: "Every brand|*starts with a dot.*" },
    logo: { ar: "كلمة واحدة،|*والـ X جزء منها.*", en: "One word,|*and the X is part of it.*" },
    color: { ar: "أربعة ألوان،|*والأصفر للأهم.*", en: "Four colors,|*yellow for what matters.*" },
    type: { ar: "لغتان،|*كلتاهما أولاً.*", en: "Two languages,|*both come first.*" },
    icons: { ar: "خط واحد،|*ومعنى واضح.*", en: "One line,|*one clear meaning.*" },
    layout: { ar: "سطر أبيض،|*وجوابه أصفر.*", en: "A white line,|*a yellow answer.*" },
    voice: { ar: "لا نَعِد|*بما لا نُثبته.*", en: "We don't promise|*what we can't prove.*" },
    applications: { ar: "هوية واحدة،|*في كل صفحة.*", en: "One identity,|*on every page.*" },
    social: { ar: "حضور مستمر|*ومتّصل بجمهورك.*", en: "Stay active,|*consistent and connected.*" },
    files: { ar: "كل ما تحتاجه،|*جاهز للاستخدام.*", en: "Everything you need,|*ready to use.*" }
  },

  story: {
    title: { ar: "القصة", en: "Story" },
    // المحطات الأربع تلتقي عند الـ X (كما في صفحة «من نحن» بالملف التعريفي)
    stations: [
      { pos: "tl", icon: "id", label: { ar: "هوية", en: "Identity" } },
      { pos: "tr", icon: "web", label: { ar: "موقع", en: "Website" } },
      { pos: "bl", icon: "image", label: { ar: "محتوى", en: "Content" } },
      { pos: "br", icon: "target", label: { ar: "إعلانات", en: "Ads" } }
    ],
    paras: [
      { ar: "النقطة أصغر ما يمكن أن يُرى. فكرة صغيرة، أو اسم، أو حلم مشروع. ثم يأتي السؤال: كيف تصير هذه النقطة علامة يعرفها الناس؟",
        en: "A dot is the smallest thing that can be seen. A small idea, a name, the dream of a business. Then comes the question: how does that dot become a brand people know?" },
      { ar: "في الغالب يمرّ الطريق بأربع محطات: هوية تُصمَّم، وموقع يُبنى، ومحتوى يُكتب، وإعلان يُدار. وفي كل محطة فريق مختلف، ولغة مختلفة، وصورة تتغيّر مع كل يد.",
        en: "The road usually passes four stations: an identity to design, a website to build, content to write, ads to run. Each station has a different team, a different language, and a picture that shifts with every hand." },
      { ar: "فكرة بيكسورا بسيطة: أن تجتمع المحطات الأربع في نقطة واحدة. هذه النقطة هي الـ X، حيث تتقاطع الهوية والموقع والمحتوى والإعلانات. فريق واحد، وخيط واحد، ومعيار واحد، من أول فكرة إلى أول عميل.",
        en: "Pixora's idea is simple: bring the four stations into one point. That point is the X, where identity, website, content and ads cross. One team, one thread, one standard, from the first idea to the first customer." },
      { ar: "نكتب بالعربية والإنجليزية، كلٌّ على أصولها. ونعمل عن بُعد دون تعقيد. ونعلن أسعارنا قبل أن تسأل. ونكبر مع علامتك بدل أن نسلّمها ونغادر.",
        en: "We write in Arabic and English, each in its own right. We work remotely without the friction. We publish our prices before you ask. We grow with your brand instead of handing it over and leaving." }
    ],
    sign: { ar: "علامتك. حضورك الرقمي. *شريك واحد.*", en: "Your brand. Your digital presence. *One partner.*" }
  },

  // ألوان الواجهة نفسها (تتغير مع هوية كل عميل)
  theme: { bg: "#141414", deep: "#141414", surface: "#202020", text: "#FFFFFF", accent: "#F4D13F", onAccent: "#141414" },

  fonts: {
    google: "Poppins:wght@500;600;700&family=Cairo:wght@500;700;800",
    list: [
      { family: "Poppins", weights: [500, 600, 700],
        files: [{ w: 500, file: "assets/fonts/Poppins-Medium.woff2" }, { w: 600, file: "assets/fonts/Poppins-SemiBold.woff2" }, { w: 700, file: "assets/fonts/Poppins-Bold.woff2" }],
        role: { ar: "اللاتينية: كل نص لاتيني يُكتب بـ Poppins", en: "Latin: all Latin text is set in Poppins" },
        sample: "Your brand. Your digital presence." },
      { family: "Cairo", weights: [500, 700, 800],
        files: [{ w: 500, file: "assets/fonts/Cairo-Medium.woff2" }, { w: 700, file: "assets/fonts/Cairo-Bold.woff2" }, { w: 800, file: "assets/fonts/Cairo-ExtraBold.woff2" }],
        role: { ar: "العربية: العناوين والنصوص", en: "Arabic: headlines and text" },
        sample: "علامتك. حضورك الرقمي." }
    ],
    // مقاسات مأخوذة من منشورات Pixora الفعلية (1080×1350)
    scaleNote: { ar: "مقاسات مأخوذة من منشورات Pixora الفعلية على لوحة 1080×1350. العنوان 84 في الأصل، وبين 72 و76 للأسطر الطويلة والقوائم، و104 لمنشور الخاتمة. لمقاس آخر، كبّرها أو صغّرها بالنسبة نفسها.", en: "Sizes measured from Pixora's published posts on a 1080×1350 canvas. Headlines are 84 as standard, 72 to 76 for long lines and lists, and 104 for the closing post. For another format, scale them all by the same ratio." },
    scale: [
      { family: "Cairo", w: 800, px: 84, lh: 119, color: "#FFFFFF", role: { ar: "العنوان", en: "Headline" }, sample: "ابنِ علامة" },
      { family: "Cairo", w: 700, px: 30, color: "#F4D13F", role: { ar: "تسمية القسم", en: "Section label" }, sample: "الهوية والتصميم" },
      { family: "Poppins", w: 600, px: 28, color: "#9A9A9A", role: { ar: "السطر الإنجليزي", en: "English line" }, sample: "Build a brand people recognize." },
      { family: "Cairo", w: 500, px: 31, lh: 50, color: "#D6D6D6", role: { ar: "النص", en: "Body" }, sample: "هويات بصرية وأنظمة تصميم" }
    ]
  },

  logo: {
    // الشعار من assets/logo.svg، وإن غاب الملف تُرسم الكلمة نصاً (الـ X جزء منها).
    wordmark: { parts: [{ t: "PI" }, { t: "X", accent: true }, { t: "ORA" }], sub: "DIGITAL AGENCY" },
    hero: "assets/logo.svg",
    mark: "assets/x-mark.svg",
    // هندسة الشعار الأصلي (إحداثيات ملف logo.svg): حدود الشعار، ووحدة القياس = ارتفاع حرف X
    geometry: { src: "assets/logo.svg", img: [15, 79, 770, 243], box: [35.2, 99.4, 729.6, 201.2], unit: 133.6, accent: [207.25, 101.35, 133.64, 133.64] },
    min: [
      { w: "150px", label: { ar: "الشاشات: 150 بكسل عرضاً", en: "Screen: 150 px wide" } },
      { w: "32mm", label: { ar: "الطباعة: 32 ملم عرضاً", en: "Print: 32 mm wide" } }
    ],
    sizeRules: [
      { ar: "المساحة الآمنة حول الشعار من كل جهة تساوي ارتفاع حرف X فيه، ولا يدخل فيها أي نص أو صورة أو حافة", en: "The clear space around the logo equals the height of its X on every side; no text, image or edge enters it" },
      { ar: "لا يُصغَّر الشعار الكامل دون 150 بكسل على الشاشة أو 32 ملم في الطباعة، حتى يبقى سطر DIGITAL AGENCY مقروءاً", en: "The full logo is never reduced below 150 px on screen or 32 mm in print, so the DIGITAL AGENCY line stays legible" },
      { ar: "يُكبَّر ويُصغَّر بنسبة ثابتة دائماً، دون تغيير العرض أو الارتفاع منفصلين", en: "Always scale it proportionally, never changing width or height on their own" }
    ],
    misuse: [
      { style: "transform:scale(1.35,.7)", label: { ar: "لا تمدّد الشعار ولا تضغطه", en: "Don't stretch or squash it" } },
      { style: "transform:rotate(-14deg)", label: { ar: "لا تُدِره", en: "Don't rotate it" } },
      { src: "assets/misuse/recolor.svg", label: { ar: "لا تغيّر ألوانه", en: "Don't recolor it" } },
      { style: "filter:drop-shadow(6px 8px 6px rgba(255,255,255,.55))", label: { ar: "لا تضف ظلالاً أو تأثيرات", en: "Don't add shadows or effects" } },
      { src: "assets/misuse/separate-x.svg", label: { ar: "لا تفصل الـ X عن الكلمة", en: "Don't separate the X from the word" } },
      { bg: "#D9D9D9", label: { ar: "لا تضعه على خلفية تُخفي حروفه", en: "Don't place it on a background that hides its letters" } }
    ],
    files: [
      { label: { ar: "الشعار الكامل على الأسود", en: "Full logo on black" }, src: "assets/logo.svg", bg: "#141414",
        get: { SVG: "assets/logo.svg", PNG: "assets/exports/logo.png", PDF: "assets/exports/logo.pdf" } },
      { label: { ar: "الشعار الكامل على الأبيض", en: "Full logo on white" }, src: "assets/logo-dark.svg", bg: "#FFFFFF",
        get: { SVG: "assets/logo-dark.svg", PNG: "assets/exports/logo-dark.png", PDF: "assets/exports/logo-dark.pdf" } },
      { label: { ar: "الكلمة وحدها: أعلى المنشورات وصفحات الملف", en: "Wordmark alone: the top of posts and profile pages" }, src: "assets/wordmark.svg", bg: "#202020",
        get: { SVG: "assets/wordmark.svg", PNG: "assets/exports/wordmark.png", PDF: "assets/exports/wordmark.pdf" } },
      { label: { ar: "الكلمة وحدها على الأبيض", en: "Wordmark alone on white" }, src: "assets/wordmark-dark.svg", bg: "#FFFFFF",
        get: { SVG: "assets/wordmark-dark.svg", PNG: "assets/exports/wordmark-dark.png", PDF: "assets/exports/wordmark-dark.pdf" } }
    ],
    do: [
      { ar: "PIXORA بخط Poppins Bold، والـ X جزء من الكلمة بالأصفر", en: "PIXORA in Poppins Bold, with the X in yellow as part of the word" },
      { ar: "تحتها DIGITAL AGENCY بتباعد حروف واسع: بلون الاسم في ملف الشعار، وبالرمادي في المنشورات والأغلفة", en: "DIGITAL AGENCY beneath it, widely tracked: in the name's color in the logo file, in gray on posts and covers" },
      { ar: "الأصفر للكلمة المفتاحية والـ X والتفاصيل فقط", en: "Yellow is for the keyword, the X and details only" }
    ],
    dont: [
      { ar: "لا حرف X منفرد إلا في مواضعه الثلاثة: صورة الحساب، وغلاف الملف التعريفي، ومركز المحطات الأربع. لا أيقونة ولا ختم ولا شعار مصغّر", en: "No standalone X outside its three places: the account picture, the profile cover, and the center of the four stations. Never an icon, stamp or mini logo" },
      { ar: "لا شعارات أو شخصيات أو ملصقات أو رموز تعبيرية جديدة", en: "No new logos, characters, stickers or emoji" },
      { ar: "لا ألوان خارج اللوحة ورماديات النص: لا أحمر ولا أخضر ولا ذهبي ولا تدرجات ملونة", en: "No colors outside the palette and its text grays: no red, green, gold or colored gradients" }
    ]
  },

  // النسب مقاسة بالبكسل من صفحات الملف التعريفي الخالية من أعمال العملاء
  usageNote: { ar: "النسبة الفعلية في صفحات الملف التعريفي، دون صفحتي الفريق ودراسة الحالة. الأصفر 3% فقط، ولهذا يُرى أولاً.", en: "The real share across the company profile, leaving out the team and case study pages. Yellow is only 3%, which is why it is seen first." },
  tintsNote: { ar: "درجات من الأبيض للنص على الأسود فقط، لا للخلفيات ولا للعناوين.", en: "Tints of white for text on black only, never for backgrounds or headlines." },
  // رماديات النص كما في المنشورات
  tints: [
    { hex: "#D6D6D6", role: { ar: "النص", en: "Body" } },
    { hex: "#9A9A9A", role: { ar: "السطر الإنجليزي والتذييل", en: "English line and footer" } },
    { hex: "#7F7F7F", role: { ar: "العدّاد", en: "Counter" } }
  ],
  pairs: [["#FFFFFF", "#141414"], ["#F4D13F", "#141414"], ["#F4D13F", "#202020"], ["#141414", "#F4D13F"], ["#141414", "#FFFFFF"], ["#F4D13F", "#FFFFFF"]],

  colorsNote: {
    ar: "قيم CMYK محوّلة حسابياً من RGB، وPantone أقرب مرجع تقريبي لا مطابقة رسمية. اعتمد اللون بعد تجربة طباعة وبمقارنته بدليل Pantone المطبوع.",
    en: "CMYK values are converted arithmetically from RGB, and Pantone is the nearest reference, not an official match. Approve the color after a print proof, checked against a printed Pantone guide."
  },

  colors: [
    { name: { ar: "أصفر بيكسورا", en: "Pixora Yellow" }, hex: "#F4D13F", cmyk: "0 14 74 4", pantone: "7404 C", usage: 3,
      role: { ar: "الكلمة المفتاحية والـ X والتفاصيل فقط", en: "Keyword, the X and details only" } },
    { name: { ar: "أسود", en: "Black" }, hex: "#141414", cmyk: "0 0 0 92", pantone: "Neutral Black C", usage: 66,
      role: { ar: "خلفية التصاميم الأساسية", en: "The main design background" } },
    { name: { ar: "رمادي داكن", en: "Dark gray" }, hex: "#202020", cmyk: "0 0 0 87", pantone: "426 C", usage: 29,
      role: { ar: "الأسطح والبطاقات والخلفيات الثانوية", en: "Surfaces, cards and secondary backgrounds" } },
    { name: { ar: "أبيض", en: "White" }, hex: "#FFFFFF", cmyk: "0 0 0 0", pantone: { ar: "بلا حبر", en: "No ink" }, usage: 2,
      role: { ar: "العناوين والنصوص على الخلفيات الداكنة", en: "Headlines and text on dark backgrounds" } }
  ],

  // أقسام نصية عامة: لكل عميل أقسامه. kind: ok | no | (فارغ = نقاط عادية)
  guides: [
    { id: "icons", title: { ar: "الأيقونات", en: "Icons" },
      icons: { dir: "assets/icons/", tones: [{ ar: "أصفر على أسود", en: "Yellow on black" }, { ar: "أسود على أصفر", en: "Black on yellow" }, { ar: "أبيض على رمادي", en: "White on gray" }], names: ["cal", "check", "comment", "eye", "heart", "id", "image", "plane", "play", "plus", "post", "share", "shield", "star", "tag", "target", "user", "warn", "web"] },
      items: [
        { ar: "شبكة 48×48، والخط الأساسي بسماكة 4.5، والتفاصيل الداخلية بين 3.5 و4", en: "48×48 grid, a 4.5 main stroke, and inner details between 3.5 and 4" },
        { ar: "العلامات المفردة أثقل لتوازن الباقي: علامة الصح 7، والزائد 6", en: "Single-stroke marks are heavier to balance the set: check 7, plus 6" },
        { ar: "أيقونات ممتلئة: قلب، تشغيل، نجمة، طائرة، شخص", en: "Filled icons: heart, play, star, plane, user" },
        { ar: "بلا ظلال داخل الأيقونة ولا تدرجات", en: "No inner shadows and no gradients" },
        { ar: "أصفر على الخلفيات الداكنة، وأسود على الأصفر، وأبيض على الرمادي الداكن", en: "Yellow on dark backgrounds, black on yellow, white on dark gray" },
        { ar: "تُوضع داخل مربع مستدير (نصف قطر 28 إلى 36 بكسل) أو دائرة، وحجمها حوالي 55% من الحاوية", en: "Placed in a rounded square (28 to 36px radius) or a circle, at about 55% of the container" },
        { ar: "ثلاث نسخ لكل أيقونة: name.svg أصفر، وname_white.svg، وname_black.svg", en: "Three versions per icon: name.svg yellow, name_white.svg and name_black.svg" }
      ] },
    { id: "layout", title: { ar: "التخطيط", en: "Layout" }, post: true,
      items: [
        { ar: "الخلفية #141414 مع توهج أصفر هادئ من الأسفل", en: "A #141414 background with a calm yellow glow from the bottom" },
        { ar: "نماذج أجهزة واقعية بظل ناعم", en: "Realistic device mockups with a soft shadow" },
        { ar: "بطاقات بزوايا 36 إلى 52، وشرائح بنصف قطر كامل", en: "Cards with a 36 to 52 radius, chips fully rounded" }
      ] },
    { id: "voice", title: { ar: "النبرة", en: "Voice" },
      items: [
        { ar: "الجمهور: السعودية أولاً ثم الخليج، بعربية سهلة محكية راقية بلا عامية ثقيلة", en: "Audience: Saudi Arabia first, then the Gulf, in easy, refined spoken Arabic without heavy dialect" },
        { ar: "العربية والإنجليزية تُكتب وتُصمم كل منهما على أصولها، ولا تُضاف إحداهما ترجمةً في النهاية", en: "Arabic and English are each written and designed in their own right; neither is a translation added at the end" },
        { ar: "الخاتمة الثابتة: «علامتك. حضورك الرقمي. شريك واحد.» بدون زر وبدون رابط في البايو", en: "The fixed sign-off: “Your brand. Your digital presence. One partner.” with no button and no bio link" }
      ],
      // أمثلة منشورة فعلاً: كل سطر كُتب بلغته ولم يُترجم حرفياً
      pairsTitle: { ar: "الفكرة نفسها، مكتوبة مرتين", en: "The same idea, written twice" },
      pairs: [
        { ar: "ابنِ علامة|*يتعرّف عليها الناس.*", en: "Build a brand people recognize." },
        { ar: "ابنِ تجربة رقمية|*تؤدي عملها.*", en: "Build a digital experience that works." },
        { ar: "اصل إلى الجمهور الصحيح.|*في اللحظة الصحيحة.*", en: "Reach the right people. At the right moment." },
        { ar: "عندك مشروع؟|*نبدأ من محادثة.*", en: "Have a project? It starts with a conversation." }
      ] }
  ],

  // تشريح المنشور ومُنشئه: الإحداثيات بالبكسل على لوحة 1080×1350، مقاسة من منشورات Pixora
  post: {
    w: 1080, h: 1350, margin: 97, headline: [84, 72], wordmarkWidth: 154, colors: { body: "#D6D6D6", secondary: "#9A9A9A", counter: "#7F7F7F", footer: "#707070" }, wordmark: "assets/wordmark.svg", name: "pixora-post",
    device: { src: "assets/social/post-02.webp", crop: [0, 740, 1080, 485] },
    text: { n: "02 / 09", label: "الهوية والتصميم", a: "ابنِ علامة", b: "يتعرّف عليها الناس.", en: "Build a brand people recognize.", body: "هويات بصرية وأنظمة تصميم تمنح عملك حضورًا متسقًا واحترافيًا في كل قناة." },
    parts: [
      { box: [97, 90, 100, 34], label: { ar: "العدّاد", en: "Counter" }, spec: { ar: "أعلى اليسار، Poppins رمادي", en: "Top left, Poppins in gray" } },
      { box: [829, 90, 153, 44], label: { ar: "كلمة PIXORA", en: "PIXORA wordmark" }, spec: { ar: "أعلى اليمين، بعرض 154", en: "Top right, 154 wide" } },
      { box: [686, 258, 296, 50], label: { ar: "تسمية القسم", en: "Section label" }, spec: { ar: "Cairo Bold أصفر، ثم شرطة 56×3", en: "Yellow Cairo Bold, then a 56×3 dash" } },
      { box: [246, 322, 736, 236], label: { ar: "العنوان من سطرين", en: "Two-line headline" }, spec: { ar: "Cairo ExtraBold 84/119، أبيض ثم أصفر للأهم", en: "Cairo ExtraBold 84/119, white, then yellow for the key part" } },
      { box: [537, 572, 445, 44], label: { ar: "السطر الإنجليزي", en: "English line" }, spec: { ar: "Poppins SemiBold 28، رمادي", en: "Poppins SemiBold 28, gray" } },
      { box: [299, 626, 683, 106], label: { ar: "النص", en: "Body" }, spec: { ar: "Cairo Medium 31/50، سطران على الأكثر", en: "Cairo Medium 31/50, two lines at most" } },
      { box: [97, 770, 885, 415], label: { ar: "نموذج الجهاز", en: "Device mockup" }, spec: { ar: "بين 780 و1175، بظل ناعم وتوهج", en: "Between 780 and 1175, soft shadow and glow" } },
      { box: [97, 1232, 885, 44], label: { ar: "التذييل", en: "Footer" }, spec: { ar: "DIGITAL AGENCY يساراً، وبيكسورا · وكالة رقمية يميناً", en: "DIGITAL AGENCY left, بيكسورا · وكالة رقمية right" } }
    ]
  },

  // معارض الصور: كل معرض يظهر قسماً مستقلاً. الصور في assets/ ويُنقر عليها للتكبير.
  galleries: [
    { id: "applications", title: { ar: "التطبيقات", en: "Applications" },
      intro: { ar: "الهوية مطبّقة على ملف Pixora التعريفي، صفحة بصفحة.", en: "The identity applied across the Pixora company profile, page by page." },
      groups: [
        { title: { ar: "الملف التعريفي", en: "Company profile" }, min: "13rem", size: [911, 1287], trim: true, items: [
          { src: "assets/applications/profile-01.webp", label: { ar: "الغلاف", en: "Cover" } },
          { src: "assets/applications/profile-02.webp", label: { ar: "من نحن", en: "About us" } },
          { src: "assets/applications/profile-03.webp", label: { ar: "الفريق", en: "Team" } },
          { src: "assets/applications/profile-04.webp", label: { ar: "الخدمات: الهوية والمواقع", en: "Services: identity and websites" } },
          { src: "assets/applications/profile-05.webp", label: { ar: "الخدمات: التواصل والإعلانات", en: "Services: social and advertising" } },
          { src: "assets/applications/profile-06.webp", label: { ar: "كيف نعمل: ست مراحل (1)", en: "How we work: six stages (1)" } },
          { src: "assets/applications/profile-07.webp", label: { ar: "كيف نعمل: ست مراحل (2)", en: "How we work: six stages (2)" } },
          { src: "assets/applications/profile-08.webp", label: { ar: "دراسة حالة", en: "Case study" } },
          { src: "assets/applications/profile-09.webp", label: { ar: "الالتزامات (1)", en: "Commitments (1)" } },
          { src: "assets/applications/profile-10.webp", label: { ar: "الالتزامات (2)", en: "Commitments (2)" } },
          { src: "assets/applications/profile-11.webp", label: { ar: "ابدأ مشروعك", en: "Start a project" } }
        ] }
      ] },
    { id: "social", title: { ar: "السوشال ميديا", en: "Social media" },
      intro: { ar: "حساب إنستغرام ومنصات التواصل بالهوية نفسها.", en: "The Instagram account and social platforms in the same identity." },
      groups: [
        { title: { ar: "المنشورات", en: "Posts" }, min: "17rem", size: [1080, 1350], items: [
          { src: "assets/social/post-01.webp", label: { ar: "الافتتاح: الشعار والوعد", en: "Opening: the logo and the promise" } },
          { src: "assets/social/post-02.webp", label: { ar: "الهوية والتصميم", en: "Identity and design" } },
          { src: "assets/social/post-03.webp", label: { ar: "المواقع الإلكترونية", en: "Websites" } },
          { src: "assets/social/post-04.webp", label: { ar: "إدارة وسائل التواصل", en: "Social media management" } },
          { src: "assets/social/post-05.webp", label: { ar: "التسويق والإعلانات", en: "Marketing and ads" } },
          { src: "assets/social/post-06.webp", review: true, label: { ar: "دراسة حالة: شبكة من أربع صور", en: "Case study: a four-image grid" } },
          { src: "assets/social/post-07.webp", label: { ar: "كيف نعمل: قائمة مرقّمة", en: "How we work: a numbered list" } },
          { src: "assets/social/post-08.webp", label: { ar: "ما نؤمن به: قائمة بشرح", en: "What we believe: a list with notes" } },
          { src: "assets/social/post-09.webp", review: true, label: { ar: "الخاتمة", en: "Closing" } }
        ] },
        { title: { ar: "الصورة الشخصية", en: "Profile picture" }, min: "9rem", size: [1080, 1080], round: true, items: [
          { src: "assets/social/profile.webp", label: { ar: "الصورة الشخصية", en: "Profile picture" } },
          { src: "assets/social/profile-yellow.webp", review: true, label: { ar: "الصورة الشخصية (أصفر)", en: "Profile picture (yellow)" } }
        ] },
        { title: { ar: "الهايلايت", en: "Highlights" }, min: "8rem", size: [1080, 1920], round: true, items: [
          { src: "assets/social/highlight-branding.webp", label: { ar: "الهوية", en: "Branding" } },
          { src: "assets/social/highlight-websites.webp", label: { ar: "المواقع", en: "Websites" } },
          { src: "assets/social/highlight-social.webp", label: { ar: "السوشال ميديا", en: "Social" } },
          { src: "assets/social/highlight-ads.webp", label: { ar: "الإعلانات", en: "Ads" } },
          { src: "assets/social/highlight-work.webp", label: { ar: "الأعمال", en: "Work" } },
          { src: "assets/social/highlight-contact.webp", label: { ar: "تواصل", en: "Contact" } }
        ] },
        { title: { ar: "أغلفة المنصات", en: "Platform covers" }, min: "22rem", items: [
          { src: "assets/social/cover-youtube.webp", review: true, size: [1400, 788], label: { ar: "يوتيوب", en: "YouTube" } },
          { src: "assets/social/cover-facebook.webp", review: true, size: [1400, 533], label: { ar: "فيسبوك", en: "Facebook" } },
          { src: "assets/social/cover-x.webp", review: true, size: [1400, 467], label: { ar: "إكس", en: "X" } },
          { src: "assets/social/cover-linkedin.webp", size: [1128, 191], label: { ar: "لينكدإن", en: "LinkedIn" } }
        ] }
      ] }
  ],

  downloads: [
    { label: { ar: "حزمة الشعار", en: "Logo pack" }, note: { ar: "الشعار الكامل والكلمة وحدها، للداكن والفاتح: SVG وPNG وPDF", en: "Full logo and wordmark, for dark and light: SVG, PNG and PDF" }, href: "assets/downloads/pixora-logo-pack.zip" },
    { label: { ar: "الخطوط", en: "Fonts" }, note: { ar: "Poppins وCairo كاملان (TTF) مع الترخيص", en: "Complete Poppins and Cairo (TTF) with the license" }, href: "assets/downloads/pixora-fonts.zip" },
    { label: { ar: "الأيقونات", en: "Icons" }, note: { ar: "19 أيقونة بثلاثة ألوان (SVG)", en: "19 icons in three colors (SVG)" }, href: "assets/downloads/pixora-icons.zip" },
    { label: { ar: "متغيرات الهوية", en: "Design tokens" }, note: { ar: "الألوان والخطوط والمقاسات للمطورين (CSS وJSON)", en: "Colors, fonts and sizes for developers (CSS and JSON)" }, href: "assets/downloads/pixora-tokens.zip" }
  ]
};
