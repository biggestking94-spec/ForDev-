(() => {
  const RAW_DESIGNS = [
    {
      id: "modern-buttons",
      title: "أزرار احترافية",
      category: "UI Components",
      language: ["HTML", "CSS"],
      defaultName: "Modern Buttons",
      defaultPrimary: "#38bdf8",
      defaultSecondary: "#818cf8",
      buildCode: ({ primary, secondary }) => ({
        html: `<div class="buttons">
  <button class="btn primary">Primary Button</button>
  <button class="btn secondary">Secondary Button</button>
  <button class="btn outline">Outline Button</button>
  <button class="btn gradient">Gradient Button</button>
  <button class="btn rounded">Rounded Button</button>
</div>`,
        css: `:root {
  --primary: ${primary};
  --secondary: ${secondary};
}

* { box-sizing: border-box; }

body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #0f172a;
  font-family: Arial, sans-serif;
}

.buttons {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 15px;
  padding: 25px;
}

.btn {
  padding: 13px 25px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-size: 15px;
  font-weight: bold;
  transition: .3s;
}

.primary {
  background: var(--primary);
  color: #07111e;
}

.secondary {
  background: var(--secondary);
  color: white;
}

.outline {
  background: transparent;
  color: var(--primary);
  border: 2px solid var(--primary);
}

.gradient {
  background: linear-gradient(90deg, var(--primary), var(--secondary));
  color: white;
}

.rounded {
  background: var(--primary);
  color: #07111e;
  border-radius: 50px;
}

.btn:hover {
  transform: translateY(-4px);
  filter: brightness(1.1);
}`,
        javascript: ""
      })
    },

    {
      id: "dark-light-theme",
      title: "تبديل الوضع الداكن والفاتح",
      category: "UI Components",
      language: ["HTML", "CSS", "JavaScript"],
      defaultName: "Theme Switcher",
      defaultPrimary: "#38bdf8",
      defaultSecondary: "#818cf8",
      buildCode: ({ primary, secondary }) => ({
        html: `<div class="container">
  <button id="themeBtn" class="theme-btn">تبديل الثيم</button>

  <div class="card">
    <h1>Theme Switcher</h1>
    <p>يمكنك التبديل بين الوضع الداكن والفاتح.</p>
    <button class="action">استكشف المزيد</button>
  </div>
</div>`,
        css: `:root {
  --primary: ${primary};
  --secondary: ${secondary};
}

* { box-sizing: border-box; }

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #0f172a;
  color: white;
  transition: .3s;
}

body.light {
  background: #f1f5f9;
  color: #0f172a;
}

.container {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 25px;
}

.theme-btn, .action {
  padding: 12px 22px;
  border: none;
  border-radius: 10px;
  background: var(--primary);
  cursor: pointer;
  font-weight: bold;
}

.card {
  width: min(400px, 100%);
  padding: 35px;
  margin-top: 20px;
  border-radius: 20px;
  background: #1e293b;
  color: white;
  text-align: center;
}

body.light .card {
  background: white;
  color: #0f172a;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
}

.action {
  background: var(--secondary);
  color: white;
}`,
        javascript: `(() => {
  const themeBtn = document.getElementById("themeBtn");
  if (!themeBtn) return;

  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");
    const isLight = document.body.classList.contains("light");
    try {
      localStorage.setItem("theme", isLight ? "light" : "dark");
    } catch {}
  });

  try {
    if (localStorage.getItem("theme") === "light") {
      document.body.classList.add("light");
    }
  } catch {}
})();`
      })
    },

    {
      id: "modern-navbar",
      title: "شريط تنقل احترافي",
      category: "Navigation",
      language: ["HTML", "CSS", "JavaScript"],
      defaultName: "Modern Navbar",
      defaultPrimary: "#38bdf8",
      defaultSecondary: "#818cf8",
      buildCode: ({ primary, secondary }) => ({
        html: `<header class="navbar">
  <div class="logo">ForDev</div>

  <button class="menu-btn" id="menuBtn" type="button">☰</button>

  <nav id="nav">
    <a href="#">الرئيسية</a>
    <a href="#about">من نحن</a>
    <a href="#services">الخدمات</a>
    <a href="#contact">تواصل معنا</a>
  </nav>
</header>`,
        css: `:root {
  --primary: ${primary};
  --secondary: ${secondary};
}

* { box-sizing: border-box; }

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #0f172a;
  color: white;
}

.navbar {
  position: relative;
  padding: 18px 7%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #111c30;
}

.logo {
  font-size: 25px;
  font-weight: bold;
  color: var(--primary);
}

nav {
  display: flex;
  gap: 25px;
}

nav a {
  color: white;
  text-decoration: none;
  transition: .3s;
}

nav a:hover {
  color: var(--primary);
}

.menu-btn {
  display: none;
  background: var(--primary);
  color: #07111e;
  border: 0;
  padding: 9px 13px;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
}

@media (max-width: 650px) {
  .menu-btn { display: block; }

  nav {
    display: none;
    position: absolute;
    top: 65px;
    right: 0;
    width: 100%;
    padding: 25px;
    background: #111c30;
    flex-direction: column;
    z-index: 10;
  }

  nav.active { display: flex; }
}`,
        javascript: `(() => {
  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");
  if (!menuBtn || !nav) return;

  menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
    });
  });
})();`
      })
    },

    {
      id: "info-cards",
      title: "بطاقات معلومات متطورة",
      category: "UI Components",
      language: ["HTML", "CSS"],
      defaultName: "Info Cards",
      defaultPrimary: "#38bdf8",
      defaultSecondary: "#818cf8",
      buildCode: ({ primary, secondary }) => ({
        html: `<section class="cards">
  <article class="card">
    <div class="icon">01</div>
    <h2>التصميم</h2>
    <p>تصاميم حديثة ومتجاوبة مع جميع الأجهزة.</p>
    <a href="#">اكتشف المزيد ←</a>
  </article>

  <article class="card">
    <div class="icon">02</div>
    <h2>التطوير</h2>
    <p>تطوير مشاريع برمجية باستخدام تقنيات حديثة.</p>
    <a href="#">اكتشف المزيد ←</a>
  </article>

  <article class="card">
    <div class="icon">03</div>
    <h2>الابتكار</h2>
    <p>حلول إبداعية تساعد على تطوير الأفكار.</p>
    <a href="#">اكتشف المزيد ←</a>
  </article>
</section>`,
        css: `:root {
  --primary: ${primary};
  --secondary: ${secondary};
}

* { box-sizing: border-box; }

body {
  margin: 0;
  background: #0f172a;
  color: white;
  font-family: Arial, sans-serif;
}

.cards {
  padding: 40px 7%;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 20px;
}

.card {
  background: #1e293b;
  padding: 28px;
  border-radius: 18px;
  border: 1px solid #334155;
  transition: .3s;
}

.card:hover {
  transform: translateY(-8px);
  border-color: var(--primary);
}

.icon {
  width: 50px;
  height: 50px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  color: #07111e;
  border-radius: 14px;
  font-weight: bold;
}

.card h2 { color: var(--primary); }

.card p {
  color: #94a3b8;
  line-height: 1.8;
}

.card a {
  color: var(--secondary);
  text-decoration: none;
  font-weight: bold;
}`,
        javascript: ""
      })
    },

    {
      id: "login-form",
      title: "واجهة تسجيل دخول",
      category: "Forms",
      language: ["HTML", "CSS", "JavaScript"],
      defaultName: "Login Form",
      defaultPrimary: "#38bdf8",
      defaultSecondary: "#818cf8",
      buildCode: ({ primary, secondary }) => ({
        html: `<form class="login" id="loginForm">
  <h2>تسجيل الدخول</h2>

  <input type="email" placeholder="البريد الإلكتروني" required>

  <input type="password" id="password" placeholder="كلمة المرور" required>

  <label>
    <input type="checkbox" id="showPassword">
    إظهار كلمة المرور
  </label>

  <button type="submit">دخول</button>

  <p id="message"></p>
</form>`,
        css: `:root {
  --primary: ${primary};
  --secondary: ${secondary};
}

* { box-sizing: border-box; }

body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #0f172a;
  font-family: Arial, sans-serif;
}

.login {
  width: min(380px, 90%);
  padding: 30px;
  background: #1e293b;
  border-radius: 18px;
  color: white;
}

.login h2 {
  text-align: center;
  color: var(--primary);
}

.login input:not([type="checkbox"]) {
  width: 100%;
  padding: 13px;
  margin: 12px 0;
  background: #0f172a;
  border: 1px solid #334155;
  color: white;
  border-radius: 9px;
}

.login label { color: #cbd5e1; }

.login button {
  width: 100%;
  padding: 13px;
  margin-top: 18px;
  background: linear-gradient(90deg, var(--primary), var(--secondary));
  color: #07111e;
  border: 0;
  border-radius: 9px;
  font-weight: bold;
  cursor: pointer;
}

#message {
  color: var(--primary);
  text-align: center;
}`,
        javascript: `(() => {
  const password = document.getElementById("password");
  const showPassword = document.getElementById("showPassword");
  const loginForm = document.getElementById("loginForm");
  const message = document.getElementById("message");

  if (showPassword && password) {
    showPassword.addEventListener("change", () => {
      password.type = showPassword.checked ? "text" : "password";
    });
  }

  if (loginForm && message) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      message.textContent = "تم التحقق من النموذج محلياً. اربطه بخادم للتحقق الحقيقي.";
    });
  }
})();`
      })
    },

    {
      id: "register-form",
      title: "نموذج إنشاء حساب",
      category: "Forms",
      language: ["HTML", "CSS", "JavaScript"],
      defaultName: "Register Form",
      defaultPrimary: "#34d399",
      defaultSecondary: "#38bdf8",
      buildCode: ({ primary, secondary }) => ({
        html: `<form class="register" id="registerForm">
  <h2>إنشاء حساب جديد</h2>

  <input type="text" placeholder="الاسم الكامل" required>

  <input type="email" placeholder="البريد الإلكتروني" required>

  <input type="password" id="pass" placeholder="كلمة المرور" minlength="8" required>

  <input type="password" id="confirmPass" placeholder="تأكيد كلمة المرور" required>

  <button type="submit">إنشاء الحساب</button>

  <p id="result"></p>
</form>`,
        css: `:root {
  --primary: ${primary};
  --secondary: ${secondary};
}

* { box-sizing: border-box; }

body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #0f172a;
  font-family: Arial, sans-serif;
}

.register {
  width: min(400px, 92%);
  padding: 30px;
  background: #1e293b;
  border-radius: 18px;
  color: white;
}

.register h2 {
  text-align: center;
  color: var(--primary);
}

.register input {
  display: block;
  width: 100%;
  padding: 13px;
  margin: 13px 0;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 9px;
  color: white;
}

.register button {
  width: 100%;
  padding: 13px;
  background: linear-gradient(90deg, var(--primary), var(--secondary));
  color: #07111e;
  border: 0;
  border-radius: 9px;
  font-weight: bold;
  cursor: pointer;
}

#result {
  text-align: center;
  color: var(--primary);
}`,
        javascript: `(() => {
  const form = document.getElementById("registerForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const pass = document.getElementById("pass")?.value || "";
    const confirm = document.getElementById("confirmPass")?.value || "";
    const result = document.getElementById("result");
    if (!result) return;

    if (pass !== confirm) {
      result.textContent = "كلمتا المرور غير متطابقتين.";
      return;
    }

    result.textContent = "النموذج صحيح محلياً. يلزم خادم لإنشاء الحساب فعلياً.";
    e.target.reset();
  });
})();`
      })
    },

    {
      id: "loading-animation",
      title: "أشرطة تحميل متحركة",
      category: "Animations",
      language: ["HTML", "CSS"],
      defaultName: "Loading Animation",
      defaultPrimary: "#38bdf8",
      defaultSecondary: "#818cf8",
      buildCode: ({ primary, secondary }) => ({
        html: `<div class="loaders">
  <h3>Loading Animations</h3>

  <div class="spinner"></div>

  <div class="dots">
    <span></span>
    <span></span>
    <span></span>
  </div>

  <div class="progress">
    <div></div>
  </div>

  <p>جاري التحميل...</p>
</div>`,
        css: `:root {
  --primary: ${primary};
  --secondary: ${secondary};
}

* { box-sizing: border-box; }

body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #0f172a;
  color: white;
  font-family: Arial, sans-serif;
}

.loaders {
  width: min(350px, 90%);
  padding: 30px;
  background: #1e293b;
  border-radius: 18px;
  text-align: center;
}

h3 { color: var(--primary); }

.spinner {
  width: 48px;
  height: 48px;
  margin: 25px auto;
  border: 5px solid #334155;
  border-top-color: var(--primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.dots {
  display: flex;
  justify-content: center;
  gap: 9px;
  margin: 25px;
}

.dots span {
  width: 12px;
  height: 12px;
  background: var(--secondary);
  border-radius: 50%;
  animation: bounce .6s infinite alternate;
}

.dots span:nth-child(2) { animation-delay: .2s; }
.dots span:nth-child(3) { animation-delay: .4s; }

@keyframes bounce {
  to { transform: translateY(-12px); opacity: .5; }
}

.progress {
  height: 8px;
  background: #334155;
  border-radius: 20px;
  overflow: hidden;
}

.progress div {
  width: 70%;
  height: 100%;
  background: linear-gradient(90deg, var(--primary), var(--secondary));
  animation: loading 2s ease-in-out infinite alternate;
}

@keyframes loading {
  from { width: 10%; }
  to { width: 95%; }
}`,
        javascript: ""
      })
    },

    {
      id: "modal-window",
      title: "نافذة منبثقة Modal",
      category: "UI Components",
      language: ["HTML", "CSS", "JavaScript"],
      defaultName: "Modal Window",
      defaultPrimary: "#38bdf8",
      defaultSecondary: "#818cf8",
      buildCode: ({ primary, secondary }) => ({
        html: `<div class="container">
  <button id="openModal" class="open-btn" type="button">فتح النافذة</button>
</div>

<div class="overlay" id="overlay">
  <div class="modal">
    <button id="closeModal" class="close" type="button">×</button>
    <h2>مرحباً بك!</h2>
    <p>هذه نافذة منبثقة يمكنك تخصيص محتواها.</p>
    <button id="confirm" class="confirm" type="button">حسناً</button>
  </div>
</div>`,
        css: `:root {
  --primary: ${primary};
  --secondary: ${secondary};
}

* { box-sizing: border-box; }

body {
  margin: 0;
  min-height: 100vh;
  background: #0f172a;
  color: white;
  font-family: Arial, sans-serif;
}

.container {
  min-height: 100vh;
  display: grid;
  place-items: center;
}

.open-btn, .confirm {
  background: var(--primary);
  color: #07111e;
  border: 0;
  padding: 13px 25px;
  border-radius: 9px;
  font-weight: bold;
  cursor: pointer;
}

.overlay {
  position: fixed;
  inset: 0;
  display: none;
  place-items: center;
  padding: 20px;
  background: rgba(0, 0, 0, 0.6);
}

.overlay.active { display: grid; }

.modal {
  position: relative;
  width: min(400px, 100%);
  padding: 35px;
  border-radius: 18px;
  background: #1e293b;
  text-align: center;
  border: 1px solid var(--secondary);
  animation: appear .25s ease;
}

@keyframes appear {
  from { transform: scale(.8); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

.modal h2 { color: var(--primary); }

.close {
  position: absolute;
  top: 10px;
  left: 15px;
  background: none;
  color: white;
  border: 0;
  font-size: 25px;
  cursor: pointer;
}`,
        javascript: `(() => {
  const overlay = document.getElementById("overlay");
  const openBtn = document.getElementById("openModal");
  const closeBtn = document.getElementById("closeModal");
  const confirmBtn = document.getElementById("confirm");
  if (!overlay || !openBtn) return;

  const closeModal = () => overlay.classList.remove("active");

  openBtn.addEventListener("click", () => overlay.classList.add("active"));
  closeBtn?.addEventListener("click", closeModal);
  confirmBtn?.addEventListener("click", closeModal);

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
})();`
      })
    },

    {
      id: "sidebar-menu",
      title: "قائمة جانبية Sidebar",
      category: "Navigation",
      language: ["HTML", "CSS", "JavaScript"],
      defaultName: "Sidebar Menu",
      defaultPrimary: "#38bdf8",
      defaultSecondary: "#818cf8",
      buildCode: ({ primary, secondary }) => ({
        html: `<button id="toggleSidebar" class="toggle" type="button">☰ القائمة</button>

<aside id="sidebar">
  <h2>ForDev</h2>
  <a href="#">الرئيسية</a>
  <a href="#profile">الملف الشخصي</a>
  <a href="#projects">المشاريع</a>
  <a href="#settings">الإعدادات</a>
</aside>

<main>
  <h1>لوحة التحكم</h1>
  <p>مرحباً بك في لوحة التحكم الخاصة بك.</p>
</main>`,
        css: `:root {
  --primary: ${primary};
  --secondary: ${secondary};
}

* { box-sizing: border-box; }

body {
  margin: 0;
  background: #0f172a;
  color: white;
  font-family: Arial, sans-serif;
}

#sidebar {
  position: fixed;
  right: 0;
  top: 0;
  width: 250px;
  height: 100vh;
  padding: 30px 20px;
  background: #172337;
  transition: .3s;
  z-index: 2;
}

#sidebar h2 { color: var(--primary); }

#sidebar a {
  display: block;
  padding: 15px;
  margin: 8px 0;
  color: white;
  text-decoration: none;
  border-radius: 9px;
}

#sidebar a:hover {
  background: var(--primary);
  color: #07111e;
}

#sidebar.closed { transform: translateX(100%); }

main {
  margin-right: 250px;
  padding: 50px;
  transition: .3s;
}

main.full { margin-right: 0; }

.toggle {
  position: fixed;
  left: 20px;
  top: 20px;
  padding: 12px 18px;
  background: var(--secondary);
  color: #07111e;
  border: 0;
  border-radius: 9px;
  font-weight: bold;
  cursor: pointer;
  z-index: 3;
}

@media (max-width: 650px) {
  main { margin-right: 0; padding: 80px 20px; }
  #sidebar { width: 230px; }
}`,
        javascript: `(() => {
  const toggleBtn = document.getElementById("toggleSidebar");
  const sidebar = document.getElementById("sidebar");
  const main = document.querySelector("main");
  if (!toggleBtn || !sidebar) return;

  toggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("closed");
    main?.classList.toggle("full");
  });
})();`
      })
    },

    {
      id: "progress-bar",
      title: "شريط تقدم تفاعلي",
      category: "UI Components",
      language: ["HTML", "CSS", "JavaScript"],
      defaultName: "Progress Bar",
      defaultPrimary: "#38bdf8",
      defaultSecondary: "#818cf8",
      buildCode: ({ primary, secondary }) => ({
        html: `<div class="box">
  <h2>نسبة الإنجاز</h2>

  <div class="track">
    <div id="progress"></div>
  </div>

  <h3 id="percentage">0%</h3>

  <div class="controls">
    <button id="increase" type="button">زيادة</button>
    <button id="decrease" type="button">تقليل</button>
    <button id="reset" type="button">إعادة</button>
  </div>
</div>`,
        css: `:root {
  --primary: ${primary};
  --secondary: ${secondary};
}

* { box-sizing: border-box; }

body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #0f172a;
  color: white;
  font-family: Arial, sans-serif;
}

.box {
  width: min(420px, 90%);
  padding: 30px;
  background: #1e293b;
  border-radius: 18px;
  text-align: center;
}

.box h2 { color: var(--primary); }

.track {
  width: 100%;
  height: 14px;
  background: #334155;
  border-radius: 20px;
  overflow: hidden;
}

#progress {
  width: 0%;
  height: 100%;
  background: linear-gradient(90deg, var(--primary), var(--secondary));
  transition: width .3s;
}

#percentage { color: var(--secondary); }

.controls {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}

button {
  padding: 10px 15px;
  background: var(--primary);
  color: #07111e;
  border: 0;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
}`,
        javascript: `(() => {
  let value = 0;
  const progress = document.getElementById("progress");
  const percentage = document.getElementById("percentage");
  const incBtn = document.getElementById("increase");
  const decBtn = document.getElementById("decrease");
  const resetBtn = document.getElementById("reset");
  if (!progress || !percentage) return;

  const updateProgress = () => {
    progress.style.width = value + "%";
    percentage.textContent = value + "%";
  };

  incBtn?.addEventListener("click", () => {
    value = Math.min(100, value + 10);
    updateProgress();
  });

  decBtn?.addEventListener("click", () => {
    value = Math.max(0, value - 10);
    updateProgress();
  });

  resetBtn?.addEventListener("click", () => {
    value = 0;
    updateProgress();
  });
})();`
      })
    }
  ];

  function toFullHtmlDocument(title, parts) {
    const htmlPart = parts.html || "";
    const cssPart = parts.css || "";
    const jsPart = parts.javascript || "";
    const scriptTag = jsPart.trim() ? `\n<script>\n${jsPart}\n</script>` : "";

    return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <style>
${cssPart}
  </style>
</head>
<body>
${htmlPart}${scriptTag}
</body>
</html>`;
  }

  function hydrateDesign(item) {
    const primary = item.defaultPrimary || "#38bdf8";
    const secondary = item.defaultSecondary || "#818cf8";
    const title = item.title || item.defaultName || "تصميم جاهز";
    const parts = typeof item.buildCode === "function"
      ? item.buildCode({ primary, secondary })
      : { html: "", css: "", javascript: "" };

    const code = toFullHtmlDocument(title, parts);
    const langs = Array.isArray(item.language) ? item.language.join(" • ") : "HTML • CSS";

    const previewHtml = `
      <div style="background:#0b1220;border:1px solid rgba(148,163,184,0.22);border-radius:11px;padding:10px;display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
          <span style="font-size:11px;font-weight:700;color:#e2e8f0;">${item.defaultName || title}</span>
          <span style="font-size:10px;color:${primary};font-weight:700;">${langs}</span>
        </div>
        <div style="height:6px;border-radius:999px;background:linear-gradient(90deg,${primary},${secondary});"></div>
      </div>
    `;

    return {
      ...item,
      label: title,
      code,
      previewHtml
    };
  }

  const designs = RAW_DESIGNS.map(hydrateDesign);

  window.ForDevDesignsLibrary = {
    getAll: () => designs,
    search: (q = "") => {
      const term = String(q || "").trim().toLowerCase();
      if (!term) return designs;
      return designs.filter((d) =>
        [d.title, d.category, d.defaultName, ...(d.language || [])]
          .filter(Boolean)
          .some((v) => String(v).toLowerCase().includes(term))
      );
    }
  };
})();
