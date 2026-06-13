# Birthday Surprise Website

مشروع Frontend كامل يعمل بدون Backend أو قاعدة بيانات، ومجهّز للرفع مباشرة على GitHub Pages.

## الملفات

```text
index.html
style.css
script.js
assets/
  images/
    moon-puzzle.jpg
    her-puzzle.jpg
  videos/
    .gitkeep
```

## التشغيل محليًا

افتح ملف `index.html` مباشرة في المتصفح.

## الرفع على GitHub Pages

1. ارفع كل ملفات المشروع إلى Repository جديد.
2. من إعدادات Repository اختر Pages.
3. اختر Branch: `main` و Folder: `/root`.
4. افتح الرابط الذي يولّده GitHub Pages.

## استبدال الصور

استبدل الصور داخل:

- `assets/images/moon-puzzle.jpg`
- `assets/images/her-puzzle.jpg`

مع الحفاظ على نفس الأسماء حتى يعمل البازل بدون تعديل. وإذا أردت تغيير الأسماء، عدّل المسارات في أعلى ملف `script.js` داخل `CONFIG.images`.

## كلمة السر

كلمة السر الحالية داخل `script.js` هي:

```js
password: "230806"
```

## ملاحظة

الصورة الشخصية الموجودة حاليًا هي Placeholder مؤقت لأن الصورة النهائية لم تكن مرفقة داخل هذه الرسالة. استبدلها بالصورة المطلوبة قبل النشر.
