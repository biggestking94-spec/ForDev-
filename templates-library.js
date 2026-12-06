(() => {
  "use strict";

  const STORAGE_KEY = "fordev_templates_clean_v1";

  // ==========================================
  // 1. صور القوالب (مدمجة بدون روابط)
  // ==========================================

  function svgDataUrl(svgMarkup) {
    return "data:image/svg+xml;utf8," + encodeURIComponent(svgMarkup.trim());
  }

  function makeEmbeddedImage(accent, title, subtitle, mode = 0) {
    const body =
      mode === 0
        ? `<circle cx="450" cy="210" r="145" fill="${accent}" fill-opacity="0.22"/>
           <circle cx="450" cy="210" r="95" fill="none" stroke="${accent}" stroke-width="3" stroke-opacity="0.55"/>
           <rect x="110" y="105" width="240" height="190" rx="22" fill="#131e36" stroke="${accent}" stroke-opacity="0.4" stroke-width="2"/>`
        : mode === 1
        ? `<rect x="120" y="85" width="560" height="250" rx="28" fill="#121c33" stroke="${accent}" stroke-opacity="0.35" stroke-width="2"/>
           <circle cx="235" cy="210" r="72" fill="${accent}" fill-opacity="0.25" stroke="${accent}" stroke-width="2.5"/>
           <rect x="340" y="145" width="275" height="22" rx="11" fill="#f8fafc" fill-opacity="0.8"/>
           <rect x="340" y="185" width="215" height="14" rx="7" fill="${accent}" fill-opacity="0.75"/>
           <rect x="340" y="218" width="245" height="14" rx="7" fill="#94a3b8" fill-opacity="0.4"/>`
        : `<circle cx="400" cy="210" r="130" fill="${accent}" fill-opacity="0.18"/>
           <polygon points="400,82 512,276 288,276" fill="none" stroke="${accent}" stroke-width="3" stroke-opacity="0.65"/>
           <circle cx="400" cy="210" r="46" fill="${accent}" fill-opacity="0.35"/>`;

    return svgDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 420" width="800" height="420">
        <defs>
          <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#0b1020"/>
            <stop offset="60%" stop-color="#111a2e"/>
            <stop offset="100%" stop-color="#080d1a"/>
          </linearGradient>
        </defs>
        <rect width="800" height="420" fill="url(#g)"/>
        ${body}
        <text x="44" y="365" fill="#f8fafc" font-family="Cairo, Arial, sans-serif" font-size="26" font-weight="800">${title}</text>
        <text x="44" y="392" fill="${accent}" font-family="Cairo, Arial, sans-serif" font-size="15" font-weight="700">${subtitle}</text>
      </svg>
    `);
  }

  const IMAGES = {
    portfolio: [
      makeEmbeddedImage("#38bdf8", "بورتفوليو احترافي", "تصميم وتطوير واجهات", 0),
      makeEmbeddedImage("#38bdf8", "مشاريع حديثة", "أداء وتجربة مستخدم", 1),
      makeEmbeddedImage("#38bdf8", "هوية رقمية", "تصميم متجاوب", 2)
    ],

    shop: [
      makeEmbeddedImage("#a78bfa", "متجر إلكتروني", "منتجات مختارة بعناية", 1),
      makeEmbeddedImage("#a78bfa", "مجموعة الموسم", "تسوق سهل وأنيق", 0),
      makeEmbeddedImage("#a78bfa", "عروض مميزة", "جودة وتفاصيل دقيقة", 2)
    ],

    business: [
      makeEmbeddedImage("#34d399", "حلول أعمال", "نمو مستدام للشركات", 0),
      makeEmbeddedImage("#34d399", "إدارة وتخطيط", "تنفيذ منظم واحترافي", 1),
      makeEmbeddedImage("#34d399", "تطوير رقمي", "أدوات عملية للأعمال", 2)
    ],

    restaurant: [
      makeEmbeddedImage("#f59e0b", "طبق مميز", "مكونات طازجة ونكهة غنية", 2),
      makeEmbeddedImage("#f59e0b", "قائمة الطعام", "وصفات مختارة بعناية", 0),
      makeEmbeddedImage("#f59e0b", "تجربة ضيافة", "تقديم أنيق ومتوازن", 1)
    ],

    education: [
      makeEmbeddedImage("#60a5fa", "منصة تعليمية", "مسارات تعلم منظمة", 0),
      makeEmbeddedImage("#60a5fa", "دروس عملية", "تطور مهاراتك خطوة بخطوة", 1),
      makeEmbeddedImage("#60a5fa", "تجربة تعلم مرنة", "محتوى واضح وميسر", 2)
    ],

    agency: [
      makeEmbeddedImage("#f472b6", "وكالة إبداعية", "أفكار تتحول إلى واقع", 1),
      makeEmbeddedImage("#f472b6", "هوية بصرية", "حضور بصري مميز", 0),
      makeEmbeddedImage("#f472b6", "تصميم وتطوير", "تجارب رقمية جذابة", 2)
    ],

    blog: [
      makeEmbeddedImage("#fb923c", "مدونة ومجلة", "مقالات وأفكار متنوعة", 0),
      makeEmbeddedImage("#fb923c", "قراءة ومعرفة", "محتوى تقني وإبداعي", 1),
      makeEmbeddedImage("#fb923c", "رؤى وتجارب", "موضوعات مختارة لك", 2)
    ],

    medical: [
      makeEmbeddedImage("#2dd4bf", "عيادة طبية", "رعاية واهتمام بصحتك", 1),
      makeEmbeddedImage("#2dd4bf", "خدمات واستشارات", "متابعة طبية متكاملة", 0),
      makeEmbeddedImage("#2dd4bf", "فحوصات وإرشادات", "بيئة مريحة وآمنة", 2)
    ],

    realestate: [
      makeEmbeddedImage("#c4a574", "عقارات فاخرة", "تصاميم ومواقع مميزة", 0),
      makeEmbeddedImage("#c4a574", "فلل وشقق سكنية", "مساحات رحبة ومريحة", 1),
      makeEmbeddedImage("#c4a574", "استثمار عقاري", "خيارات مختارة بعناية", 2)
    ],

    landing: [
      makeEmbeddedImage("#818cf8", "صفحة هبوط", "إطلاق واضح وسريع", 0),
      makeEmbeddedImage("#818cf8", "عرض متكامل", "تركيز على رسالتك", 1),
      makeEmbeddedImage("#818cf8", "تصميم متجاوب", "جاهز للنشر والتخصيص", 2)
    ]
  };

  // ==========================================
  // 2. بيانات المواقع العشرة
  // ==========================================

  const SITE_DATA = [

    {
      id: "portfolio-full",
      title: "موقع بورتفوليو شخصي احترافي",
      category: "Portfolio",
      brand: "أحمد المصمم",
      badge: "مصمم ومطور واجهات",
      headline: "أحوّل الأفكار إلى تجارب رقمية مميزة",
      description: "أعمل على تصميم وتطوير مواقع عصرية تجمع بين الجمال وسهولة الاستخدام والأداء.",
      button: "شاهد أعمالي",
      sectionTitle: "أحدث أعمالي",
      sectionDesc: "مجموعة من المشاريع التي نفذتها مؤخراً.",
      aboutTitle: "أهلاً بك في معرض أعمالي",
      aboutText: "أؤمن أن التصميم الجيد ليس مجرد ألوان جميلة، بل تجربة متكاملة تساعد المستخدم على الوصول إلى هدفه بسهولة.",
      accent: "#38bdf8",
      images: IMAGES.portfolio,
      cards: [
        ["تصميم واجهات", "واجهات عصرية ومتجاوبة مع جميع الأجهزة.", "01"],
        ["تطوير المواقع", "تحويل التصاميم إلى مواقع سريعة وعملية.", "02"],
        ["تجربة المستخدم", "تحسين تجربة الاستخدام والتنقل داخل الموقع.", "03"]
      ],
      stats: [["25+", "مشروع"], ["4", "سنوات خبرة"], ["18", "عميل"]]
    },

    {
      id: "ecommerce-full",
      title: "متجر إلكتروني عصري",
      category: "E-Commerce",
      brand: "NOVA STORE",
      badge: "مجموعة المنتجات الجديدة",
      headline: "اكتشف أسلوبك الخاص",
      description: "تسوّق أحدث المنتجات المختارة بعناية، واستمتع بتجربة تسوق سهلة وأنيقة.",
      button: "تصفح المنتجات",
      sectionTitle: "منتجات مختارة",
      sectionDesc: "اكتشف مجموعتنا المميزة لهذا الموسم.",
      aboutTitle: "تجربة تسوق مختلفة",
      aboutText: "متجر تجريبي قابل للتخصيص، يمكنك تغيير المنتجات والأسعار وربطه لاحقاً بنظام دفع حقيقي.",
      accent: "#a78bfa",
      images: IMAGES.shop,
      cards: [
        ["حذاء رياضي", "تصميم مريح ومناسب للاستخدام اليومي.", "39$"],
        ["ساعة أنيقة", "ساعة بتصميم بسيط وعصري.", "59$"],
        ["حقيبة عصرية", "حقيبة عملية بتفاصيل أنيقة.", "45$"]
      ],
      stats: [["120+", "منتج"], ["24/7", "دعم"], ["100%", "تجربة سهلة"]]
    },

    {
      id: "business-full",
      title: "موقع شركة احترافي",
      category: "Business",
      brand: "NEXT BUSINESS",
      badge: "حلول أعمال متكاملة",
      headline: "نساعد أعمالك على النمو",
      description: "نقدم حلولاً عملية تساعد الشركات على تطوير أعمالها وتحقيق أهدافها.",
      button: "اكتشف خدماتنا",
      sectionTitle: "خدماتنا",
      sectionDesc: "حلول مصممة لتناسب احتياجات مشروعك.",
      aboutTitle: "شريكك في النجاح",
      aboutText: "نعمل على تقديم حلول احترافية تجمع بين التخطيط والتنفيذ والتطوير المستمر.",
      accent: "#34d399",
      images: IMAGES.business,
      cards: [
        ["استشارات الأعمال", "نساعدك على اتخاذ قرارات أكثر وضوحاً.", "01"],
        ["إدارة المشاريع", "تنظيم مراحل العمل ومتابعة الإنجاز.", "02"],
        ["التطوير الرقمي", "حلول رقمية تدعم نمو نشاطك التجاري.", "03"]
      ],
      stats: [["80+", "مشروع"], ["35", "شريك"], ["8", "سنوات خبرة"]]
    },

    {
      id: "restaurant-full",
      title: "موقع مطعم مع صور أطباق متحركة",
      category: "Restaurant",
      brand: "TASTE HOUSE",
      badge: "نكهات تستحق التجربة",
      headline: "كل طبق له حكاية",
      description: "اكتشف قائمة طعامنا واستمتع بأطباق محضّرة بعناية ومكونات مختارة.",
      button: "استكشف القائمة",
      sectionTitle: "قائمة الطعام",
      sectionDesc: "أطباقنا المميزة التي نحب تقديمها لك.",
      aboutTitle: "الطعم يبدأ من التفاصيل",
      aboutText: "نختار المكونات بعناية ونقدم أطباقاً تجمع بين المذاق الرائع وطريقة التقديم الجميلة.",
      accent: "#f59e0b",
      images: IMAGES.restaurant,
      spinImage: true,
      cards: [
        ["طبق السلطة الطازجة", "مكونات طازجة مع صلصة خاصة.", "8$"],
        ["بيتزا إيطالية", "عجينة مخبوزة مع الجبن والمكونات الطازجة.", "12$"],
        ["طبق صحي", "وجبة متوازنة بمكونات طبيعية.", "10$"]
      ],
      stats: [["15+", "طبق مميز"], ["4.9", "تقييم العملاء"], ["7", "أيام العمل"]]
    },

    {
      id: "education-full",
      title: "منصة تعليمية حديثة",
      category: "Education",
      brand: "LEARN ACADEMY",
      badge: "ابدأ رحلة التعلم",
      headline: "تعلم مهارة جديدة كل يوم",
      description: "اكتشف الدورات التعليمية وطور مهاراتك من خلال محتوى منظم وتجربة تعلم مرنة.",
      button: "استكشف الدورات",
      sectionTitle: "المسارات التعليمية",
      sectionDesc: "اختر المجال الذي تريد تطوير مهاراتك فيه.",
      aboutTitle: "التعلم يفتح لك آفاقاً جديدة",
      aboutText: "نوفر تجربة تعليمية منظمة تساعد المتعلمين على اكتساب المعرفة والتقدم خطوة بخطوة.",
      accent: "#60a5fa",
      images: IMAGES.education,
      cards: [
        ["تطوير الويب", "تعلم HTML وCSS وJavaScript.", "12 درساً"],
        ["البرمجة", "ابدأ بتعلم أساسيات البرمجة والتفكير المنطقي.", "18 درساً"],
        ["التصميم", "تعرف على مبادئ التصميم وتجربة المستخدم.", "10 دروس"]
      ],
      stats: [["50+", "دورة"], ["2K+", "متعلم"], ["20+", "مدرب"]]
    },

    {
      id: "agency-full",
      title: "موقع وكالة إبداعية",
      category: "Creative Agency",
      brand: "CREATIVE LAB",
      badge: "نصنع الأفكار",
      headline: "إبداع يحوّل رؤيتك إلى واقع",
      description: "نصمم تجارب رقمية وهوية بصرية تساعد علامتك التجارية على التميز.",
      button: "اكتشف أعمالنا",
      sectionTitle: "ماذا نقدم؟",
      sectionDesc: "مجموعة من الخدمات الإبداعية المتكاملة.",
      aboutTitle: "نؤمن بقوة الأفكار",
      aboutText: "نجمع بين الإبداع والتقنية لنقدم حلولاً بصرية ورقمية تترك انطباعاً واضحاً.",
      accent: "#f472b6",
      images: IMAGES.agency,
      cards: [
        ["الهوية البصرية", "تصميم هوية تعكس شخصية علامتك التجارية.", "01"],
        ["تصميم المواقع", "تجارب رقمية جميلة وسهلة الاستخدام.", "02"],
        ["التسويق الإبداعي", "أفكار تساعد على إيصال رسالتك.", "03"]
      ],
      stats: [["40+", "مشروع إبداعي"], ["12", "عضو فريق"], ["6", "سنوات خبرة"]]
    },

    {
      id: "blog-full",
      title: "مدونة ومجلة إلكترونية",
      category: "Blog",
      brand: "THE DAILY",
      badge: "أفكار تستحق القراءة",
      headline: "اكتشف عالماً من المعرفة",
      description: "مقالات وأفكار وتجارب متنوعة في التقنية والتصميم والإبداع.",
      button: "اقرأ المقالات",
      sectionTitle: "أحدث المقالات",
      sectionDesc: "مجموعة من الموضوعات المختارة لك.",
      aboutTitle: "الكلمة تصنع فرقاً",
      aboutText: "مساحة لمشاركة المعرفة والأفكار والتجارب بطريقة واضحة وممتعة.",
      accent: "#fb923c",
      images: IMAGES.blog,
      cards: [
        ["كيف تبدأ في البرمجة؟", "خطوات عملية تساعدك على دخول عالم البرمجة.", "5 دقائق"],
        ["قوة التصميم البسيط", "لماذا تنجح التصاميم الواضحة والبسيطة؟", "4 دقائق"],
        ["الإبداع والتطوير", "كيف تحول الفكرة الصغيرة إلى مشروع؟", "7 دقائق"]
      ],
      stats: [["120+", "مقال"], ["15K", "قارئ"], ["8", "تصنيفات"]]
    },

    {
      id: "medical-full",
      title: "موقع عيادة طبية",
      category: "Medical",
      brand: "CARE CLINIC",
      badge: "رعايتك أولويتنا",
      headline: "صحتك تستحق الأفضل",
      description: "تعرف على خدمات العيادة والفريق الطبي ومعلومات التواصل.",
      button: "تعرف على خدماتنا",
      sectionTitle: "خدماتنا الطبية",
      sectionDesc: "مجموعة من الخدمات المصممة للاهتمام بصحتك.",
      aboutTitle: "رعاية واهتمام",
      aboutText: "نقدم نموذجاً تعريفياً لعيادة طبية يمكن تخصيصه وإضافة بيانات الأطباء ومواعيد العمل إليه.",
      accent: "#2dd4bf",
      images: IMAGES.medical,
      cards: [
        ["الطب العام", "متابعة الحالة الصحية والفحوصات الأولية.", "01"],
        ["الاستشارات", "معلومات وإرشادات صحية من المختصين.", "02"],
        ["الفحوصات", "خدمات فحص ومتابعة صحية متنوعة.", "03"]
      ],
      stats: [["10+", "أطباء"], ["15", "سنة خبرة"], ["6", "أيام عمل"]]
    },

    {
      id: "realestate-full",
      title: "موقع عقارات فاخر",
      category: "Real Estate",
      brand: "LUXE ESTATE",
      badge: "عقارات مختارة بعناية",
      headline: "اعثر على منزلك القادم",
      description: "اكتشف مجموعة من العقارات والمساحات السكنية بتصاميم ومواقع مميزة.",
      button: "استكشف العقارات",
      sectionTitle: "عقارات مميزة",
      sectionDesc: "مجموعة من العقارات المعروضة في موقعنا التجريبي.",
      aboutTitle: "مساحتك تبدأ من هنا",
      aboutText: "واجهة عقارية أنيقة لعرض المنازل والشقق والمشاريع، مع إمكانية ربطها لاحقاً بقاعدة بيانات.",
      accent: "#c4a574",
      images: IMAGES.realestate,
      cards: [
        ["فيلا عصرية", "تصميم واسع مع حديقة ومساحات مضيئة.", "250,000$"],
        ["شقة فاخرة", "شقة بتصميم حديث وإطلالة جميلة.", "120,000$"],
        ["منزل عائلي", "مساحات مريحة مناسبة للعائلة.", "180,000$"]
      ],
      stats: [["35+", "عقار"], ["12", "منطقة"], ["24/7", "استفسارات"]]
    },

    {
      id: "landing-full",
      title: "صفحة هبوط تسويقية",
      category: "Landing Page",
      brand: "LAUNCH NOW",
      badge: "مشروعك يستحق الانطلاق",
      headline: "ابدأ مشروعك الرقمي بثقة",
      description: "صفحة هبوط عصرية لعرض منتج أو خدمة مع دعوة واضحة لاتخاذ الإجراء.",
      button: "ابدأ الآن",
      sectionTitle: "لماذا تختارنا؟",
      sectionDesc: "كل ما تحتاجه لتقديم فكرتك بطريقة واضحة.",
      aboutTitle: "فكرتك تستحق الظهور",
      aboutText: "قالب تسويقي قابل للتعديل لعرض التطبيقات والخدمات والمنتجات والمشاريع الجديدة.",
      accent: "#818cf8",
      images: IMAGES.landing,
      cards: [
        ["تصميم مميز", "واجهة جذابة تركز على رسالتك الأساسية.", "01"],
        ["سرعة وأداء", "بنية خفيفة وتجربة تصفح سلسة.", "02"],
        ["متوافق مع الهاتف", "تصميم يستجيب لمختلف أحجام الشاشات.", "03"]
      ],
      stats: [["3x", "وضوح أكبر"], ["100%", "تصميم متجاوب"], ["24/7", "متاح"]]
    }

  ];

  // ==========================================
  // 3. إنشاء HTML لكل موقع
  // ==========================================

  function buildSite(data) {
    const cardsHTML = data.cards.map((card, index) => `
      <article class="feature-card reveal" style="--delay:${index * 100}ms">
        <div class="card-image-wrap">
          <img
            src="${data.images[index]}"
            alt="${card[0]}"
            loading="lazy"
            class="card-image"
          >
          <span class="card-number">${String(index + 1).padStart(2, "0")}</span>
        </div>
        <div class="card-content">
          <h3>${card[0]}</h3>
          <p>${card[1]}</p>
          <div class="card-bottom">
            <span>${card[2]}</span>
            <span class="card-arrow">←</span>
          </div>
        </div>
      </article>
    `).join("");

    const statsHTML = data.stats.map(item => `
      <div class="stat-item reveal">
        <strong>${item[0]}</strong>
        <span>${item[1]}</span>
      </div>
    `).join("");

    const script = `
(function () {
  "use strict";

  const root = document.documentElement;
  const progress = document.querySelector(".scroll-progress");
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");

  // القائمة المتنقلة
  if (menuButton && nav) {
    menuButton.addEventListener("click", function () {
      nav.classList.toggle("nav-open");
      menuButton.classList.toggle("active");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("nav-open");
        menuButton.classList.remove("active");
      });
    });
  }

  // شريط تقدم التمرير
  function updateProgress() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const amount = scrollable > 0 ? window.scrollY / scrollable : 0;
    if (progress) {
      progress.style.transform = "scaleX(" + amount + ")";
    }
  }

  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // ظهور العناصر أثناء التمرير
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    });

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("visible");
    });
  }

  // دوران صورة الطبق أو الصورة الرئيسية مع التمرير
  const spinImage = document.querySelector(".spin-on-scroll");

  function updateSpin() {
    if (!spinImage) return;

    const rect = spinImage.getBoundingClientRect();
    const center = window.innerHeight * 0.55;
    const distance = (rect.top + rect.height / 2) - center;
    const rotation = Math.max(-18, Math.min(18, -distance * 0.035));

    spinImage.style.transform =
      "rotate(" + rotation + "deg) scale(" +
      (1 + Math.max(0, 0.04 - Math.abs(distance) * 0.00004)) + ")";
  }

  window.addEventListener("scroll", updateSpin, { passive: true });
  updateSpin();

  // تأثير حركة خفيفة للصورة الرئيسية
  const heroImage = document.querySelector(".hero-image");

  function updateParallax() {
    if (!heroImage || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const y = Math.min(window.scrollY * 0.08, 45);
    heroImage.style.setProperty("--parallax-y", y + "px");
  }

  window.addEventListener("scroll", updateParallax, { passive: true });

  // تأثير إضاءة البطاقات
  document.querySelectorAll(".feature-card").forEach(function (card) {
    card.addEventListener("pointermove", function (event) {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      card.style.setProperty("--mouse-x", x + "px");
      card.style.setProperty("--mouse-y", y + "px");
    });
  });

  // نموذج تجريبي
  const form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      alert("تم استلام طلبك التجريبي. اربط النموذج بخادم لاستقبال البيانات فعلياً.");
      form.reset();
    });
  }

  // السنة الحالية
  const year = document.querySelector(".current-year");
  if (year) year.textContent = new Date().getFullYear();

})();
`;

    const scriptTag = "<scr" + "ipt>" + script + "</scr" + "ipt>";

    return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#0b1020">
<meta name="description" content="${data.description}">
<title>${data.brand} | ${data.title}</title>

<style>
:root {
  --accent: ${data.accent};
  --bg: #0b1020;
  --surface: #111a2e;
  --surface-2: #172238;
  --text: #f8fafc;
  --muted: #a7b2c5;
  --border: rgba(255,255,255,.09);
  --radius: 24px;
  --container: 1160px;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 90px;
}

body {
  font-family: "Cairo", system-ui, -apple-system, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.8;
  overflow-x: hidden;
}

a {
  color: inherit;
  text-decoration: none;
}

button, input, textarea {
  font: inherit;
}

img {
  display: block;
  max-width: 100%;
}

.container {
  width: min(var(--container), calc(100% - 40px));
  margin-inline: auto;
}

.scroll-progress {
  position: fixed;
  z-index: 9999;
  top: 0;
  right: 0;
  width: 100%;
  height: 3px;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: right;
}

.site-header {
  position: sticky;
  top: 0;
  z-index: 1000;
  background: rgba(11,16,32,.82);
  backdrop-filter: blur(18px);
  border-bottom: 1px solid var(--border);
}

.navbar {
  min-height: 76px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.logo {
  font-size: 21px;
  font-weight: 900;
  letter-spacing: -.5px;
}

.logo span {
  color: var(--accent);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 28px;
  color: var(--muted);
  font-size: 14px;
}

.nav-links a {
  transition: color .25s ease;
}

.nav-links a:hover {
  color: var(--accent);
}

.nav-cta, .main-button {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  padding: 12px 23px;
  border-radius: 999px;
  background: var(--accent);
  color: #08111d;
  font-weight: 800;
  transition: transform .25s ease, box-shadow .25s ease;
}

.nav-cta:hover, .main-button:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 35px color-mix(in srgb, var(--accent) 28%, transparent);
}

.menu-toggle {
  display: none;
  width: 44px;
  height: 44px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: white;
  border-radius: 12px;
  font-size: 22px;
  cursor: pointer;
}

.hero {
  position: relative;
  min-height: 690px;
  display: grid;
  grid-template-columns: 1.05fr .95fr;
  align-items: center;
  gap: 65px;
  padding-block: 90px;
}

.hero::before {
  content: "";
  position: absolute;
  width: 420px;
  height: 420px;
  border-radius: 50%;
  background: var(--accent);
  opacity: .10;
  filter: blur(110px);
  top: 10%;
  right: -180px;
  pointer-events: none;
}

.hero-content {
  position: relative;
  z-index: 2;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--accent);
  font-weight: 800;
  font-size: 14px;
  margin-bottom: 20px;
}

.eyebrow::before {
  content: "";
  width: 25px;
  height: 2px;
  background: currentColor;
}

.hero h1 {
  font-size: clamp(38px, 5.2vw, 68px);
  line-height: 1.35;
  font-weight: 900;
  letter-spacing: -2px;
  max-width: 680px;
}

.hero h1 span {
  color: var(--accent);
}

.hero-description {
  max-width: 550px;
  margin-top: 22px;
  color: var(--muted);
  font-size: 17px;
  line-height: 2;
}

.hero-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
  margin-top: 32px;
}

.secondary-button {
  display: inline-flex;
  padding: 11px 22px;
  border: 1px solid var(--border);
  border-radius: 999px;
  color: var(--text);
  transition: background .25s ease;
}

.secondary-button:hover {
  background: var(--surface-2);
}

.hero-visual {
  position: relative;
  min-width: 0;
}

.hero-image-frame {
  position: relative;
  padding: 12px;
  border-radius: 34px;
  background: linear-gradient(145deg, rgba(255,255,255,.18), rgba(255,255,255,.02));
  border: 1px solid var(--border);
  transform: translateY(var(--parallax-y, 0px));
}

.hero-image {
  width: 100%;
  height: 440px;
  object-fit: cover;
  border-radius: 25px;
  box-shadow: 0 30px 80px rgba(0,0,0,.35);
  transition: transform .18s ease-out;
}

.floating-label {
  position: absolute;
  bottom: 35px;
  right: -25px;
  padding: 14px 20px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  box-shadow: 0 15px 45px rgba(0,0,0,.3);
  font-size: 13px;
  color: var(--muted);
}

.floating-label strong {
  display: block;
  color: var(--text);
  font-size: 17px;
}

.section {
  padding-block: 100px;
}

.section-heading {
  max-width: 680px;
  margin-bottom: 42px;
}

.section-heading .eyebrow {
  margin-bottom: 12px;
}

.section-heading h2 {
  font-size: clamp(30px, 4vw, 46px);
  line-height: 1.4;
  font-weight: 900;
}

.section-heading p {
  margin-top: 12px;
  color: var(--muted);
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.feature-card {
  position: relative;
  overflow: hidden;
  border-radius: var(--radius);
  background: var(--surface);
  border: 1px solid var(--border);
  transition: transform .35s ease, border-color .35s ease, box-shadow .35s ease;
}

.feature-card::after {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  pointer-events: none;
  background: radial-gradient(
    350px circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
    color-mix(in srgb, var(--accent) 13%, transparent),
    transparent 70%
  );
  transition: opacity .3s ease;
}

.feature-card:hover {
  transform: translateY(-9px);
  border-color: color-mix(in srgb, var(--accent) 55%, transparent);
  box-shadow: 0 24px 55px rgba(0,0,0,.24);
}

.feature-card:hover::after {
  opacity: 1;
}

.card-image-wrap {
  position: relative;
  height: 230px;
  overflow: hidden;
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .65s cubic-bezier(.2,.8,.2,1);
}

.feature-card:hover .card-image {
  transform: scale(1.09);
}

.card-number {
  position: absolute;
  top: 15px;
  right: 15px;
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: rgba(11,16,32,.78);
  color: var(--accent);
  font-weight: 900;
  backdrop-filter: blur(8px);
}

.card-content {
  position: relative;
  z-index: 1;
  padding: 23px;
}

.card-content h3 {
  font-size: 19px;
  font-weight: 800;
}

.card-content p {
  min-height: 55px;
  margin-top: 8px;
  color: var(--muted);
  font-size: 14px;
}

.card-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 22px;
  color: var(--accent);
  font-weight: 800;
}

.card-arrow {
  font-size: 22px;
  transition: transform .25s ease;
}

.feature-card:hover .card-arrow {
  transform: translateX(-6px);
}

.stats-section {
  padding-block: 55px;
  background: var(--surface);
  border-block: 1px solid var(--border);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
}

.stat-item {
  text-align: center;
}

.stat-item strong {
  display: block;
  color: var(--accent);
  font-size: clamp(30px, 4vw, 43px);
  font-weight: 900;
  line-height: 1.4;
}

.stat-item span {
  color: var(--muted);
  font-size: 14px;
}

.about-layout {
  display: grid;
  grid-template-columns: .9fr 1.1fr;
  align-items: center;
  gap: 65px;
}

.about-image {
  height: 390px;
  width: 100%;
  object-fit: cover;
  border-radius: 28px;
  border: 1px solid var(--border);
}

.about-content h2 {
  font-size: clamp(29px, 4vw, 43px);
  line-height: 1.5;
  font-weight: 900;
}

.about-content p {
  color: var(--muted);
  margin-top: 18px;
  line-height: 2.1;
}

.about-content .main-button {
  margin-top: 25px;
}

.contact-section {
  padding-block: 85px;
}

.contact-box {
  position: relative;
  overflow: hidden;
  padding: 55px;
  border-radius: 32px;
  background: linear-gradient(120deg, var(--surface-2), var(--surface));
  border: 1px solid var(--border);
  text-align: center;
}

.contact-box::before {
  content: "";
  position: absolute;
  width: 300px;
  height: 300px;
  background: var(--accent);
  opacity: .12;
  filter: blur(90px);
  left: -100px;
  top: -130px;
}

.contact-box h2 {
  position: relative;
  font-size: clamp(27px, 4vw, 42px);
  font-weight: 900;
}

.contact-box p {
  position: relative;
  max-width: 600px;
  margin: 12px auto 25px;
  color: var(--muted);
}

.contact-form {
  position: relative;
  display: flex;
  gap: 10px;
  max-width: 550px;
  margin: 25px auto 0;
}

.contact-form input {
  flex: 1;
  min-width: 0;
  padding: 13px 17px;
  border: 1px solid var(--border);
  outline: none;
  border-radius: 13px;
  color: white;
  background: rgba(0,0,0,.2);
}

.contact-form input:focus {
  border-color: var(--accent);
}

.contact-form button {
  border: 0;
  cursor: pointer;
  padding: 12px 20px;
}

.site-footer {
  padding-block: 28px;
  border-top: 1px solid var(--border);
  color: var(--muted);
  font-size: 13px;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
}

.footer-brand {
  color: var(--text);
  font-weight: 900;
}

.reveal {
  opacity: 0;
  transform: translateY(35px);
  transition:
    opacity .7s ease,
    transform .7s cubic-bezier(.2,.7,.2,1);
  transition-delay: var(--delay, 0ms);
}

.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

@media (max-width: 900px) {
  .hero {
    grid-template-columns: 1fr 1fr;
    gap: 30px;
  }

  .hero-image {
    height: 360px;
  }

  .features-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .about-layout {
    gap: 35px;
  }
}

@media (max-width: 680px) {
  .container {
    width: min(100% - 30px, var(--container));
  }

  .navbar {
    min-height: 68px;
  }

  .menu-toggle {
    display: block;
  }

  .nav-cta {
    display: none;
  }

  .nav-links {
    position: absolute;
    top: 68px;
    right: 15px;
    left: 15px;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding: 10px;
    border: 1px solid var(--border);
    border-radius: 17px;
    background: #111a2e;
    opacity: 0;
    visibility: hidden;
    transform: translateY(-10px);
    transition: .25s ease;
  }

  .nav-links.nav-open {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }

  .nav-links a {
    padding: 12px;
    border-radius: 9px;
  }

  .nav-links a:hover {
    background: var(--surface-2);
  }

  .hero {
    min-height: auto;
    grid-template-columns: 1fr;
    padding-block: 65px;
    gap: 42px;
  }

  .hero h1 {
    letter-spacing: -1px;
  }

  .hero-description {
    font-size: 15px;
  }

  .hero-image {
    height: 310px;
  }

  .floating-label {
    right: 10px;
    bottom: 15px;
  }

  .section {
    padding-block: 70px;
  }

  .features-grid {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .card-image-wrap {
    height: 220px;
  }

  .stats-grid {
    gap: 10px;
  }

  .stat-item strong {
    font-size: 27px;
  }

  .stat-item span {
    font-size: 12px;
  }

  .about-layout {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .about-image {
    height: 280px;
  }

  .contact-box {
    padding: 35px 20px;
  }

  .contact-form {
    flex-direction: column;
  }

  .contact-form button {
    width: 100%;
  }

  .footer-content {
    justify-content: center;
    text-align: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
  }

  .reveal {
    opacity: 1;
    transform: none;
  }
}
</style>
</head>

<body>
<div class="scroll-progress"></div>

<header class="site-header">
  <div class="container navbar">
    <a class="logo" href="#home">${data.brand.split(" ")[0]}<span>.</span></a>

    <nav class="nav-links">
      <a href="#home">الرئيسية</a>
      <a href="#services">${data.sectionTitle}</a>
      <a href="#about">من نحن</a>
      <a href="#contact">تواصل معنا</a>
    </nav>

    <a href="#contact" class="nav-cta">ابدأ الآن ↗</a>
    <button class="menu-toggle" aria-label="فتح القائمة">☰</button>
  </div>
</header>

<main>
  <section class="container hero" id="home">
    <div class="hero-content reveal">
      <div class="eyebrow">${data.badge}</div>
      <h1>${data.headline}</h1>
      <p class="hero-description">${data.description}</p>

      <div class="hero-actions">
        <a href="#services" class="main-button">${data.button} <span>←</span></a>
        <a href="#about" class="secondary-button">اكتشف المزيد</a>
      </div>
    </div>

    <div class="hero-visual reveal">
      <div class="hero-image-frame">
        <img
          class="hero-image ${data.spinImage ? "spin-on-scroll" : ""}"
          src="${data.images[0]}"
          alt="${data.title}"
          fetchpriority="high"
        >
      </div>
      <div class="floating-label">
        <strong>${data.brand}</strong>
        ${data.badge}
      </div>
    </div>
  </section>

  <section class="section container" id="services">
    <div class="section-heading reveal">
      <div class="eyebrow">اكتشف المزيد</div>
      <h2>${data.sectionTitle}</h2>
      <p>${data.sectionDesc}</p>
    </div>

    <div class="features-grid">
      ${cardsHTML}
    </div>
  </section>

  <section class="stats-section">
    <div class="container stats-grid">
      ${statsHTML}
    </div>
  </section>

  <section class="section container" id="about">
    <div class="about-layout">
      <div class="reveal">
        <img
          class="about-image"
          src="${data.images[1]}"
          alt="${data.aboutTitle}"
          loading="lazy"
        >
      </div>

      <div class="about-content reveal">
        <div class="eyebrow">قصتنا</div>
        <h2>${data.aboutTitle}</h2>
        <p>${data.aboutText}</p>
        <a href="#contact" class="main-button">تواصل معنا ←</a>
      </div>
    </div>
  </section>

  <section class="contact-section container" id="contact">
    <div class="contact-box reveal">
      <div class="eyebrow">نحن هنا لمساعدتك</div>
      <h2>هل أنت مستعد للخطوة التالية؟</h2>
      <p>اترك بريدك الإلكتروني في النموذج التجريبي أو تواصل معنا لمعرفة المزيد.</p>

      <form class="contact-form">
        <input type="email" placeholder="بريدك الإلكتروني" required>
        <button type="submit" class="main-button">إرسال الطلب ←</button>
      </form>
    </div>
  </section>
</main>

<footer class="site-footer">
  <div class="container footer-content">
    <div class="footer-brand">${data.brand}</div>
    <div>جميع الحقوق محفوظة © <span class="current-year"></span></div>
    <div>تم التصميم باستخدام ForDev Editor</div>
  </div>
</footer>

${scriptTag}
</body>
</html>`;
  }

  // ==========================================
  // 4. تحويل البيانات إلى قوالب ForDev
  // ==========================================

  const INITIAL_TEMPLATES = SITE_DATA.map(site => ({
    id: site.id,
    title: site.title,
    category: site.category,
    language: "html",
    extension: "html",
    keywords: [
      site.category,
      site.brand,
      "موقع كامل",
      "HTML",
      "CSS",
      "JavaScript",
      "صور",
      "حركات",
      "انيميشن",
      "responsive",
      "scroll",
      "تأثيرات بصرية"
    ].join(" "),
    description: site.description,
    buildCode: function () {
      return buildSite(site);
    }
  }));

  // ==========================================
  // 5. التخزين المحلي والترطيب
  // ==========================================

  function readStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.warn("ForDev Templates: storage read error", error);
      return [];
    }
  }

  function persist(templates) {
    try {
      const serializable = templates.map(template => {
        const copy = { ...template };
        delete copy.buildCode;
        delete copy.code;
        return copy;
      });

      localStorage.setItem(STORAGE_KEY, JSON.stringify(serializable));
      return true;
    } catch (error) {
      console.warn("ForDev Templates: storage save error", error);
      return false;
    }
  }

  function hydrateTemplate(saved) {
    const base = INITIAL_TEMPLATES.find(item => item.id === saved.id);

    if (!base) {
      return saved;
    }

    return {
      ...base,
      ...saved,
      buildCode: base.buildCode
    };
  }

  let templates = INITIAL_TEMPLATES.map(item => ({ ...item }));

  const savedTemplates = readStorage();

  if (savedTemplates.length) {
    templates = INITIAL_TEMPLATES.map(base => {
      const saved = savedTemplates.find(item => item.id === base.id);
      return saved ? hydrateTemplate(saved) : { ...base };
    });

    savedTemplates.forEach(saved => {
      const exists = templates.some(item => item.id === saved.id);
      if (!exists) templates.push(saved);
    });
  }

  // ==========================================
  // 6. واجهة المكتبة العامة
  // ==========================================

  const API = {

    getAll() {
      return templates.map(item => ({ ...item }));
    },

    getById(id) {
      const item = templates.find(template => template.id === id);
      return item ? { ...item } : null;
    },

    search(query) {
      const q = String(query || "").trim().toLowerCase();

      if (!q) return this.getAll();

      return templates.filter(item => {
        const searchable = [
          item.id,
          item.title,
          item.category,
          item.keywords,
          item.description
        ].join(" ").toLowerCase();

        return searchable.includes(q);
      }).map(item => ({ ...item }));
    },

    update(id, changes) {
      const index = templates.findIndex(item => item.id === id);
      if (index === -1) return false;

      templates[index] = {
        ...templates[index],
        ...changes,
        id: templates[index].id,
        buildCode: templates[index].buildCode
      };

      persist(templates);
      return true;
    },

    add(template) {
      if (!template || !template.id || !template.title) return false;

      const exists = templates.some(item => item.id === template.id);
      if (exists) return false;

      templates.push({ ...template });
      persist(templates);
      return true;
    },

    remove(id) {
      const before = templates.length;
      templates = templates.filter(item => item.id !== id);

      if (templates.length === before) return false;

      persist(templates);
      return true;
    },

    reset() {
      templates = INITIAL_TEMPLATES.map(item => ({ ...item }));
      persist(templates);
      return this.getAll();
    },

    generate(id) {
      const item = templates.find(template => template.id === id);
      if (!item) return null;

      if (typeof item.buildCode === "function") {
        return item.buildCode();
      }

      return item.code || null;
    },

    getCategories() {
      return [...new Set(templates.map(item => item.category).filter(Boolean))];
    },

    count() {
      return templates.length;
    }
  };

  window.ForDevTemplatesLibrary = API;

  if (!savedTemplates.length) {
    persist(templates);
  }

  console.log(
    "ForDev Templates Library loaded:",
    API.count(),
    "templates"
  );

})();
