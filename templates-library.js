(() => {
  const STORAGE_KEY = "fordev_templates_clean_v1";

  const escapeHtml = (value = "") =>
    String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const sanitizeColor = (color, fallback) => {
    const str = String(color || "").trim();
    return /^#[0-9a-fA-F]{3,8}$|^rgba?\([^)]+\)$|^hsla?\([^)]+\)$|^[a-zA-Z-]+$/.test(str)
      ? str
      : fallback;
  };

  const INITIAL_TEMPLATES = [
    {
      id: "portfolio-full",
      title: "موقع بورتفوليو شخصي كامل",
      category: "Portfolio Website",
      extension: "html",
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
<title>${escapeHtml(appName)}</title>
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
<strong>${escapeHtml(appName)}</strong>
<a href="#services">الأعمال</a>
</header>
<section class="hero">
<h1>مرحباً، أنا مطور ومصمم رقمي</h1>
<p>أحول الأفكار إلى مشاريع رقمية إبداعية تجمع بين التصميم والأداء.</p>
<a href="#services" class="btn">استكشف أعمالي</a>
</section>
<section id="services" class="grid">
${items.map((it) => `<article class="card"><h3>${escapeHtml(it)}</h3><p>تنفيذ احترافي بأحدث التقنيات.</p></article>`).join("")}
</section>
</body>
</html>`
    },

    {
      id: "ecommerce-full",
      title: "متجر إلكتروني متكامل",
      category: "E-commerce Website",
      extension: "html",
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
<title>${escapeHtml(appName)}</title>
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
<strong>${escapeHtml(appName)}</strong>
<span>🛒 السلة: <b id="cart">0</b></span>
</header>
<section class="hero">
<h1>مرحباً بك في ${escapeHtml(appName)}</h1>
<p>اكتشف منتجاتنا واستمتع بتجربة تسوق مميزة.</p>
</section>
<section class="grid">
${items.map((it) => `<article class="card"><div class="product"></div><h3>${escapeHtml(it)}</h3><p>منتجات مختارة بجودة عالية.</p><button class="btn add" type="button">أضف للسلة</button></article>`).join("")}
</section>
<script>
let count = 0;
document.querySelectorAll(".add").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.getElementById("cart").textContent = ++count;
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
      extension: "html",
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
<title>${escapeHtml(appName)}</title>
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
<header><strong>${escapeHtml(appName)}</strong><span>شركة المستقبل</span></header>
<section class="hero">
<h1>نبني حلولاً تصنع المستقبل</h1>
<p>نقدم خدمات تقنية متطورة تساعد الشركات على النمو والابتكار وتحقيق أهدافها.</p>
<a href="#services" class="btn">اكتشف خدماتنا</a>
</section>
<section id="services" class="grid">
${items.map((it) => `<article class="card"><h3>${escapeHtml(it)}</h3><p>حلول احترافية مصممة لتلبية احتياجات عملائنا.</p></article>`).join("")}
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
      extension: "html",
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
<title>${escapeHtml(appName)}</title>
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
<header><strong>${escapeHtml(appName)}</strong><span>أهلاً وسهلاً بكم</span></header>
<section class="hero">
<h1>نكهات تجمعنا</h1>
<p>استمتع بأشهى الأطباق والمشروبات المحضرة بعناية.</p>
<a href="#menu" class="btn">اكتشف القائمة</a>
</section>
<section id="menu" class="grid">
${items.map((it, i) => `<article class="card"><h3>${escapeHtml(it)}</h3><p>أطباق طازجة ومذاق مميز.</p><strong>${8 + i * 3}$</strong></article>`).join("")}
</section>
</body>
</html>`
    },

    {
      id: "education-full",
      title: "موقع تعليمي ودورات",
      category: "Education Website",
      extension: "html",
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
<title>${escapeHtml(appName)}</title>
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
<header><strong>${escapeHtml(appName)}</strong><span>منصة التعلم والتطوير</span></header>
<section class="hero">
<h1>تعلم مهارات تصنع مستقبلك</h1>
<p>اكتسب المعرفة والمهارات من خلال دورات تعليمية منظمة وعملية.</p>
<a href="#courses" class="btn">استكشف الدورات</a>
</section>
<section id="courses" class="grid">
${items.map((it) => `<article class="card"><h3>${escapeHtml(it)}</h3><p>تعلم هذا المجال من خلال محتوى عملي ودروس منظمة.</p><a href="#courses" class="btn">عرض الدورة</a></article>`).join("")}
</section>
</body>
</html>`
    },

    {
      id: "agency-full",
      title: "موقع وكالة تصميم وإبداع",
      category: "Creative Agency",
      extension: "html",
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
<title>${escapeHtml(appName)}</title>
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
<strong>${escapeHtml(appName)}</strong>
<span>Creative Studio</span>
</header>
<section class="hero">
<div class="number">CREATIVE AGENCY</div>
<h1>نصنع أفكاراً خارج المألوف</h1>
<p>نحول رؤيتك إلى تجارب بصرية ورقمية مميزة.</p>
<a href="#services" class="btn">اكتشف خدماتنا</a>
</section>
<section id="services" class="grid">
${items.map((it, i) => `<article class="card"><div class="number">0${i + 1}</div><h3>${escapeHtml(it)}</h3><p>حلول إبداعية تساعد علامتك التجارية على التميز.</p></article>`).join("")}
</section>
</body>
</html>`
    },

    {
      id: "blog-full",
      title: "موقع أخبار ومقالات",
      category: "Blog / News Website",
      extension: "html",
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
<title>${escapeHtml(appName)}</title>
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
<strong>${escapeHtml(appName)}</strong>
<span>آخر الأخبار والمقالات</span>
</header>
<section class="hero">
<h1>أفكار جديدة ومعرفة متجددة</h1>
<p>تابع أحدث المقالات والأخبار واكتشف موضوعات تستحق القراءة.</p>
</section>
<section class="grid">
${items.map((it, i) => `<article class="card"><div class="art">0${i + 1}</div><div class="content"><small>قسم المقالات</small><h3>${escapeHtml(it)}</h3><p>اكتشف أحدث المعلومات والأفكار في هذا المجال.</p><a href="#contact" class="btn">اقرأ المزيد</a></div></article>`).join("")}
</section>
<section class="newsletter" id="contact">
<h2>اشترك في نشرتنا البريدية</h2>
<p>احصل على آخر المقالات والتحديثات.</p>
<form id="subscribe">
<input type="email" placeholder="البريد الإلكتروني" required>
<button class="btn" type="submit">اشتراك</button>
</form>
<p id="message"></p>
</section>
<script>
document.getElementById("subscribe").addEventListener("submit", function (e) {
  e.preventDefault();
  document.getElementById("message").textContent = "تم تسجيل اشتراكك تجريبياً بنجاح.";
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
      extension: "html",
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
<title>${escapeHtml(appName)}</title>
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
<strong>${escapeHtml(appName)}</strong>
<span>رعاية صحية موثوقة</span>
</header>
<section class="hero">
<h1>صحتك أولويتنا</h1>
<p>نقدم خدمات صحية متخصصة في بيئة مريحة، مع الاهتمام بجودة الرعاية وراحة المراجعين.</p>
<a href="#appointment" class="btn">احجز موعداً</a>
</section>
<section class="grid">
${items.map((it) => `<article class="card"><h3>${escapeHtml(it)}</h3><p>خدمات متخصصة واهتمام بجودة الرعاية الصحية.</p></article>`).join("")}
</section>
<section class="info" id="appointment">
<h2>طلب حجز موعد</h2>
<p>أدخل بياناتك وسنتواصل معك لتأكيد الموعد.</p>
<form id="booking">
<input required placeholder="الاسم" style="padding:12px;border:1px solid #ccc;border-radius:8px">
<input required type="tel" placeholder="رقم الهاتف" style="padding:12px;border:1px solid #ccc;border-radius:8px">
<button class="btn" type="submit">إرسال الطلب</button>
</form>
<p id="message"></p>
</section>
<script>
document.getElementById("booking").addEventListener("submit", function (e) {
  e.preventDefault();
  document.getElementById("message").textContent = "تم استلام طلبك تجريبياً. يرجى التواصل مع العيادة لتأكيد الموعد.";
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
      extension: "html",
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
<title>${escapeHtml(appName)}</title>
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
<strong>${escapeHtml(appName)}</strong>
<span>عقارات المستقبل</span>
</header>
<section class="hero">
<h1>اعثر على عقارك المثالي</h1>
<p>اكتشف خيارات متنوعة من العقارات السكنية والاستثمارية.</p>
<a href="#properties" class="btn">تصفح العقارات</a>
</section>
<section class="grid" id="properties">
${items.map((it, i) => `<article class="card"><div class="art">0${i + 1}</div><div class="content"><h3>${escapeHtml(it)}</h3><p>عقارات مختارة بمواصفات متنوعة تناسب احتياجاتك.</p><a href="#contact" class="btn">استفسر الآن</a></div></article>`).join("")}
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
      extension: "html",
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
<title>${escapeHtml(appName)}</title>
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
<strong>${escapeHtml(appName)}</strong>
<span>الحل الذي تبحث عنه</span>
</header>
<section class="hero">
<h1>ابدأ رحلتك نحو النجاح</h1>
<p>اكتشف تجربة جديدة تجمع بين البساطة والسرعة والجودة. كل ما تحتاجه للانطلاق في مكان واحد.</p>
<a href="#features" class="btn">اكتشف المميزات</a>
</section>
<section class="grid" id="features">
${items.map((it, i) => `<article class="card"><h2 style="color:var(--s)">0${i + 1}</h2><h3>${escapeHtml(it)}</h3><p>تجربة متكاملة صممت لتمنحك نتائج أفضل.</p></article>`).join("")}
</section>
<section class="cta" id="contact">
<h2>هل أنت مستعد للبدء؟</h2>
<p>اتخذ خطوتك الأولى اليوم.</p>
<a href="mailto:info@example.com" class="btn">تواصل معنا</a>
</section>
</body>
</html>`
    },

    {
      id: "python-login",
      title: "نظام تسجيل الدخول",
      category: "Python",
      language: "python",
      extension: "py",
      targetSlot: "python",
      brandName: "نظام تسجيل الدخول",
      primaryColor: "#2563eb",
      secondaryColor: "#10b981",
      sections: ["التحقق من المستخدم", "كلمة المرور", "الصلاحيات"],
      buildCode: ({ appName }) => `# ${appName} - Python Login System

users = {
    "admin": "1234",
    "user": "pass"
}

def login(username, password):
    if username in users and users[username] == password:
        print("Welcome,", username)
        return True

    print("Invalid username or password")
    return False

username = input("Username: ")
password = input("Password: ")

login(username, password)
`
    },

    {
      id: "python-calculator",
      title: "آلة حاسبة متقدمة",
      category: "Python",
      language: "python",
      extension: "py",
      targetSlot: "python",
      brandName: "آلة حاسبة",
      primaryColor: "#7c3aed",
      secondaryColor: "#06b6d4",
      sections: ["جمع وطرح", "ضرب وقسمة", "معالجة الأخطاء"],
      buildCode: ({ appName }) => `# ${appName} - Python Calculator

def calculator():
    print("1. Addition")
    print("2. Subtraction")
    print("3. Multiplication")
    print("4. Division")

    choice = input("Choose operation: ")

    a = float(input("First number: "))
    b = float(input("Second number: "))

    if choice == "1":
        result = a + b
    elif choice == "2":
        result = a - b
    elif choice == "3":
        result = a * b
    elif choice == "4":
        if b == 0:
            print("Cannot divide by zero")
            return
        result = a / b
    else:
        print("Invalid choice")
        return

    print("Result:", result)

calculator()
`
    },

    {
      id: "php-registration",
      title: "نظام تسجيل المستخدمين",
      category: "PHP",
      language: "php",
      extension: "php",
      targetSlot: "php",
      brandName: "تسجيل المستخدمين",
      primaryColor: "#777bb4",
      secondaryColor: "#263238",
      sections: ["التحقق من البريد", "تشفير كلمة المرور", "نموذج POST"],
      buildCode: ({ appName }) => `<?php
// ${appName} - PHP Registration Template

$errors = [];

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $username = trim($_POST["username"] ?? "");
    $email = trim($_POST["email"] ?? "");
    $password = $_POST["password"] ?? "";

    if ($username === "") {
        $errors[] = "Username is required";
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "Invalid email";
    }

    if (strlen($password) < 8) {
        $errors[] = "Password must be at least 8 characters";
    }

    if (empty($errors)) {
        $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
        echo "Registration successful!";
    }
}
?>

<form method="POST">
    <input name="username" placeholder="Username">
    <input name="email" type="email" placeholder="Email">
    <input name="password" type="password" placeholder="Password">
    <button type="submit">Register</button>
</form>

<?php foreach ($errors as $error): ?>
    <p><?= htmlspecialchars($error, ENT_QUOTES, "UTF-8") ?></p>
<?php endforeach; ?>
`
    },

    {
      id: "java-students",
      title: "إدارة الطلاب",
      category: "Java",
      language: "java",
      extension: "java",
      targetSlot: "java",
      brandName: "إدارة الطلاب",
      primaryColor: "#f89820",
      secondaryColor: "#5382a1",
      sections: ["قائمة الطلاب", "عرض الدرجات", "حساب المعدل"],
      buildCode: ({ appName }) => `// ${appName}
import java.util.ArrayList;

class Student {
    String name;
    double grade;

    Student(String name, double grade) {
        this.name = name;
        this.grade = grade;
    }

    void display() {
        System.out.println(name + " - Grade: " + grade);
    }
}

public class Main {
    public static void main(String[] args) {
        ArrayList<Student> students = new ArrayList<>();

        students.add(new Student("Ahmed", 90));
        students.add(new Student("Ali", 85));

        double total = 0;

        for (Student student : students) {
            student.display();
            total += student.grade;
        }

        double average = total / students.size();
        System.out.println("Average: " + average);
    }
}
`
    },

    {
      id: "cpp-data-manager",
      title: "إدارة البيانات",
      category: "C++",
      language: "cpp",
      extension: "cpp",
      targetSlot: "cpp",
      brandName: "إدارة البيانات",
      primaryColor: "#00599c",
      secondaryColor: "#659ad2",
      sections: ["إضافة عنصر", "عرض القائمة", "قائمة أوامر"],
      buildCode: ({ appName }) => `// ${appName}
#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main() {
    vector<string> names;
    int choice;
    string name;

    do {
        cout << "\\n1. Add Name";
        cout << "\\n2. Show Names";
        cout << "\\n0. Exit";
        cout << "\\nChoose: ";

        cin >> choice;

        if (choice == 1) {
            cout << "Enter name: ";
            cin >> name;
            names.push_back(name);
            cout << "Added successfully!\\n";
        } else if (choice == 2) {
            for (size_t i = 0; i < names.size(); i++) {
                cout << (i + 1) << ". " << names[i] << endl;
            }
        }
    } while (choice != 0);

    return 0;
}
`
    },

    {
      id: "csharp-tasks",
      title: "مدير المهام",
      category: "C#",
      language: "csharp",
      extension: "cs",
      targetSlot: "csharp",
      brandName: "مدير المهام",
      primaryColor: "#68217a",
      secondaryColor: "#9b59b6",
      sections: ["إضافة مهمة", "حالة الإنجاز", "عدد المهام"],
      buildCode: ({ appName }) => `// ${appName}
using System;
using System.Collections.Generic;

class TaskItem {
    public string Name { get; set; }
    public bool IsCompleted { get; set; }

    public TaskItem(string name) {
        Name = name;
        IsCompleted = false;
    }
}

class Program {
    static void Main() {
        List<TaskItem> tasks = new List<TaskItem>();

        tasks.Add(new TaskItem("Learn C#"));
        tasks.Add(new TaskItem("Build a project"));

        foreach (var task in tasks) {
            Console.WriteLine(task.Name + " - " + (task.IsCompleted ? "Done" : "Pending"));
        }

        Console.WriteLine("Total tasks: " + tasks.Count);
    }
}
`
    },

    {
      id: "sql-store",
      title: "قاعدة بيانات متجر",
      category: "SQL",
      language: "sql",
      extension: "sql",
      targetSlot: "sql",
      brandName: "قاعدة بيانات المتجر",
      primaryColor: "#e38b29",
      secondaryColor: "#34495e",
      sections: ["العملاء", "المنتجات", "الطلبات"],
      buildCode: ({ appName }) => `-- ${appName}

CREATE TABLE customers (
    id INTEGER PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE
);

CREATE TABLE products (
    id INTEGER PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    stock INTEGER DEFAULT 0
);

CREATE TABLE orders (
    id INTEGER PRIMARY KEY,
    customer_id INTEGER,
    order_date DATE,
    FOREIGN KEY (customer_id) REFERENCES customers(id)
);

INSERT INTO customers VALUES (1, 'Ahmed', 'ahmed@example.com');
INSERT INTO products VALUES (1, 'Keyboard', 25.50, 10);

SELECT * FROM customers;
SELECT * FROM products;
SELECT name, price FROM products WHERE price > 20;
`
    },

    {
      id: "typescript-users",
      title: "إدارة المستخدمين",
      category: "TypeScript",
      language: "typescript",
      extension: "ts",
      targetSlot: "typescript",
      brandName: "إدارة المستخدمين",
      primaryColor: "#3178c6",
      secondaryColor: "#235a97",
      sections: ["واجهة User", "إضافة وحذف", "البحث بالمعرف"],
      buildCode: ({ appName }) => `// ${appName} - TypeScript User Management

interface User {
    id: number;
    name: string;
    email: string;
    active: boolean;
}

class UserManager {
    private users: User[] = [];

    addUser(user: User): void {
        this.users.push(user);
    }

    getUsers(): User[] {
        return this.users;
    }

    findUser(id: number): User | undefined {
        return this.users.find((user) => user.id === id);
    }

    removeUser(id: number): void {
        this.users = this.users.filter((user) => user.id !== id);
    }
}

const manager = new UserManager();

manager.addUser({
    id: 1,
    name: "Ahmed",
    email: "ahmed@example.com",
    active: true
});

console.log(manager.getUsers());
console.log(manager.findUser(1));
`
    },

    {
      id: "go-rest-api",
      title: "REST API",
      category: "Go",
      language: "go",
      extension: "go",
      targetSlot: "go",
      brandName: "REST API",
      primaryColor: "#00add8",
      secondaryColor: "#007d9c",
      sections: ["نقطة /api/users", "ترميز JSON", "تشغيل الخادم"],
      buildCode: ({ appName }) => `// ${appName}
package main

import (
    "encoding/json"
    "log"
    "net/http"
)

type User struct {
    ID   int    \`json:"id"\`
    Name string \`json:"name"\`
}

func usersHandler(w http.ResponseWriter, r *http.Request) {
    w.Header().Set("Content-Type", "application/json")

    users := []User{
        {ID: 1, Name: "Ahmed"},
        {ID: 2, Name: "Ali"},
    }

    json.NewEncoder(w).Encode(users)
}

func main() {
    http.HandleFunc("/api/users", usersHandler)
    log.Println("Server running on :8080")
    log.Fatal(http.ListenAndServe(":8080", nil))
}
`
    },

    {
      id: "rust-text-tool",
      title: "معالجة النصوص",
      category: "Rust",
      language: "rust",
      extension: "rs",
      targetSlot: "rust",
      brandName: "أداة النصوص",
      primaryColor: "#ce422b",
      secondaryColor: "#8b2e20",
      sections: ["حساب الأحرف", "حساب الكلمات", "تحويل الحالة"],
      buildCode: ({ appName }) => `// ${appName}
use std::io;

fn main() {
    let mut text = String::new();

    println!("Enter your text:");

    io::stdin()
        .read_line(&mut text)
        .expect("Failed to read input");

    let characters = text.trim().chars().count();
    let words = text.split_whitespace().count();
    let uppercase = text.to_uppercase();
    let lowercase = text.to_lowercase();

    println!("Characters: {}", characters);
    println!("Words: {}", words);
    println!("Uppercase: {}", uppercase.trim());
    println!("Lowercase: {}", lowercase.trim());
}
`
    }
  ];

  const compactPatch = (patch = {}) =>
    Object.fromEntries(
      Object.entries(patch || {}).filter(([, val]) => val !== undefined)
    );

  function hydrateTemplate(tpl) {
    const appName = tpl.brandName || tpl.title || "ForDev Template";
    const primary = sanitizeColor(tpl.primaryColor, "#38bdf8");
    const secondary = sanitizeColor(tpl.secondaryColor, "#818cf8");
    const items = Array.isArray(tpl.sections) ? tpl.sections : [];
    const code =
      typeof tpl.buildCode === "function"
        ? tpl.buildCode({ appName, primary, secondary, items })
        : (typeof tpl.code === "string" ? tpl.code : "");

    return {
      ...tpl,
      primaryColor: primary,
      secondaryColor: secondary,
      code
    };
  }

  let templates = INITIAL_TEMPLATES.map(hydrateTemplate);

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const saved = raw ? JSON.parse(raw) : null;
    if (Array.isArray(saved) && saved.length) {
      templates = saved.map((item) => {
        if (!item || typeof item !== "object") return null;
        const base = INITIAL_TEMPLATES.find((t) => t.id === item.id);
        const merged = { ...(base || {}), ...compactPatch(item) };
        if (typeof merged.buildCode !== "function" && typeof item.code === "string") {
          merged.code = item.code;
        }
        return hydrateTemplate(merged);
      }).filter(Boolean);
    }
  } catch (err) {
    console.warn("Failed to load saved templates:", err);
  }

  function persist() {
    try {
      const serializable = templates.map(({ buildCode, code, ...rest }) => rest);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(serializable));
    } catch (err) {
      console.warn("Failed to persist templates:", err);
    }
  }

  window.ForDevTemplatesLibrary = {
    getAll: () => templates.map(hydrateTemplate),
    search: (q = "") => {
      const term = String(q || "").trim().toLowerCase();
      const list = templates.map(hydrateTemplate);
      if (!term) return list;
      return list.filter((t) =>
        [t.title, t.category, t.brandName, t.language, ...(t.sections || [])]
          .filter(Boolean)
          .some((v) => String(v).toLowerCase().includes(term))
      );
    },
    update: (id, patch = {}) => {
      const cleanPatch = compactPatch(patch);
      templates = templates.map((t) =>
        t.id === id ? hydrateTemplate({ ...t, ...cleanPatch }) : t
      );
      persist();
    }
  };
})();
