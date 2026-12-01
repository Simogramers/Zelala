# موقع فاطمة الزهراء — دليل التشغيل

موقع ثابت (HTML / CSS / JavaScript) كيخدم على GitHub Pages، بلا سيرفر وبلا npm.

## هيكل المشروع

```
rose-website/
├── index.html, memories.html, about.html, letter.html, proposal.html
├── styles/   main.css, animations.css, responsive.css
├── js/       config.js, main.js, gallery.js, letter.js, proposal.js
├── img/
│   ├── hero/hero.webp
│   ├── gallery/01.webp ... 19.webp
│   ├── flowers/red-rose.webp
│   └── proposal/engagement-ring.svg
└── video/    clip-01.mp4 ... clip-10.mp4
```

## 1) رفع الملفات لـ GitHub من iPhone

1. افتح **Safari** وسير لـ github.com، دخل لحسابك، ودير **New repository**. سميه شي اسم صعيب التخمين (مثال: `fz-7k29x`).
2. لكل ملف: **Add file → Create new file**. فخانة الاسم كتب المسار كامل، مثلا `styles/main.css` (العلامة `/` كتصاوب الفولدر وحدها)، لصق الكود، ثم **Commit changes**.
3. الملفات اللي فالجذر (`index.html`...) كتكتب اسمها غير بلا فولدر.
4. دير هاد الشي لكل ملف: 5 صفحات HTML، 3 ملفات CSS، 5 ملفات JS، `engagement-ring.svg`، و`README.md`.

## 2) رفع الصور والفيديوهات

1. باش يتصاوب فولدر جديد، دير **Create new file** باسم مثل `img/gallery/start.txt` ودير فيه أي حرف، ثم Commit.
2. دخل لفولدر `img/gallery`، ودوز **Add file → Upload files**، واختار الصور من الألبوم، ثم Commit.
3. نفس الشي لـ `img/hero` و`img/flowers` و`video`.
4. من المرة الوحدة تقدر ترفع حتى 100 ملف، وكل ملف خاصو يكون أقل من 25MB.

### تحضير الملفات
- **الصور:** حولهم لـ WebP (مثلا من موقع squoosh.app فـ Safari)، وخلي العرض حوالي 1600px.
- **الفيديوهات:** MP4 (H.264)، من 3 حتى 8 ثواني، أقل من 3MB لكل فيديو، ويفضل بلا صوت.
- سمي الملفات بالضبط بالأسماء اللي فـ `js/config.js`.

## 3) تبديل صورة

ارفع صورة جديدة **بنفس الاسم** فنفس الفولدر (Upload files)، وGitHub غادي يبدل القديمة. ولا بدل الاسم فـ `js/config.js`.

## 4) تعديل الرسالة

افتح `js/config.js` ← قسم `letter`. بدل `greeting` و`body` (كل جملة بين علامتين `"..."` وبينهم فاصلة) و`signedBy`. ثم Commit.

## 5) تعديل رسالة طلب الزواج

فنفس الملف ← قسم `proposal`:
- `question`، `subtitle`: السؤال والجملة تحتو.
- `yesMessage`، `yesSignature`: ما بعد "Yes".
- `thinkMessage`: ما بعد "Let me think about it".

## 6) تفعيل GitHub Pages

1. فالـ repository: **Settings → Pages**.
2. فـ **Source** اختار **Deploy from a branch**.
3. الـ Branch: **main**، والفولدر: **/(root)**، ثم **Save**.
4. من بعد دقيقة أو جوج، غادي يبان الرابط: `https://USERNAME.github.io/REPO-NAME/`.

### مهم على الخصوصية
- GitHub Pages فالحساب المجاني كيتطلب repository **عام (Public)**. يعني أي واحد عندو الرابط (ولا لقا الريبو) يقدر يشوف الصور.
- صفحات الموقع فيها `noindex` باش ما تبانش فـ Google، ولكن هذا ماشي حماية حقيقية.
- سمي الريبو باسم مبهم، وما تشاركش الرابط فـ X بلا موافقة فاطمة الزهراء.

## 7) تجربة الموقع النهائي

افتح الرابط من الهاتف وشوف:
- [ ] كل الصفحات كتحل من المينيو (Home, Gallery, Rose, Letter).
- [ ] صورة الهيرو والفصول كتبان، والفيديوهات كتدور loop.
- [ ] فـ Gallery: الضغط على صورة كيحلها، والسوايپ يمين/يسار كيبدل، وسوايپ لتحت كيسد.
- [ ] الظرف كيتحل والرسالة كتبان، وبعدها زر Continue.
- [ ] فصفحة الطلب: الخاتم كيطلع، والسؤال، والزرين كيخدمو (Yes وLet me think).
- [ ] ما كاين حتى scroll أفقي.

إلا ما بانتش صورة: تأكد من الاسم (الحروف الصغيرة والكبيرة مهمة)، والامتداد `.webp`.
