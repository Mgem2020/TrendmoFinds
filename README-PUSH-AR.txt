تريندمو فايندز - النسخة الجاهزة للرفع (9 ديسمبر 2026)
=========================================================

الملفات اللي في الـ zip ده هي الموقع كله. مفيش build ولا npm ولا أي خطوة تانية.
الملفات كلها في root الـ zip، مش جوه فولدر.

1) إيه اللي اتغير في النسخة دي
-------------------------------
- كروت المنتجات: 39 كارت لـ 31 منتج على 11 صفحة، جوه بلوك "Where to buy in the UK"
  اللي قبل Related guides. معاها صور المنتجات في products-images/ (34 صورة).
- لينكات الأفلييت زي ما هي بالحرف: مفيش أي لينك أمازون أو علي إكسبريس اتغير ولا اتضاف
  عليه أي حاجة. اللينكات اللي انت عملتها من SiteStripe هي اللي شغالة.
- صفحة All guides كانت ناقصة 7 مقالات (best-dehumidifier-for-a-flat،
  what-size-dehumidifier-do-i-need، how-long-to-run-a-dehumidifier-to-dry-clothes،
  extractor-fan-not-clearing-condensation، window-vac-for-condensation،
  moisture-absorbers-damp-traps، heated-airer-running-cost). اتضافوا، وبقت 22 مقالة.
- 4 أسماء منتجات كانت مقطوعة في الكروت اتظبطت (Pro Breeze، Status، Kontrol، Envirovent).
- اتشال كارت 1000ml portable dehumidifier with deodorizing (صف 46) وكارت PuRuiKai
  ultra thin window cleaning robot (صف 16) وصورهم، بعد ما اتحذفوا من الشيت.
- 6 صفحات كانت 404 على الموقع وبقت جوه الزيب: best-dehumidifier-for-bedroom،
  best-dehumidifier-for-basement، best-small-dehumidifier،
  best-moisture-absorber-for-wardrobe، dehumidifier-vs-air-purifier، how-to-prevent-mould-in-winter.
- sitemap.xml بقى 38 رابط على المسارات الجديدة (اللايف دلوقتي 32 قديم)، وكل صفحة فيه موجودة فعلًا.
- مفيش أي لينك داخلي مكسور (اتفحصوا كلهم).

2) خطوات الرفع
---------------
1. فك الزيب في فولدر على جهازك.
2. انسخ كل اللي في الزيب فوق فولدر الموقع عندك واستبدل القديم. أهم حاجة: كل ملفات .html
   و sitemap.xml و _redirects و _headers و فولدر products-images كامل.
3. GitHub Desktop: هتشوف التغييرات، في خانة الوصف اكتب:
   product cards + guides index + sitemap fix
   بعدين Commit to main وبعدها Push origin.
4. استنى 2-3 دقايق، افتح أي صفحة واعمل Ctrl+F5.
5. Search Console > Sitemaps: أعد إرسال sitemap.xml.
6. Search Console > URL Inspection: اطلب فهرسة الصفحات الست الجديدة.

3) متلمسش
---------
_redirects   : تحويلات 301 من الصفحات القديمة.
js/affiliate-config.js : زي ما هو.
ads.txt      : pub id بتاعك.

4) اللي ناقص من ناحيتك
----------------------
- 12 صورة منتج لسه مش موجودة، فالكروت اليدوية (الـ picks) بتظهر بأيقونة بدل الصورة:
  meacodry-arete-two-12l-dehumidifier، meacodry-arete-two-20l-dehumidifier،
  meaco-dd8l-pro-desiccant-dehumidifier، ecoair-dd1-simple-desiccant-dehumidifier،
  ecoair-dc12-mk3-compressor-dehumidifier، meaco-20l-low-energy-dehumidifier-and-air-purifier،
  pro-breeze-omnidry-20l-dehumidifier، pro-breeze-12l-dehumidifier-with-automatic-humidity-sensor،
  thermopro-tp49-digital-hygrometer، heated-clothes-airer-3-tier-electric،
  karcher-wv-2-plus-window-vacuum، levoit-core-300s-smart-air-purifier.
  حطها في products-images/ بالأسماء دي وهتظهر لوحدها من غير أي تعديل.
- صفوف 22 و33 و43 في الشيت مفيش لهم كارت.
- صفوف 39 و40 (Window Vacuum CTWV2 و Kärcher WV 6) متعلم عليهم صورة اترفعت بس مفيش ملف صورة،
  فمش داخلين كروت لحد ما الصورة توصل.

أي سؤال: Sales@trendmofinds.com
