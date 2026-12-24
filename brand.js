/* بيانات الهوية — هذا الملف الوحيد الذي يُعدَّل لكل عميل.
   Brand data — the only file edited per client.
   أي قسم تحذف مفتاحه (logo / colors / fonts / guides / downloads) يختفي من الصفحة تلقائياً. */
window.BRAND = {
  meta: {
    name: { ar: "Pixora", en: "Pixora" },
    title: { ar: "دليل الهوية", en: "Brand guide" },
    version: "1.0",
    defaultLang: "ar"
  },

  tagline: { ar: "علامتك. حضورك الرقمي. شريك واحد.", en: "Your brand. Your digital presence. One partner." },

  story: {
    title: { ar: "القصة", en: "Story" },
    lead: { ar: "كل علامة تبدأ بنقطة.", en: "Every brand starts with a dot." },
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
    sign: { ar: "علامتك. حضورك الرقمي. شريك واحد.", en: "Your brand. Your digital presence. One partner." }
  },

  // ألوان الواجهة نفسها (تتغير مع هوية كل عميل)
  theme: { bg: "#141414", deep: "#141414", surface: "#202020", text: "#FFFFFF", accent: "#F4D13F", onAccent: "#141414" },

  fonts: {
    google: "Poppins:wght@500;600;700&family=Cairo:wght@500;700;800",
    list: [
      { family: "Poppins", weights: [500, 600, 700],
        files: [{ w: 500, file: "assets/fonts/Poppins-Medium.ttf" }, { w: 600, file: "assets/fonts/Poppins-SemiBold.ttf" }, { w: 700, file: "assets/fonts/Poppins-Bold.ttf" }],
        role: { ar: "اللاتينية: كل نص لاتيني يُكتب بـ Poppins", en: "Latin: all Latin text is set in Poppins" },
        sample: "Your brand. Your digital presence." },
      { family: "Cairo", weights: [500, 700, 800],
        files: [{ w: 500, file: "assets/fonts/Cairo-Medium.ttf" }, { w: 700, file: "assets/fonts/Cairo-Bold.ttf" }, { w: 800, file: "assets/fonts/Cairo-ExtraBold.ttf" }],
        role: { ar: "العربية: العناوين والنصوص", en: "Arabic: headlines and text" },
        sample: "علامتك. حضورك الرقمي." }
    ]
  },

  logo: {
    // الشعار من assets/logo.svg، وإن غاب الملف تُرسم الكلمة نصاً (الـ X جزء منها).
    wordmark: { parts: [{ t: "PI" }, { t: "X", accent: true }, { t: "ORA" }], sub: "DIGITAL AGENCY" },
    hero: "assets/logo.svg",
    mark: "assets/x-mark.svg",
    // هندسة الشعار الأصلي (إحداثيات ملف logo.svg): حدود الشعار، ووحدة القياس = ارتفاع حرف X
    geometry: { src: "assets/logo.svg", img: [15, 79, 770, 243], box: [35.2, 99.4, 729.6, 201.2], unit: 133.6 },
    min: [
      { w: "150px", label: { ar: "الحد الأدنى للشاشات: 150 بكسل عرضاً", en: "Screen minimum: 150 px wide" } },
      { w: "32mm", label: { ar: "الحد الأدنى للطباعة: 32 ملم عرضاً", en: "Print minimum: 32 mm wide" } }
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
      { label: { ar: "على الأبيض (الاسم بالأسود)", en: "On white (name in black)" }, src: "assets/logo-dark.svg", bg: "#FFFFFF" },
      { label: { ar: "على الأسود (الاسم بالأبيض)", en: "On black (name in white)" }, src: "assets/logo.svg", bg: "#141414" },
      { label: { ar: "على الرمادي الداكن", en: "On dark gray" }, src: "assets/logo.svg", bg: "#202020" }
    ],
    do: [
      { ar: "PIXORA بخط Poppins Bold، والـ X جزء من الكلمة بالأصفر", en: "PIXORA in Poppins Bold, with the X in yellow as part of the word" },
      { ar: "تحتها DIGITAL AGENCY بتباعد حروف واسع (حوالي 0.5em) بلون رمادي أو أبيض 50%", en: "DIGITAL AGENCY beneath it, widely tracked (about 0.5em), in gray or 50% white" },
      { ar: "الأصفر للكلمة المفتاحية والـ X والتفاصيل فقط", en: "Yellow is for the keyword, the X and details only" }
    ],
    dont: [
      { ar: "لا حرف X منفرد كأيقونة أو ختم أو صورة رمزية أو شعار مصغّر", en: "No standalone X as an icon, stamp, avatar or mini logo" },
      { ar: "لا شعارات أو شخصيات أو ملصقات أو رموز تعبيرية جديدة", en: "No new logos, characters, stickers or emoji" },
      { ar: "لا ألوان خارج اللوحة: لا أحمر ولا أخضر ولا ذهبي ولا تدرجات ملونة", en: "No colors outside the palette: no red, green, gold or colored gradients" }
    ]
  },

  colorsNote: {
    ar: "قيم CMYK محوّلة حسابياً من RGB، وPantone أقرب مرجع تقريبي لا مطابقة رسمية. اعتمد اللون بعد تجربة طباعة وبمقارنته بدليل Pantone المطبوع.",
    en: "CMYK values are converted arithmetically from RGB, and Pantone is the nearest reference, not an official match. Approve the color after a print proof, checked against a printed Pantone guide."
  },

  colors: [
    { name: { ar: "أصفر بيكسورا", en: "Pixora Yellow" }, hex: "#F4D13F", cmyk: "0 14 74 4", pantone: "7404 C", weight: 3,
      role: { ar: "الكلمة المفتاحية والـ X والتفاصيل فقط", en: "Keyword, the X and details only" } },
    { name: { ar: "أسود", en: "Black" }, hex: "#141414", cmyk: "0 0 0 92", pantone: "Neutral Black C", weight: 3,
      role: { ar: "خلفية التصاميم الأساسية", en: "The main design background" } },
    { name: { ar: "رمادي داكن", en: "Dark gray" }, hex: "#202020", cmyk: "0 0 0 87", pantone: "426 C", weight: 2,
      role: { ar: "الأسطح والبطاقات والخلفيات الثانوية", en: "Surfaces, cards and secondary backgrounds" } },
    { name: { ar: "أبيض", en: "White" }, hex: "#FFFFFF", cmyk: "0 0 0 0", pantone: "White (بلا حبر)", weight: 1,
      role: { ar: "العناوين والنصوص على الخلفيات الداكنة", en: "Headlines and text on dark backgrounds" } }
  ],

  // أقسام نصية عامة: لكل عميل أقسامه. kind: ok | no | (فارغ = نقاط عادية)
  guides: [
    { id: "icons", title: { ar: "الأيقونات", en: "Icons" },
      icons: { dir: "assets/icons/", names: ["cal", "check", "comment", "eye", "heart", "id", "image", "plane", "play", "plus", "post", "share", "shield", "star", "tag", "target", "user", "warn", "web"] },
      items: [
        { ar: "شبكة 48×48، وخط ثابت السماكة 4.5 للأيقونات المفرغة، وأيقونات ممتلئة للأفعال (قلب، تشغيل، نجمة، طائرة)", en: "48×48 grid, a constant 4.5 stroke for outline icons, filled icons for actions (heart, play, star, plane)" },
        { ar: "أطراف وزوايا مستديرة، بلا ظلال داخل الأيقونة ولا تدرجات", en: "Round caps and joins, no inner shadows and no gradients" },
        { ar: "أصفر على الخلفيات الداكنة، وأسود على الأصفر، وأبيض على الرمادي الداكن", en: "Yellow on dark backgrounds, black on yellow, white on dark gray" },
        { ar: "تُوضع داخل مربع مستدير (نصف قطر 28 إلى 36 بكسل) أو دائرة، وحجمها حوالي 55% من الحاوية", en: "Placed in a rounded square (28 to 36px radius) or a circle, at about 55% of the container" },
        { ar: "ثلاث نسخ لكل أيقونة: name.svg أصفر، وname_white.svg، وname_black.svg", en: "Three versions per icon: name.svg yellow, name_white.svg and name_black.svg" }
      ] },
    { id: "layout", title: { ar: "التخطيط", en: "Layout" },
      items: [
        { ar: "خلفية أسود قريب من الأسود النقي مع توهج أصفر هادئ من الأسفل", en: "A near-black background with a calm yellow glow rising from the bottom" },
        { ar: "نماذج أجهزة واقعية بظل ناعم، وبطاقات بزوايا 36 إلى 52 وشرائح بنصف قطر كامل", en: "Realistic device mockups with a soft shadow, cards with 36 to 52 radius, fully rounded chips" },
        { ar: "المنشور: عدّاد صغير أعلى اليسار (01 / 09)، وكلمة PIXORA صغيرة أعلى اليمين، وتسمية قسم أصفر قصيرة، وعنوان كبير من سطرين (أبيض ثم أصفر للجزء الأهم)، وسطر إنجليزي ثانوي، ونموذج جهاز في الأسفل", en: "Posts: a small counter top left (01 / 09), a small PIXORA top right, a short yellow section label, a large two-line headline (white, then yellow for the key part), a secondary English line, and a device at the bottom" },
        { ar: "التذييل: DIGITAL AGENCY وبجانبه بيكسورا • وكالة رقمية", en: "Footer: DIGITAL AGENCY paired with بيكسورا • وكالة رقمية" },
      ] },
    { id: "voice", title: { ar: "النبرة", en: "Voice" },
      items: [
        { ar: "الجمهور: السعودية أولاً ثم الخليج، بعربية سهلة محكية راقية بلا عامية ثقيلة", en: "Audience: Saudi Arabia first, then the Gulf, in easy, refined spoken Arabic without heavy dialect" },
        { ar: "العربية والإنجليزية تُكتب وتُصمم كل منهما على أصولها، ولا تُضاف إحداهما ترجمةً في النهاية", en: "Arabic and English are each written and designed in their own right; neither is a translation added at the end" },
        { ar: "الخاتمة الثابتة: «علامتك. حضورك الرقمي. شريك واحد.» بدون زر وبدون رابط في البايو", en: "The fixed sign-off: “Your brand. Your digital presence. One partner.” with no button and no bio link" }
      ] }
  ],

  // معارض الصور: كل معرض يظهر قسماً مستقلاً. الصور في assets/ ويُنقر عليها للتكبير.
  galleries: [
    { id: "applications", title: { ar: "تطبيقات الهوية", en: "Identity applications" },
      intro: { ar: "الهوية مطبّقة في ملف Pixora التعريفي وفي المواد البصرية للعلامة.", en: "The identity applied in the Pixora company profile and the brand's visual materials." },
      groups: [
        { title: { ar: "الملف التعريفي", en: "Company profile" }, min: "13rem", items: [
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
        ] },
        { title: { ar: "الهوية في الضوء السينمائي", en: "Branding in cinematic light" }, min: "20rem", items: [
          { src: "assets/applications/cinematic.webp", label: { ar: "Pixora بإضاءة سينمائية", en: "Pixora in cinematic light" } }
        ] }
      ] },
    { id: "social", title: { ar: "تطبيقات الهوية على السوشال ميديا", en: "Identity on social media" },
      intro: { ar: "حساب إنستغرام ومنصات التواصل بالهوية نفسها.", en: "The Instagram account and social platforms in the same identity." },
      groups: [
        { title: { ar: "شبكة الحساب", en: "Account grid" }, min: "18rem", items: [
          { src: "assets/social/grid-preview.webp", label: { ar: "معاينة شبكة إنستغرام", en: "Instagram grid preview" } }
        ] },
        { title: { ar: "المنشورات", en: "Posts" }, min: "13rem", items: [
          { src: "assets/social/post-01.webp", label: { ar: "المنشور 1", en: "Post 1" } },
          { src: "assets/social/post-02.webp", label: { ar: "المنشور 2", en: "Post 2" } },
          { src: "assets/social/post-03.webp", label: { ar: "المنشور 3", en: "Post 3" } },
          { src: "assets/social/post-04.webp", label: { ar: "المنشور 4", en: "Post 4" } },
          { src: "assets/social/post-05.webp", label: { ar: "المنشور 5", en: "Post 5" } },
          { src: "assets/social/post-06.webp", label: { ar: "المنشور 6", en: "Post 6" } },
          { src: "assets/social/post-07.webp", label: { ar: "المنشور 7", en: "Post 7" } },
          { src: "assets/social/post-08.webp", label: { ar: "المنشور 8", en: "Post 8" } },
          { src: "assets/social/post-09.webp", label: { ar: "المنشور 9", en: "Post 9" } }
        ] },
        { title: { ar: "الصورة الشخصية", en: "Profile picture" }, min: "9rem", items: [
          { src: "assets/social/profile.webp", label: { ar: "الصورة الشخصية", en: "Profile picture" } },
          { src: "assets/social/profile-yellow.webp", label: { ar: "الصورة الشخصية (أصفر)", en: "Profile picture (yellow)" } }
        ] },
        { title: { ar: "الهايلايت", en: "Highlights" }, min: "8rem", items: [
          { src: "assets/social/highlight-branding.webp", label: { ar: "الهوية", en: "Branding" } },
          { src: "assets/social/highlight-websites.webp", label: { ar: "المواقع", en: "Websites" } },
          { src: "assets/social/highlight-social.webp", label: { ar: "السوشال ميديا", en: "Social" } },
          { src: "assets/social/highlight-ads.webp", label: { ar: "الإعلانات", en: "Ads" } },
          { src: "assets/social/highlight-work.webp", label: { ar: "الأعمال", en: "Work" } },
          { src: "assets/social/highlight-contact.webp", label: { ar: "تواصل", en: "Contact" } }
        ] },
        { title: { ar: "أغلفة المنصات", en: "Platform covers" }, min: "22rem", items: [
          { src: "assets/social/cover-youtube.webp", label: { ar: "يوتيوب", en: "YouTube" } },
          { src: "assets/social/cover-facebook.webp", label: { ar: "فيسبوك", en: "Facebook" } },
          { src: "assets/social/cover-x.webp", label: { ar: "إكس", en: "X" } },
          { src: "assets/social/cover-linkedin.webp", label: { ar: "لينكدإن", en: "LinkedIn" } }
        ] }
      ] }
  ],

  downloads: [
    { label: { ar: "حزمة الشعار (SVG): للخلفيات الداكنة والفاتحة ورمز X", en: "Logo pack (SVG): dark and light backgrounds and the X mark" }, href: "assets/downloads/pixora-logo-pack.zip" },
    { label: { ar: "الخطوط: Poppins وCairo (TTF) مع الترخيص", en: "Fonts: Poppins and Cairo (TTF) with licence" }, href: "assets/downloads/pixora-fonts.zip" },
    { label: { ar: "الأيقونات: 19 أيقونة بثلاثة ألوان (SVG)", en: "Icons: 19 icons in three colours (SVG)" }, href: "assets/downloads/pixora-icons.zip" }
  ]
};
