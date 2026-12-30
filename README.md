# NeuroSense

Live demo: [ramaalhefdiai.github.io/neurosense](https://ramaalhefdiai.github.io/neurosense/)

**Initial concept and browser prototype** for my graduation project at King Khalid University (Computer Science): exploring early cognitive and behavioral indicators that may be associated with Alzheimer's disease.

> **Important:** This repository is a prototype demo created to explain the project idea. Full implementation and model development come next term. It is **not** a medical device or a diagnostic tool.

## What's inside

There are two static browser demos (no build step, no backend, no data leaves your browser):

- `index.html` (+ `css/style.css`, `js/nav.js`, `js/app.js`) — **Arabic UI** served on GitHub Pages.
- `app/index.html` — **English standalone demo** with the same three checks and matching cream/orange palette.

Both demos walk through three quick sample exercises:

1. **Memory check** — study 5 words for 10 seconds, then type back the ones you remember.
2. **Reaction check** — wait until the box turns green, then click as quickly as possible.
3. **Orientation questions** — current year, day of the week, and city.

After all three steps are completed, the page shows a simple demo score (0–100) with general awareness notes. Skipping steps prompts you to finish the remaining checks instead of showing a misleading 0 score.

## Run locally

Open `index.html` (Arabic) or `app/index.html` (English) directly in any browser.

## Screen mockups

- [View on Canva](https://www.canva.com/design/DAHcxnhb42w/h1e_AlsdhZr042gsl5qIRQ/view?utm_content=DAHcxnhb42w&utm_campaign=designshare&utm_medium=link&utm_source=viewer)

## Planned for next term

- Research and validate with approved datasets before writing any ML model.
- Explore speech/typing indicators and an accessible voice guide ("Tamima" / تميمة, not implemented in this browser demo yet).
- Larger typography and full mobile testing for older adults.
- Optional history view for follow-up with a specialist.

## Disclaimer

This demo is for learning and project presentation only. It does not diagnose Alzheimer's disease or replace a doctor.

---

<div dir="rtl">

## بالعربية

رابط العرض المباشر: [ramaalhefdiai.github.io/neurosense](https://ramaalhefdiai.github.io/neurosense/)

**NeuroSense** هو تصور مبدئي ونموذج عرض أولي لمشروع تخرجي في علوم الحاسب بجامعة الملك خالد. الفكرة تركز على مؤشرات معرفية وسلوكية بسيطة قد ترتبط بالتغيرات المبكرة للزهايمر.

> **تنبيه مهم:** المشروع حالياً في مرحلة الشرح والتجربة الأولية فقط، والتنفيذ الكامل وبناء النموذج الفعلي في الترم القادم. هذه الصفحة ليست تشخيصاً طبياً ولا تغني عن الطبيب.

### محتويات المستودع
- `index.html` مع ملفات `css/style.css` و`js/nav.js` و`js/app.js` — الواجهة العربية المنشورة على GitHub Pages.
- `app/index.html` — نسخة إنجليزية مستقلة بنفس الاختبارات الثلاثة ونفس الهوية اللونية.

### ماذا يجرب النموذج؟
1. **اختبار الذاكرة:** تظهر 5 كلمات عند الضغط على «ابدأ» لمدة 10 ثوانٍ، ثم يكتب المستخدم ما يتذكره.
2. **سرعة رد الفعل:** انتظار تحول المربع من الأحمر إلى الأخضر ثم الضغط بسرعة.
3. **أسئلة الإدراك:** السنة الحالية، اليوم من الأسبوع، والمدينة.

لا تظهر النتيجة النهائية إلا بعد إكمال الخطوات الثلاث، حتى لا تظهر درجة مضللة بسبب ترك اختبار فارغ. كما أن ميزة القراءة الصوتية «تميمة» ما زالت فكرة مخطط لها للترم القادم وليست مفعلة بعد في هذا العرض.

### طريقة التشغيل
افتح `index.html` للنسخة العربية أو `app/index.html` للنسخة الإنجليزية مباشرة في المتصفح بدون أي تثبيت.

</div>
