تريندمو فايندز - صفحة المنتجات + الصور الناقصة (9 ديسمبر 2026)
===============================================================

الملفات اللي في الـ zip ده هي الموقع كله. مفيش build ولا npm. الملفات في root الـ zip.

1) إيه اللي اتغير
------------------
- صفحة جديدة /products فيها 44 كارت، لكل منتج في الموقع، مقسمة 4 أقسام:
  Dehumidifiers / Air purifiers and humidity / Mould, damp and windows / Laundry and drying.
  كل كارت: صورة المنتج + زرار أمازون (أو علي إكسبريس) + لينك للدليل اللي بيتكلم عنه.
  الكروت واللينكات مأخوذة من صفحاتك الموجودة زي ما هي، مفيش منتج جديد ومفيش لينك جديد.
- كلمة Products اتضافت في القائمة فوق في كل الصفحات (40 صفحة)، واتضافت في sitemap.xml
  وفي بحث الموقع.
- 12 صورة منتج كانت ناقصة: 22 كارت كانوا بيطلعوا مربع أزرق بأيقونة قطرة بدل الصورة.
  الصور اتحطت في products-images/ بنفس أسماء الملفات اللي الصفحات بتطلبها، مقاس 500×500
  زي باقي الصور، وكلها من صور صفحة المنتج الرسمية على أمازون UK:
  MeacoDD8L Pro، MeacoDry Arete Two 12L، MeacoDry Arete Two 20L، Meaco 20L Low Energy،
  Pro Breeze 12L، Pro Breeze OmniDry 20L، EcoAir DC12 MK3، EcoAir DD1 Simple،
  Levoit Core 300S، ThermoPro TP49، Kärcher WV 2 Plus، Heated Clothes Airer 3-tier.
- تحويلات 301 للصفحات القديمة اللي كانت 404:
  /jewellery /jewelry /jewellery-and-watches /jewellery-and-accessories /fitness
  /fitness-and-gym /fitness-equipment /gym  →  الرئيسية
  /categories → /products
  (زي اللي عملناه قبل كده مع /fashion-essentials و /stylish-jewelry)
- مفيش أي سعر على صفحة المنتجات، ومفيش أي لينك خارج أمازون وعلي إكسبريس.

2) خطوات الرفع
---------------
1. فك الزيب في فولدر على جهازك.
2. انسخ كل اللي في الزيب فوق فولدر الموقع عندك واستبدل القديم. أهم حاجة:
   كل ملفات .html، و products.html الجديد، و sitemap.xml، و _redirects، و _headers،
   وفولدر products-images كامل.
3. GitHub Desktop: في خانة الوصف اكتب:
   products page + 12 product images + 301 redirects
   بعدين Commit to main وبعدها Push origin.
4. استنى 2-3 دقايق، افتح https://trendmofinds.com/products واعمل Ctrl+F5.
5. Search Console > Sitemaps: أعد إرسال sitemap.xml.
6. Search Console > URL Inspection: اطلب فهرسة https://trendmofinds.com/products.

3) تحقق سريع بعد الرفع
-----------------------
- /products : 44 كارت، كلهم بصور، والقائمة فوق فيها Products.
- /dehumidifiers و /top-picks : كروت MeacoDD8L و Arete Two و EcoAir و Levoit Core 300S
  و ThermoPro بقى فيها صور مش مربع أزرق.
- /jewellery و /fitness : بيروحوا للرئيسية بدل 404.

4) لو عايز تغير صورة
---------------------
استبدل الملف بنفس الاسم في products-images/. المقاس 500×500 webp.

أي سؤال: Sales@trendmofinds.com
