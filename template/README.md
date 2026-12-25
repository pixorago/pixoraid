# قالب دليل الهوية / Brand guide template

قالب يحوّل بيانات أي عميل إلى دليل هوية تفاعلي مستقل، بالعربية والإنجليزية أو بلغة واحدة.

يحتاج Python 3، وNode مع Playwright لقياس الشعار وتصديره (`npm i -g playwright && npx playwright install chromium`).

ملفات العملاء خاصة: المجلد `clients/` مستثنى من git، ولا يُرفع إلى مستودع عام.

## الخطوات
1. انسخ المجلد الفارغ واملأه (الشرح والأسئلة التي ترسلها للعميل بداخله):

```bash
mkdir -p clients && cp -r template/starter clients/acme
```

2. أنشئ الدليل خارج هذا المجلد:

```bash
python3 tools/new_client.py clients/acme ../acme-brand-guide
```

3. اقرأ أسطر `CHECK` التي تظهر: كل سطر منها قرار أو ملف ناقص.
4. راجع `brand.js` في المجلد الجديد، فهو الملف الوحيد الذي يُعدَّل بعد ذلك.
5. ارفع المجلد إلى مستودع خاص بالعميل. للنشر برابط بعد موافقته: Settings ← Pages ← Deploy from a branch ← `main` ← `/ (root)`.

المثال الكامل المعبّأ: `template/client.example.json`.

**المطلوب فقط:** الاسم، وثلاثة ألوان محدد دورها بـ `as`: `background` و`text` و`accent`. كل ما عداها اختياري، وما ينقص يختفي قسمه ولا يُملأ ببيانات بديلة.

| المفتاح | الوظيفة |
|---|---|
| `languages` | `["ar","en"]` أو لغة واحدة |
| `colors[].as` | دور اللون. `surface` اختياري لخلفية البطاقات |
| `colors[].usage` | النسبة من 100، لكل الألوان أو لا شيء |
| `accentText` | لون بديل للكلمات المميزة إن كان اللون المميز لا يُقرأ على الخلفية |
| `logo.onDark` / `onLight` | الشعار للخلفية الداكنة والفاتحة (SVG أو PNG شفاف) |
| `logo.wordmarkOnDark` / `wordmarkOnLight` | الاسم وحده |
| `logo.clearSpace` | المساحة الآمنة كنسبة من ارتفاع الشعار (0.5 = النصف) |
| `logo.minScreen` / `minPrint` | أصغر عرض بالبكسل وبالمليمتر |
| `fonts.arabic` / `fonts.latin` | `{"family": "...", "files": {"500": "x.ttf"}}`. بدونها يُستخدم Cairo وPoppins |
| `fonts.redistribute` | `true` فقط إن كانت رخصة الخط تسمح بتوزيعه للتحميل |
| `story`، `guides`، `galleries`، `heads`، `footer` | بصيغة `brand.js` نفسها |

يُنشأ آليًا: نسخ PNG وPDF للشعار، وقياس المساحة الآمنة، وCMYK، وأزواج الألوان المقروءة، وحزم التحميل، ومتغيرات CSS وJSON.

لتحديث دليل عميل قديم إلى آخر نسخة من الصفحة والأدوات دون لمس بياناته:

```bash
python3 tools/new_client.py --update ../client-brand-guide
```

