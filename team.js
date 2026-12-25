/* قواعد الإنتاج الداخلية: لفريق العمل فقط.
   لا تظهر في الدليل العام. تُعرض فقط حين يُفتح الدليل بالرابط ‏?team‏ مثل: index.html?team
   وللخصوصية الكاملة لا تنشر هذا الملف مع النسخة العامة (احذفه من المستودع العام أو احتفظ به في مستودع خاص).
   Internal production rules, for the team only. Shown only when the guide is opened with ?team.
   To keep them truly private, do not deploy this file with the public copy. */
window.BRAND_TEAM = {
  guides: [
    { id: "production", title: { ar: "قواعد الإنتاج", en: "Production rules" },
      items: [
        { ar: "الفيديو 1080×1920 بـ 30 إطاراً: المحتوى المهم بين y=270 وy=1536، والهوامش الجانبية 90 بكسل أو أكثر", en: "Video 1080×1920 at 30 fps: key content between y=270 and y=1536, side margins of 90px or more" },
        { ar: "كل مشهد بفكرة واحدة، والإيقاع الأبطأ مفضّل", en: "One idea per scene; a slower rhythm is preferred" },
        { ar: "لا أسماء عملاء ولا أسماء مواقع في النص أو التعليق، والأرقام الافتراضية تُوسم «مثال توضيحي»", en: "No client or site names in copy or captions; placeholder figures are labeled as illustrative examples" }
      ] },
    // تعارضات بين القواعد والأعمال المنشورة، تنتظر قرار صاحب العلامة
    { id: "review", title: { ar: "قيد المراجعة", en: "Under review" },
      items: [
        { ar: "الـ X المنفرد: كانت القاعدة تمنعه كلياً، لكنه صورة الحساب وغلاف الملف. عُدّلت لتسمح بثلاثة مواضع، وتحتاج اعتماداً", en: "Standalone X: the rule banned it outright, yet it is the account picture and profile cover. It now allows three places and needs approval" },
        { ar: "المنشور 9 فيه زر «راسلنا — الرابط في البايو»، والقاعدة: بدون زر وبدون رابط", en: "Post 9 has a “message us, link in bio” button; the rule says no button and no link" },
        { ar: "أغلفة فيسبوك وإكس ويوتيوب فيها نقطة خضراء، والأخضر خارج اللوحة", en: "The Facebook, X and YouTube covers have a green dot; green is outside the palette" },
        { ar: "المنشور 6 يذكر اسم عميل وتظهر فيه أرقام هواتف وأسعار، والقاعدة تمنع أسماء العملاء", en: "Post 6 names a client and shows phone numbers and prices; the rule bans client names" },
        { ar: "المنشور 8: خطوط الفصل تمر فوق النص", en: "Post 8: the divider lines run through the text" },
        { ar: "الصورة الشخصية الصفراء فيها تدرج", en: "The yellow account picture has a gradient" },
        { ar: "في الأغلفة، السطر التعريفي داخل المساحة الآمنة للشعار", en: "On the covers, the tagline sits inside the logo's clear space" },
        { ar: "الجمهور: النبرة تقول السعودية ثم الخليج، والملف يقول الخليج ومصر", en: "Audience: the voice section says Saudi Arabia then the Gulf; the profile says the Gulf and Egypt" },
        { ar: "أيقونات الهايلايت (مكبّر، قلم، هاتف، شاشة) ليست ضمن مجموعة الأيقونات", en: "The highlight icons (megaphone, pen, phone, monitor) are not in the icon set" }
      ] }
  ],
  galleries: [
    { id: "retired", title: { ar: "خارج الهوية", en: "Off identity" },
      intro: { ar: "صورة تحمل رسماً مختلفاً للشعار: X مطوي بتدرج، وحروف رفيعة. نُقلت من التطبيقات إلى هنا حتى يُعاد إنتاجها بالشعار الصحيح.", en: "This image carries a different drawing of the logo: a folded, gradient X over thin letters. Moved here from Applications until it is remade with the correct logo." },
      groups: [ { title: { ar: "الضوء السينمائي", en: "Cinematic light" }, min: "18rem", size: [1122, 1402], items: [
        { src: "assets/applications/cinematic.webp", label: { ar: "Pixora بإضاءة سينمائية", en: "Pixora in cinematic light" } } ] } ] }
  ]
};
