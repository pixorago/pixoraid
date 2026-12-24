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
      ] }
  ]
};
