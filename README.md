# موقع ليلى وحكايات التلوين

## قبل النشر: غيّري هذي القيم
1. **Google Analytics:** في `index.html` غيّري `G-XXXXXXXXXX` (مرتين) برقم القياس من Google Analytics.
2. **روابط Amazon:** في `index.html` غيّري `REPLACE_BOOK1` و`REPLACE_BOOK2` و`REPLACE_BOOK3` بالـ ASIN الحقيقي لكل كتاب (مثلاً `https://www.amazon.com/dp/B0XXXXXXXX`).
3. **البريد:** غيّري `your-email@example.com` ببريدك.
4. **الترجمة الإنجليزية:** عناوين الكتب 1 و2 بالإنجليزي من عندي، تأكدي منها مع عناوين KDP.

## رفع الموقع على GitHub Pages
1. في GitHub أنشئي Repository جديد (Public)، مثلاً `layla-website`.
2. ارفعي كل الملفات: `index.html` ومجلد `assets`.
3. من Settings ← Pages، اختاري Source: Deploy from a branch، والفرع `main` والمجلد `/ (root)`.
4. بعد دقائق يصير الموقع على رابط مثل `https://username.github.io/layla-website/`.

## التحليلات
- في Google Analytics 4 تشوفين: عدد الزوار، المصادر (Pinterest وغيره)، وعدد الضغطات على أزرار الكتب (حدث `book_click`).
- الحدث `book_click` يعطيك أي كتاب انضغط عليه ومن أي لغة.

## لاحقاً
- إذا عندك دومين خاص، تضيفينه من Settings ← Pages ← Custom domain.
