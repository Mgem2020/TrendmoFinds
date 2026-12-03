تريندمو فايندز - الموقع الجديد (ديسمبر 2026)
==============================================

الملفات اللي في الـ zip ده هي الموقع كله جاهز للرفع. مفيش build ولا npm ولا أي خطوة تانية.
الملفات كلها في root الـ zip، مش جوه فولدر.

--------------------------------------------------
1) إيه اللي اتغير
--------------------------------------------------
- الموقع بقى عن موضوع واحد بس: الرطوبة والعفن وهوا البيت في بريطانيا.
- 4 أقسام: Dehumidifiers / Mould & Condensation / Air Quality / Laundry & Drying.
- 27 صفحة بس، كلها محتوى أصلي ومكتوب لجمهور بريطانيا.
- كل الصفحات القديمة اللي بره الموضوع اتشالت، واتعمل لها redirect 301 في ملف _redirects
  (المسار القديم -> المسار الجديد) قبل الحذف.
- الأقسام القديمة (jewelry / fitness / fashion / travel / kitchen) مش موجودة خلاص.
- اتشال الـ schema المزيف (aggregateRating) والتقييمات الوهمية من الهوم بيج.
- اتشال netlify.toml والملفات اللي بتعتمد على Netlify.
- ads.txt بقى فيه pub id بتاعك: ca-pub-6160908796940314
- الهيدر والفوتر ثابتين في كل صفحة (static HTML) مش بيتم تحميلهم بـ JavaScript.

--------------------------------------------------
2) إعدادات Cloudflare Pages
--------------------------------------------------
Framework preset: None
Build command: (سيبه فاضي)
Build output directory: /

لو هترفع Direct Upload: اسحب محتويات الـ zip نفسها (مش الفولدر) في صفحة الرفع.

--------------------------------------------------
3) امسح الأول، وبعدين اسحب
--------------------------------------------------
امسح محتويات الـ repo القديم كلها الأول (ما عدا فولدر .git لو موجود)، لأن الصفحات القديمة
لو فضلت موجودة هتغلب الـ redirects وهتفضل متاحة على الموقع.

بعد المسح، اسحب محتويات الـ zip في root الـ repo.

الملفات اللي هتتصادم مع القديم (لو مسحتش): index.html, robots.txt, sitemap.xml, _redirects,
favicon.ico, favicon.svg, site.webmanifest, css/, js/, images/, products-images/,
وكل صفحات .html القديمة.

فولدرات قديمة لازم تتمسح ومالهاش بديل في الجديد:
products/, includes/, assets/, fonts/, scripts/, .venv/, Old files/
وأي ملفات .py أو .md أو .bat أو .txt قديمة.

--------------------------------------------------
4) لينك الأفلييت (خطوة واحدة)
--------------------------------------------------
افتح js/affiliate-config.js وحط الـ tag بتاعك بين علامتي التنصيص:

  window.TM_AFFILIATE = { amazonTag: "" };

مثال: "trendmofinds-21"

بمجرد ما تحطه، كل أزرار "Check price on Amazon UK" في الموقع كله هتتحول للينك أفلييت
متتبع تلقائي. قبل كده الأزرار شغالة عادي بس من غير عمولة.

المنتجات اللي ليها لينك amzn.to قديم (الجيل، الليڤويت، الفرشة) شغالة بلينكها الأصلي
ومش محتاجة الـ tag.

--------------------------------------------------
5) صور المنتجات
--------------------------------------------------
الصور الموجودة في products-images/ هي صور 3 منتجات قديمة.
أي منتج من غير صورة بيظهر بأيقونة بسيطة، ولما تحط الصورة الصح باسمها الصح هتظهر تلقائي
من غير أي تعديل في الكود.

نزّل الصورة من Amazon وحطها في products-images/ بالأسماء دي بالظبط:

meacodry-arete-two-12l-dehumidifier.webp      MeacoDry Arete Two 12L
meacodry-arete-two-20l-dehumidifier.webp      MeacoDry Arete Two 20L
meaco-dd8l-pro-desiccant-dehumidifier.webp    Meaco DD8L Pro
ecoair-dd1-simple-desiccant-dehumidifier.webp EcoAir DD1 Simple
ecoair-dc12-mk3-compressor-dehumidifier.webp  EcoAir DC12 MK3
pro-breeze-omnidry-20l-dehumidifier.webp      Pro Breeze OmniDry 20L
pro-breeze-12l-dehumidifier-with-automatic-humidity-sensor.webp  Pro Breeze 12L
meaco-20l-low-energy-dehumidifier-and-air-purifier.webp          Meaco 20L Low Energy
thermopro-tp49-digital-hygrometer.webp        ThermoPro TP49
heated-clothes-airer-3-tier-electric.webp     Heated Clothes Airer
karcher-wv-2-plus-window-vacuum.webp          Kärcher WV 2 Plus
mould-resistant-sanitary-silicone-sealant.webp Mould-resistant silicone
dr-beckmann-washing-machine-cleaner.webp      Dr. Beckmann cleaner
interior-moisture-absorber-box-calcium-chloride.webp  Moisture absorber box
levoit-core-300s-smart-air-purifier.webp      Levoit Core 300S
hg-mould-spray-500ml.webp                     HG Mould Spray
unibond-aero-360-moisture-absorber.webp       UniBond AERO 360

الصورة تنفع webp أو jpg أو png (نفس الاسم، الامتداد بس اللي يتغير).
لو مش عارف تسميها إزاي، ابعتلي الصور وأنا أظبطها.

--------------------------------------------------
6) AdSense
--------------------------------------------------
- ads.txt موجود وجاهز.
- كود الإعلانات نفسه مش محطوط في الصفحات، وده مقصود: متحطش كود إعلانات قبل الموافقة.
- فعّل "Google consent message" (CMP) من جوه AdSense، ده مطلوب لزيارات بريطانيا والاتحاد الأوروبي.
- بعد الموافقة، كود الإعلانات بيتحط في مكان واحد بس وهيتوزع على كل الصفحات.

--------------------------------------------------
7) ملفات مهمة
--------------------------------------------------
_redirects   : التحويلات 301 من الصفحات القديمة للجديدة (متلمسهاش)
_headers     : هيدرز أمان وكاش
ads.txt      : pub id
sitemap.xml  : خريطة الموقع (26 رابط)
robots.txt   : مفتوح للكل
404.html     : صفحة الخطأ

أي سؤال: Sales@trendmofinds.com
