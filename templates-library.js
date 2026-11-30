(() => {
  const STORAGE_KEY = "fordev_templates_clean_v1";

  const INITIAL_TEMPLATES = [
    {
      id: "portfolio-full",
      title: "موقع بورتفوليو شخصي كامل",
      category: "Portfolio Website",
      targetSlot: 0,
      brandName: "DOTKING Portfolio",
      primaryColor: "#38bdf8",
      secondaryColor: "#818cf8",
      sections: ["تطوير مواقع الويب", "تطبيقات الهواتف", "تصميم واجهات UI/UX"],
      buildCode: ({ appName, primary, secondary, items }) => `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${appName}</title>
<style>
:root{--p:${primary};--s:${secondary}}
*{box-sizing:border-box}
body{margin:0;background:#080d1a;color:#f8fafc;font-family:system-ui}
header{padding:20px 8%;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #263149}
header a{color:var(--p);text-decoration:none}
.hero{text-align:center;padding:90px 8%}
.hero h1{font-size:clamp(30px,5vw,55px);background:linear-gradient(90deg,var(--p),var(--s));background-clip:text;color:transparent}
.hero p{color:#94a3b8;line-height:2}
.btn{display:inline-block;padding:12px 25px;background:var(--p);color:#07111e;text-decoration:none;border-radius:10px;font-weight:bold}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px;padding:30px 8% 70px}
.card{background:#111b30;padding:25px;border-radius:16px;border:1px solid #263149}
.card h3{color:var(--p)}
.card p{color:#94a3b8}
</style>
</head>
<body>
<header>
<strong>${appName}</strong>
<a href="#services">الأعمال</a>
</header>
<section class="hero">
<h1>مرحباً، أنا مطور ومصمم رقمي</h1>
<p>أحول الأفكار إلى مشاريع رقمية إبداعية تجمع بين التصميم والأداء.</p>
<a href="#services" class="btn">استكشف أعمالي</a>
</section>
<section id="services" class="grid">
${items.map((it) => `<article class="card"><h3>${it}</h3><p>تنفيذ احترافي بأحدث التقنيات.</p></article>`).join("")}
</section>
</body>
</html>`
    },

    {
      id: "ecommerce-full",
      title: "متجر إلكتروني متكامل",
      category: "E-commerce Website",
      targetSlot: 1,
      brandName: "Nova Store",
      primaryColor: "#f59e0b",
      secondaryColor: "#fb7185",
      sections: ["الإلكترونيات", "الأزياء", "الإكسسوارات"],
      buildCode: ({ appName, primary, secondary, items }) => `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${appName}</title>
<style>
:root{--p:${primary};--s:${secondary}}
*{box-sizing:border-box}
body{margin:0;background:#101018;color:white;font-family:system-ui}
header{padding:20px 8%;display:flex;justify-content:space-between;align-items:center;background:#191925}
header strong{color:var(--p)}
.hero{text-align:center;padding:75px 8%;background:linear-gradient(135deg,#252536,#151522)}
.hero h1{font-size:45px}
.hero p{color:#bbb;line-height:2}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px;padding:35px 8%}
.card{background:#20202e;border-radius:15px;padding:22px;text-align:center}
.card h3{color:var(--p)}
.card p{color:#aaa}
.btn{background:var(--p);border:0;padding:12px 20px;border-radius:9px;font-weight:bold;cursor:pointer}
.product{background:linear-gradient(135deg,var(--p),var(--s));height:110px;border-radius:12px;margin-bottom:15px}
</style>
</head>
<body>
<header>
<strong>${appName}</strong>
<span>🛒 السلة: <b id="cart">0</b></span>
</header>
<section class="hero">
<h1>مرحباً بك في ${appName}</h1>
<p>اكتشف منتجاتنا واستمتع بتجربة تسوق مميزة.</p>
</section>
<section class="grid">
${items.map((it) => `<article class="card"><div class="product"></div><h3>${it}</h3><p>منتجات مختارة بجودة عالية.</p><button class="btn add">أضف للسلة</button></article>`).join("")}
</section>
<script>
let count=0;
document.querySelectorAll(".add").forEach(btn=>{
btn.addEventListener("click",()=>{
document.getElementById("cart").textContent=++count;
});
});
</script>
</body>
</html>`
    },

    {
      id: "business-full",
      title: "موقع شركة تقنية",
      category: "Business Website",
      targetSlot: 2,
      brandName: "Nexora Business",
      primaryColor: "#38bdf8",
      secondaryColor: "#34d399",
      sections: ["تطوير البرمجيات", "الاستشارات التقنية", "حلول الأعمال"],
      buildCode: ({ appName, primary, secondary, items }) => `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${appName}</title>
<style>
:root{--p:${primary};--s:${secondary}}
*{box-sizing:border-box}
body{margin:0;background:#080e19;color:white;font-family:system-ui}
header{padding:22px 8%;display:flex;justify-content:space-between;border-bottom:1px solid #263149}
header strong{color:var(--p)}
.hero{padding:100px 8%;background:linear-gradient(120deg,#101d30,#080e19)}
.hero h1{font-size:clamp(30px,5vw,55px)}
.hero p{color:#a1a1aa;line-height:2;max-width:650px}
.btn{display:inline-block;background:var(--p);color:#07111e;padding:12px 24px;border-radius:9px;text-decoration:none;font-weight:bold}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px;padding:50px 8%}
.card{padding:25px;background:#121e30;border-radius:15px;border-bottom:3px solid var(--p)}
.card h3{color:var(--p)}
.card p{color:#aaa;line-height:1.8}
.stats{display:flex;justify-content:space-around;padding:45px 8%;background:#111b2c;text-align:center}
.stats h2{color:var(--p)}
</style>
</head>
<body>
<header><strong>${appName}</strong><span>شركة المستقبل</span></header>
<section class="hero">
<h1>نبني حلولاً تصنع المستقبل</h1>
<p>نقدم خدمات تقنية متطورة تساعد الشركات على النمو والابتكار وتحقيق أهدافها.</p>
<a href="#services" class="btn">اكتشف خدماتنا</a>
</section>
<section id="services" class="grid">
${items.map((it) => `<article class="card"><h3>${it}</h3><p>حلول احترافية مصممة لتلبية احتياجات عملائنا.</p></article>`).join("")}
</section>
<section class="stats">
<div><h2>250+</h2>مشروع</div>
<div><h2>100+</h2>عميل</div>
<div><h2>10+</h2>سنوات خبرة</div>
</section>
</body>
</html>`
    },

    {
      id: "restaurant-full",
      title: "موقع مطعم ومقهى",
      category: "Restaurant Website",
      targetSlot: 3,
      brandName: "Taste House",
      primaryColor: "#fbbf24",
      secondaryColor: "#f97316",
      sections: ["المأكولات الرئيسية", "المشروبات", "الحلويات"],
      buildCode: ({ appName, primary, secondary, items }) => `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${appName}</title>
<style>
:root{--p:${primary};--s:${secondary}}
*{box-sizing:border-box}
body{margin:0;background:#17110d;color:white;font-family:system-ui}
header{padding:22px 8%;display:flex;justify-content:space-between;background:#241810}
header strong{color:var(--p)}
.hero{text-align:center;padding:100px 8%;background:linear-gradient(135deg,#382316,#17110d)}
.hero h1{font-size:clamp(32px,5vw,55px);color:var(--p)}
.hero p{color:#d6c4b5;line-height:2}
.btn{display:inline-block;background:var(--p);color:#241810;padding:12px 24px;border-radius:9px;text-decoration:none;font-weight:bold}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px;padding:45px 8%}
.card{background:#291d16;border-radius:15px;padding:25px;border:1px solid #493326}
.card h3{color:var(--p)}
.card p{color:#c5b5a8}
</style>
</head>
<body>
<header><strong>${appName}</strong><span>أهلاً وسهلاً بكم</span></header>
<section class="hero">
<h1>نكهات تجمعنا</h1>
<p>استمتع بأشهى الأطباق والمشروبات المحضرة بعناية.</p>
<a href="#menu" class="btn">اكتشف القائمة</a>
</section>
<section id="menu" class="grid">
${items.map((it, i) => `<article class="card"><h3>${it}</h3><p>أطباق طازجة ومذاق مميز.</p><strong>${8 + i * 3}$</strong></article>`).join("")}
</section>
</body>
</html>`
    },

    {
      id: "education-full",
      title: "موقع تعليمي ودورات",
      category: "Education Website",
      targetSlot: 4,
      brandName: "LearnHub",
      primaryColor: "#a78bfa",
      secondaryColor: "#38bdf8",
      sections: ["البرمجة", "التصميم", "التسويق الرقمي"],
      buildCode: ({ appName, primary, secondary, items }) => `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${appName}</title>
<style>
:root{--p:${primary};--s:${secondary}}
*{box-sizing:border-box}
body{margin:0;background:#0b1020;color:white;font-family:system-ui}
header{padding:20px 8%;display:flex;justify-content:space-between;border-bottom:1px solid #29334b}
header strong{color:var(--p)}
.hero{padding:90px 8%;background:linear-gradient(120deg,#25204a,#0b1020)}
.hero h1{font-size:clamp(30px,5vw,55px)}
.hero p{color:#bbb;line-height:2}
.btn{display:inline-block;padding:12px 23px;background:var(--p);color:#111827;border-radius:9px;text-decoration:none;font-weight:bold}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px;padding:45px 8%}
.card{background:#171d34;border:1px solid #303b59;padding:25px;border-radius:15px}
.card h3{color:var(--p)}
.card p{color:#aaa;line-height:1.8}
</style>
</head>
<body>
<header><strong>${appName}</strong><span>منصة التعلم والتطوير</span></header>
<section class="hero">
<h1>تعلم مهارات تصنع مستقبلك</h1>
<p>اكتسب المعرفة والمهارات من خلال دورات تعليمية منظمة وعملية.</p>
<a href="#courses" class="btn">استكشف الدورات</a>
</section>
<section id="courses" class="grid">
${items.map((it) => `<article class="card"><h3>${it}</h3><p>تعلم هذا المجال من خلال محتوى عملي ودروس منظمة.</p><a href="#courses" class="btn">عرض الدورة</a></article>`).join("")}
</section>
</body>
</html>`
    },

    {
      id: "agency-full",
      title: "موقع وكالة تصميم وإبداع",
      category: "Creative Agency",
      targetSlot: 5,
      brandName: "Pixel Studio",
      primaryColor: "#e879f9",
      secondaryColor: "#818cf8",
      sections: ["الهوية البصرية", "تصميم المواقع", "إدارة المحتوى"],
      buildCode: ({ appName, primary, secondary, items }) => `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${appName}</title>
<style>
:root{--p:${primary};--s:${secondary}}
*{box-sizing:border-box}
body{margin:0;background:#100d19;color:#fff;font-family:system-ui}
header{padding:22px 8%;display:flex;justify-content:space-between;border-bottom:1px solid #30253c}
header strong{color:var(--p)}
.hero{text-align:center;padding:100px 8%;background:radial-gradient(circle,#35203f,#100d19 70%)}
.hero h1{font-size:clamp(32px,5vw,60px);background:linear-gradient(90deg,var(--p),var(--s));background-clip:text;color:transparent}
.hero p{color:#bbb;line-height:2}
.btn{display:inline-block;padding:12px 25px;background:var(--p);color:#170d20;text-decoration:none;border-radius:10px;font-weight:bold}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px;padding:50px 8%}
.card{padding:25px;background:#20192b;border-radius:17px;border:1px solid #392a48;transition:.3s}
.card:hover{transform:translateY(-7px);border-color:var(--p)}
.card h3{color:var(--p)}
.card p{color:#aaa;line-height:1.8}
.number{font-size:35px;color:var(--s);font-weight:bold}
</style>
</head>
<body>
<header>
<strong>${appName}</strong>
<span>Creative Studio</span>
</header>
<section class="hero">
<div class="number">CREATIVE AGENCY</div>
<h1>نصنع أفكاراً خارج المألوف</h1>
<p>نحول رؤيتك إلى تجارب بصرية ورقمية مميزة.</p>
<a href="#services" class="btn">اكتشف خدماتنا</a>
</section>
<section id="services" class="grid">
${items.map((it, i) => `<article class="card"><div class="number">0${i + 1}</div><h3>${it}</h3><p>حلول إبداعية تساعد علامتك التجارية على التميز.</p></article>`).join("")}
</section>
</body>
</html>`
    },

    {
      id: "blog-full",
      title: "موقع أخبار ومقالات",
      category: "Blog / News Website",
      targetSlot: 6,
      brandName: "Daily Insight",
      primaryColor: "#2dd4bf",
      secondaryColor: "#60a5fa",
      sections: ["التقنية", "الأعمال", "الثقافة"],
      buildCode: ({ appName, primary, secondary, items }) => `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${appName}</title>
<style>
:root{--p:${primary};--s:${secondary}}
*{box-sizing:border-box}
body{margin:0;background:#0b1220;color:white;font-family:system-ui}
header{padding:20px 8%;display:flex;justify-content:space-between;background:#151f32}
header strong{color:var(--p)}
.hero{padding:75px 8%;background:linear-gradient(120deg,#163d46,#0b1220)}
.hero h1{font-size:clamp(30px,5vw,50px)}
.hero p{color:#bbb;line-height:2}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:20px;padding:45px 8%}
.card{background:#172337;border-radius:15px;overflow:hidden;border:1px solid #26364c}
.art{height:140px;background:linear-gradient(135deg,var(--p),var(--s));display:grid;place-items:center;font-size:35px;color:#08131e;font-weight:bold}
.content{padding:22px}
.content small{color:var(--p)}
.content h3{margin:10px 0}
.content p{color:#aaa;line-height:1.8}
.btn{display:inline-block;padding:10px 18px;background:var(--p);color:#07111e;text-decoration:none;border-radius:8px;font-weight:bold}
.newsletter{padding:45px 8%;text-align:center;background:#151f32}
input{padding:12px;border-radius:8px;border:1px solid #39475c;background:#0b1220;color:white;max-width:300px}
</style>
</head>
<body>
<header>
<strong>${appName}</strong>
<span>آخر الأخبار والمقالات</span>
</header>
<section class="hero">
<h1>أفكار جديدة ومعرفة متجددة</h1>
<p>تابع أحدث المقالات والأخبار واكتشف موضوعات تستحق القراءة.</p>
</section>
<section class="grid">
${items.map((it, i) => `<article class="card"><div class="art">0${i + 1}</div><div class="content"><small>قسم المقالات</small><h3>${it}</h3><p>اكتشف أحدث المعلومات والأفكار في هذا المجال.</p><a href="#contact" class="btn">اقرأ المزيد</a></div></article>`).join("")}
</section>
<section class="newsletter" id="contact">
<h2>اشترك في نشرتنا البريدية</h2>
<p>احصل على آخر المقالات والتحديثات.</p>
<form id="subscribe">
<input type="email" placeholder="البريد الإلكتروني" required>
<button class="btn">اشتراك</button>
</form>
<p id="message"></p>
</section>
<script>
document.getElementById("subscribe").addEventListener("submit",function(e){
e.preventDefault();
document.getElementById("message").textContent="تم تسجيل اشتراكك تجريبياً بنجاح.";
this.reset();
});
</script>
</body>
</html>`
    },

    {
      id: "medical-full",
      title: "موقع عيادة طبية",
      category: "Medical Website",
      targetSlot: 7,
      brandName: "Care Clinic",
      primaryColor: "#2dd4bf",
      secondaryColor: "#60a5fa",
      sections: ["الطب العام", "طب الأسنان", "التحاليل الطبية"],
      buildCode: ({ appName, primary, secondary, items }) => `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${appName}</title>
<style>
:root{--p:${primary};--s:${secondary}}
*{box-sizing:border-box}
body{margin:0;background:#f5fbfc;color:#173047;font-family:system-ui}
header{padding:22px 8%;display:flex;justify-content:space-between;align-items:center;background:white;border-bottom:1px solid #e1eeee}
header strong{color:var(--p)}
.hero{padding:85px 8%;background:linear-gradient(120deg,#d9f7f3,#eef8ff)}
.hero h1{font-size:clamp(30px,5vw,52px);color:#16435a}
.hero p{color:#547080;line-height:2;max-width:650px}
.btn{display:inline-block;padding:12px 24px;background:var(--p);color:#062e32;text-decoration:none;border:0;border-radius:9px;font-weight:bold;cursor:pointer}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px;padding:45px 8%}
.card{background:white;padding:25px;border-radius:15px;box-shadow:0 5px 25px #183b4c0c;border:1px solid #e2eeee}
.card h3{color:#168c85}
.card p{color:#718795;line-height:1.8}
.info{padding:45px 8%;text-align:center;background:#e5f7f5}
.info h2{color:#168c85}
</style>
</head>
<body>
<header>
<strong>${appName}</strong>
<span>رعاية صحية موثوقة</span>
</header>
<section class="hero">
<h1>صحتك أولويتنا</h1>
<p>نقدم خدمات صحية متخصصة في بيئة مريحة، مع الاهتمام بجودة الرعاية وراحة المراجعين.</p>
<a href="#appointment" class="btn">احجز موعداً</a>
</section>
<section class="grid">
${items.map((it) => `<article class="card"><h3>${it}</h3><p>خدمات متخصصة واهتمام بجودة الرعاية الصحية.</p></article>`).join("")}
</section>
<section class="info" id="appointment">
<h2>طلب حجز موعد</h2>
<p>أدخل بياناتك وسنتواصل معك لتأكيد الموعد.</p>
<form id="booking">
<input required placeholder="الاسم" style="padding:12px;border:1px solid #ccc;border-radius:8px">
<input required type="tel" placeholder="رقم الهاتف" style="padding:12px;border:1px solid #ccc;border-radius:8px">
<button class="btn">إرسال الطلب</button>
</form>
<p id="message"></p>
</section>
<script>
document.getElementById("booking").addEventListener("submit",function(e){
e.preventDefault();
document.getElementById("message").textContent="تم استلام طلبك تجريبياً. يرجى التواصل مع العيادة لتأكيد الموعد.";
this.reset();
});
</script>
</body>
</html>`
    },

    {
      id: "realestate-full",
      title: "موقع عقارات",
      category: "Real Estate Website",
      targetSlot: 8,
      brandName: "Horizon Estates",
      primaryColor: "#fbbf24",
      secondaryColor: "#a3e635",
      sections: ["شقق سكنية", "فلل ومنازل", "أراضٍ واستثمارات"],
      buildCode: ({ appName, primary, secondary, items }) => `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${appName}</title>
<style>
:root{--p:${primary};--s:${secondary}}
*{box-sizing:border-box}
body{margin:0;background:#101820;color:white;font-family:system-ui}
header{padding:22px 8%;display:flex;justify-content:space-between;background:#1a2833}
header strong{color:var(--p)}
.hero{padding:90px 8%;background:linear-gradient(120deg,#35402f,#101820)}
.hero h1{font-size:clamp(30px,5vw,52px)}
.hero p{color:#c0c8c4;line-height:2}
.btn{display:inline-block;padding:12px 24px;background:var(--p);color:#17200e;text-decoration:none;border-radius:9px;font-weight:bold}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px;padding:45px 8%}
.card{background:#1a2833;border:1px solid #34444e;border-radius:15px;overflow:hidden}
.art{height:150px;background:linear-gradient(135deg,var(--p),var(--s));display:grid;place-items:center;color:#18200e;font-size:32px;font-weight:bold}
.content{padding:22px}
.content h3{color:var(--p)}
.content p{color:#aab5ba;line-height:1.8}
</style>
</head>
<body>
<header>
<strong>${appName}</strong>
<span>عقارات المستقبل</span>
</header>
<section class="hero">
<h1>اعثر على عقارك المثالي</h1>
<p>اكتشف خيارات متنوعة من العقارات السكنية والاستثمارية.</p>
<a href="#properties" class="btn">تصفح العقارات</a>
</section>
<section class="grid" id="properties">
${items.map((it, i) => `<article class="card"><div class="art">0${i + 1}</div><div class="content"><h3>${it}</h3><p>عقارات مختارة بمواصفات متنوعة تناسب احتياجاتك.</p><a href="#contact" class="btn">استفسر الآن</a></div></article>`).join("")}
</section>
<section class="hero" id="contact">
<h2>هل تبحث عن عقار؟</h2>
<p>تواصل معنا لمساعدتك في العثور على الخيار المناسب.</p>
<a href="mailto:info@example.com" class="btn">تواصل معنا</a>
</section>
</body>
</html>`
    },

    {
      id: "landing-full",
      title: "صفحة هبوط احترافية",
      category: "Landing Page",
      targetSlot: 9,
      brandName: "LaunchNow",
      primaryColor: "#38bdf8",
      secondaryColor: "#c084fc",
      sections: ["سهولة الاستخدام", "سرعة الأداء", "دعم متواصل"],
      buildCode: ({ appName, primary, secondary, items }) => `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${appName}</title>
<style>
:root{--p:${primary};--s:${secondary}}
*{box-sizing:border-box}
body{margin:0;background:#080d1b;color:white;font-family:system-ui}
header{padding:22px 8%;display:flex;justify-content:space-between;border-bottom:1px solid #273047}
header strong{color:var(--p)}
.hero{text-align:center;padding:100px 8%;background:radial-gradient(circle at top,#26365d,#080d1b 70%)}
.hero h1{font-size:clamp(32px,5vw,60px);background:linear-gradient(90deg,var(--p),var(--s));background-clip:text;color:transparent}
.hero p{color:#aab4c9;line-height:2;max-width:650px;margin:20px auto}
.btn{display:inline-block;padding:14px 28px;background:var(--p);color:#07111e;text-decoration:none;border-radius:10px;font-weight:bold;border:0;cursor:pointer}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px;padding:50px 8%}
.card{padding:27px;background:#121a2d;border:1px solid #273047;border-radius:16px;text-align:center}
.card h3{color:var(--p)}
.card p{color:#aab4c9;line-height:1.8}
.cta{text-align:center;padding:65px 8%;background:#121a2d}
</style>
</head>
<body>
<header>
<strong>${appName}</strong>
<span>الحل الذي تبحث عنه</span>
</header>
<section class="hero">
<h1>ابدأ رحلتك نحو النجاح</h1>
<p>اكتشف تجربة جديدة تجمع بين البساطة والسرعة والجودة. كل ما تحتاجه للانطلاق في مكان واحد.</p>
<a href="#features" class="btn">اكتشف المميزات</a>
</section>
<section class="grid" id="features">
${items.map((it, i) => `<article class="card"><h2 style="color:var(--s)">0${i + 1}</h2><h3>${it}</h3><p>تجربة متكاملة صممت لتمنحك نتائج أفضل.</p></article>`).join("")}
</section>
<section class="cta" id="contact">
<h2>هل أنت مستعد للبدء؟</h2>
<p>اتخذ خطوتك الأولى اليوم.</p>
<a href="mailto:info@example.com" class="btn">تواصل معنا</a>
</section>
</body>
</html>`
    }
  ];

  function hydrateTemplate(tpl) {
    const appName = tpl.brandName || tpl.title;
    const primary = tpl.primaryColor || "#38bdf8";
    const secondary = tpl.secondaryColor || "#818cf8";
    const items = Array.isArray(tpl.sections) ? tpl.sections : [];
    const code = typeof tpl.buildCode === "function"
      ? tpl.buildCode({ appName, primary, secondary, items })
      : (tpl.code || "");
    return { ...tpl, code };
  }

  let templates = INITIAL_TEMPLATES.map(hydrateTemplate);

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (Array.isArray(saved) && saved.length) {
      templates = saved.map((item) => {
        const base = INITIAL_TEMPLATES.find((t) => t.id === item.id);
        return hydrateTemplate({ ...(base || {}), ...item });
      });
    }
  } catch {}

  function persist() {
    try {
      const serializable = templates.map(({ buildCode, code, ...rest }) => rest);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(serializable));
    } catch {}
  }

  window.ForDevTemplatesLibrary = {
    getAll: () => templates.map(hydrateTemplate),
    search: (q = "") => {
      const term = String(q || "").trim().toLowerCase();
      const list = templates.map(hydrateTemplate);
      if (!term) return list;
      return list.filter((t) =>
        [t.title, t.category, t.brandName, ...(t.sections || [])]
          .filter(Boolean)
          .some((v) => String(v).toLowerCase().includes(term))
      );
    },
    update: (id, patch) => {
      templates = templates.map((t) => (t.id === id ? hydrateTemplate({ ...t, ...patch }) : t));
      persist();
    }
  };
})();
