(() => {
  // 1. ضع هنا عناصر مصفوفتك الأولى إن كانت في متغير آخر
  const INITIAL_DESIGNS = [];

  // 2. مصفوفة التصاميم الـ 30 الجديدة
  const FORDEV_DESIGNS_30 = [];

  const FORDEV_DESIGN_CSS = `
*{box-sizing:border-box}
body{
 margin:0;padding:25px;
 font-family:Arial,sans-serif;
 background:#f1f5f9;color:#172033;
}
.stage{max-width:950px;margin:auto}
.card{
 background:white;border-radius:18px;
 padding:22px;box-shadow:0 8px 30px #0000000c;
}
h2,h3,p{margin-top:0}
button{
 border:0;border-radius:10px;padding:11px 18px;
 cursor:pointer;font-weight:bold;
}
input{
 padding:12px;border:1px solid #ddd;
 border-radius:9px;width:100%;margin:7px 0;
}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:15px}
.flex{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.muted{color:#8993a5;font-size:13px}
.pill{display:inline-block;padding:6px 11px;border-radius:30px;background:#f1f5f9;font-size:12px}
.bar{height:8px;background:#edf0f5;border-radius:20px;overflow:hidden}
.bar span{display:block;height:100%;border-radius:20px}
.avatar{width:55px;height:55px;border-radius:50%;display:grid;place-items:center;font-size:22px;font-weight:bold}
.action{background:var(--accent);color:white}
.dark{background:#111827;color:white}
.dark .card{background:#1e293b;color:white}
.dark .muted{color:#aab5c6}
@media(max-width:500px){
 body{padding:12px}
 .card{padding:16px}
}
`;

  function makeForDevDesign(id, title, description, accent, html) {
    return {
      id,
      title,
      category: "UI Designs",
      language: "html",
      extension: "html",
      targetSlot: "html",
      defaultName: title,
      defaultPrimary: accent,
      defaultSecondary: "#172033",
      defaultItems: [],
      description,
      html,
      buildCode: () => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<style>
:root{--accent:${accent}}
${FORDEV_DESIGN_CSS}
</style>
</head>
<body>
<div class="stage">
${html}
</div>
</body>
</html>`
    };
  }

  // ==========================================
  // 01 - Glass Dashboard
  // ==========================================
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-glass-dashboard", "Glass Dashboard", "لوحة تحكم بتأثير الزجاج", "#6366f1", `
<div class="card dark" style="background:linear-gradient(135deg,#171c42,#3730a3)">
 <div class="flex">
  <h2>Dashboard</h2><span class="pill">Overview</span>
 </div>
 <div class="grid">
  <div class="card dark"><p class="muted">Revenue</p><h2>$12,450</h2><span style="color:#86efac">+18.5%</span></div>
  <div class="card dark"><p class="muted">Visitors</p><h2>8,420</h2><span style="color:#86efac">+12%</span></div>
  <div class="card dark"><p class="muted">Orders</p><h2>1,240</h2><span style="color:#86efac">+8%</span></div>
 </div>
</div>`)
  );

  // 02 - Music Player
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-music-player", "Music Player", "مشغل موسيقى عصري", "#8b5cf6", `
<div class="card" style="max-width:420px;margin:auto;text-align:center;background:linear-gradient(145deg,#251b45,#111827);color:white">
 <div style="height:180px;border-radius:15px;background:linear-gradient(135deg,#ec4899,#8b5cf6,#312e81);display:grid;place-items:center;font-size:65px">♫</div>
 <h2 style="margin:20px 0 5px">Midnight Dreams</h2>
 <p style="color:#c4b5fd">Unknown Artist</p>
 <div class="bar"><span style="width:45%;background:#c084fc"></span></div>
 <div class="flex muted" style="margin:8px 0"><span>1:24</span><span>3:45</span></div>
 <div class="flex" style="justify-content:center;font-size:25px">
  <span>⏮</span><button style="background:#a78bfa;color:white;border-radius:50%;width:55px;height:55px">▶</button><span>⏭</span>
 </div>
</div>`)
  );

  // 03 - Pricing Cards
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-pricing-cards", "Pricing Cards", "بطاقات الأسعار والاشتراكات", "#2563eb", `
<div class="grid">
 <div class="card">
  <span class="pill">Starter</span><h2>$9</h2><p class="muted">Per month</p>
  <hr><p>✓ Basic features</p><p>✓ Email support</p><p>✓ 5 projects</p>
  <button class="action" style="width:100%">Choose Plan</button>
 </div>
 <div class="card" style="border:2px solid #2563eb">
  <span class="pill" style="background:#dbeafe">Popular</span>
  <h2>$19</h2><p class="muted">Per month</p>
  <hr><p>✓ All features</p><p>✓ Priority support</p><p>✓ Unlimited projects</p>
  <button class="action" style="width:100%">Choose Plan</button>
 </div>
 <div class="card">
  <span class="pill">Business</span><h2>$49</h2><p class="muted">Per month</p>
  <hr><p>✓ Advanced tools</p><p>✓ Team support</p><p>✓ Analytics</p>
  <button class="action" style="width:100%">Choose Plan</button>
 </div>
</div>`)
  );

  // 04 - Profile Card
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-profile-card", "Profile Card", "بطاقة ملف شخصي", "#ec4899", `
<div class="card" style="max-width:340px;margin:auto;text-align:center">
 <div style="height:110px;background:linear-gradient(120deg,#f472b6,#8b5cf6);border-radius:12px"></div>
 <div class="avatar" style="background:#fce7f3;color:#be185d;margin:-35px auto 12px;border:5px solid white;width:85px;height:85px">A</div>
 <h2>Alex Morgan</h2>
 <p class="muted">UI Designer & Developer</p>
 <div class="flex" style="justify-content:center">
  <div><h3>120</h3><small>Projects</small></div>
  <div><h3>8.5K</h3><small>Followers</small></div>
  <div><h3>320</h3><small>Following</small></div>
 </div>
 <button class="action" style="width:100%;margin-top:18px">Follow</button>
</div>`)
  );

  // 05 - Statistics Widgets
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-stat-widgets", "Statistics Widgets", "بطاقات إحصائيات", "#0891b2", `
<div class="grid">
 <div class="card"><p class="muted">Total Sales</p><h2>$24,500</h2><span style="color:#16a34a">↗ 14.2%</span></div>
 <div class="card"><p class="muted">New Users</p><h2>1,840</h2><span style="color:#16a34a">↗ 8.4%</span></div>
 <div class="card"><p class="muted">Conversion</p><h2>68.4%</h2><span style="color:#16a34a">↗ 4.2%</span></div>
 <div class="card"><p class="muted">Expenses</p><h2>$4,200</h2><span style="color:#dc2626">↘ 2.1%</span></div>
</div>`)
  );

  // 06 - Weather Panel
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-weather", "Weather Panel", "واجهة الطقس", "#0ea5e9", `
<div class="card" style="max-width:400px;margin:auto;background:linear-gradient(145deg,#0ea5e9,#2563eb);color:white;text-align:center">
 <p>Monday · Sunny day</p><h2>San Francisco</h2>
 <div style="font-size:75px;margin:15px">☀️</div>
 <h1 style="font-size:55px;margin:0">26°</h1>
 <p>Sunny · Feels like 28°</p>
 <div class="flex" style="justify-content:space-around;margin-top:25px">
  <div>💨<p>12 km/h</p></div>
  <div>💧<p>45%</p></div>
  <div>☁️<p>10%</p></div>
 </div>
</div>`)
  );

  // 07 - Product Card
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-product-card", "Product Card", "بطاقة عرض منتج", "#059669", `
<div class="card" style="max-width:330px;margin:auto">
 <div style="height:180px;border-radius:12px;background:#ecfdf5;display:grid;place-items:center;font-size:75px">🎧</div>
 <p class="muted">Electronics / Audio</p>
 <h2>Wireless Headphones</h2>
 <div class="flex"><h2 style="color:#059669">$59.99</h2><span>⭐ 4.8</span></div>
 <p class="muted">Premium sound quality and comfortable design.</p>
 <button class="action" style="width:100%">Add to Cart</button>
</div>`)
  );

  // 08 - Login Interface
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-login-ui", "Login Interface", "واجهة تسجيل دخول", "#7c3aed", `
<div class="card" style="max-width:380px;margin:auto">
 <div style="text-align:center;font-size:38px;color:#7c3aed">✦</div>
 <h2 style="text-align:center">Welcome Back</h2>
 <p class="muted" style="text-align:center">Sign in to continue</p>
 <label>Email Address</label><input type="email" placeholder="you@example.com">
 <label>Password</label><input type="password" placeholder="Enter password">
 <p style="text-align:right;color:#7c3aed;font-size:13px">Forgot password?</p>
 <button class="action" style="width:100%">Sign In</button>
 <p class="muted" style="text-align:center;margin-top:20px">Don't have an account? Sign up</p>
</div>`)
  );

  // 09 - Notifications
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-notifications", "Notifications Center", "مركز الإشعارات", "#2563eb", `
<div class="card" style="max-width:480px;margin:auto">
 <div class="flex"><h2>Notifications</h2><span class="pill">3 New</span></div>
 <div class="flex"><div><b>🎉 Welcome!</b><p class="muted">Thanks for joining our platform.</p></div><small>Now</small></div><hr>
 <div class="flex"><div><b>💬 New Message</b><p class="muted">You received a new message.</p></div><small>10m</small></div><hr>
 <div class="flex"><div><b>🔔 Update Available</b><p class="muted">A new version is ready.</p></div><small>1h</small></div>
</div>`)
  );

  // 10 - Kanban Board
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-kanban", "Kanban Board", "لوحة إدارة المهام", "#6366f1", `
<div class="card">
 <h2>Project Board</h2>
 <div class="grid">
  <div><h3>To Do</h3><div class="card" style="margin-bottom:10px">Design homepage</div><div class="card">Create logo</div></div>
  <div><h3>In Progress</h3><div class="card" style="margin-bottom:10px">Build dashboard</div><div class="card">Fix layout</div></div>
  <div><h3>Completed</h3><div class="card">Research</div></div>
 </div>
</div>`)
  );

  // 11 - Gradient Buttons
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-gradient-buttons", "Gradient Buttons", "مجموعة أزرار متدرجة", "#9333ea", `
<div class="card">
 <h2>Button Collection</h2>
 <div class="flex">
  <button style="background:linear-gradient(90deg,#6366f1,#a855f7);color:white">Primary</button>
  <button style="background:linear-gradient(90deg,#06b6d4,#2563eb);color:white">Ocean</button>
  <button style="background:linear-gradient(90deg,#f97316,#ec4899);color:white">Sunset</button>
  <button style="background:#f1f5f9;color:#334155">Neutral</button>
  <button style="border:2px solid #9333ea;color:#9333ea;background:white">Outline</button>
 </div>
</div>`)
  );

  // 12 - Sidebar Navigation
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-sidebar", "Sidebar Navigation", "قائمة جانبية", "#0f766e", `
<div class="card" style="max-width:600px;margin:auto;display:flex;gap:25px;min-height:330px">
 <aside class="dark" style="width:180px;padding:18px;border-radius:14px">
  <h3>ForDev</h3>
  <p>⌂ Dashboard</p><p>▣ Projects</p><p>◉ Analytics</p><p>⚙ Settings</p>
 </aside>
 <main style="flex:1"><h2>Dashboard</h2><p class="muted">Welcome to your workspace.</p>
  <div class="card"><h3>Overview</h3><p>Manage your projects here.</p></div>
 </main>
</div>`)
  );

  // 13 - Progress Rings
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-progress-rings", "Progress Rings", "مؤشرات الإنجاز الدائرية", "#0891b2", `
<div class="card">
 <h2>Project Progress</h2>
 <div class="grid" style="text-align:center">
  <div><div style="margin:auto;width:110px;height:110px;border-radius:50%;background:conic-gradient(#0891b2 85%,#e2e8f0 0);display:grid;place-items:center"><div style="background:white;border-radius:50%;width:82px;height:82px;display:grid;place-items:center">85%</div></div><p>Design</p></div>
  <div><div style="margin:auto;width:110px;height:110px;border-radius:50%;background:conic-gradient(#8b5cf6 65%,#e2e8f0 0);display:grid;place-items:center"><div style="background:white;border-radius:50%;width:82px;height:82px;display:grid;place-items:center">65%</div></div><p>Development</p></div>
  <div><div style="margin:auto;width:110px;height:110px;border-radius:50%;background:conic-gradient(#10b981 92%,#e2e8f0 0);display:grid;place-items:center"><div style="background:white;border-radius:50%;width:82px;height:82px;display:grid;place-items:center">92%</div></div><p>Research</p></div>
 </div>
</div>`)
  );

  // 14 - Testimonials
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-testimonials", "Testimonials", "بطاقات آراء العملاء", "#e11d48", `
<div class="grid">
 <div class="card"><div style="color:#f59e0b">★★★★★</div><p>"Amazing experience and excellent design."</p><b>Sarah Johnson</b><p class="muted">Customer</p></div>
 <div class="card"><div style="color:#f59e0b">★★★★★</div><p>"A very useful and professional platform."</p><b>Michael Smith</b><p class="muted">Developer</p></div>
 <div class="card"><div style="color:#f59e0b">★★★★★</div><p>"Simple, beautiful and easy to use."</p><b>Emma Wilson</b><p class="muted">Designer</p></div>
</div>`)
  );

  // 15 - FAQ Accordion
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-faq", "FAQ Accordion", "تصميم الأسئلة الشائعة", "#0d9488", `
<div class="card" style="max-width:650px;margin:auto">
 <h2>Frequently Asked Questions</h2>
 <details open style="padding:15px;border-bottom:1px solid #eee">
  <summary>What is ForDev?</summary><p class="muted">A collection of tools and designs for developers.</p>
 </details>
 <details style="padding:15px;border-bottom:1px solid #eee">
  <summary>Can I customize designs?</summary><p class="muted">Yes, you can modify colors and code.</p>
 </details>
 <details style="padding:15px">
  <summary>Is it responsive?</summary><p class="muted">Yes, this design adapts to different screens.</p>
 </details>
</div>`)
  );

  // 16 - Calendar
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-calendar", "Calendar UI", "واجهة تقويم", "#2563eb", `
<div class="card" style="max-width:430px;margin:auto">
 <div class="flex"><button>‹</button><h2>December 2026</h2><button>›</button></div>
 <div class="grid" style="grid-template-columns:repeat(7,1fr);text-align:center;gap:5px">
  ${["S", "M", "T", "W", "T", "F", "S"].map((x) => `<b>${x}</b>`).join("")}
  ${Array.from({ length: 31 }, (_, i) => `<div style="padding:10px;background:${i === 14 ? "#2563eb" : "#f1f5f9"};color:${i === 14 ? "white" : "#172033"};border-radius:8px">${i + 1}</div>`).join("")}
 </div>
</div>`)
  );

  // 17 - Chat Interface
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-chat", "Chat Interface", "واجهة محادثة", "#0d9488", `
<div class="card" style="max-width:450px;margin:auto">
 <div class="flex"><div class="flex"><div class="avatar" style="background:#ccfbf1">A</div><div><b>Alex</b><p class="muted">Online</p></div></div><span>⋮</span></div><hr>
 <p class="muted" style="text-align:center">Today</p>
 <div style="background:#f1f5f9;padding:12px;border-radius:12px;max-width:80%">Hello! How are you?</div>
 <p style="text-align:right"><span style="display:inline-block;background:#0d9488;color:white;padding:12px;border-radius:12px">I'm doing great!</span></p>
 <div class="flex"><input placeholder="Write a message..." style="flex:1"><button class="action">➤</button></div>
</div>`)
  );

  // 18 - Comparison Table
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-comparison", "Comparison Table", "جدول مقارنة", "#4f46e5", `
<div class="card">
 <h2>Plan Comparison</h2>
 <div style="overflow-x:auto">
 <table style="width:100%;border-collapse:collapse;text-align:center">
 <tr style="background:#eef2ff"><th style="padding:14px">Features</th><th>Basic</th><th>Pro</th><th>Premium</th></tr>
 <tr><td style="padding:14px">Projects</td><td>5</td><td>20</td><td>Unlimited</td></tr>
 <tr><td style="padding:14px">Storage</td><td>1GB</td><td>10GB</td><td>100GB</td></tr>
 <tr><td style="padding:14px">Support</td><td>Basic</td><td>Priority</td><td>24/7</td></tr>
 <tr><td style="padding:14px">Analytics</td><td>✕</td><td>✓</td><td>✓</td></tr>
 </table></div>
</div>`)
  );

  // 19 - Portfolio Cards
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-portfolio", "Portfolio Cards", "بطاقات معرض الأعمال", "#7c3aed", `
<div class="grid">
 <div class="card"><div style="height:120px;background:linear-gradient(135deg,#818cf8,#312e81);border-radius:12px"></div><h3>Creative Website</h3><p class="muted">Web Design · 2026</p><span class="pill">View Project →</span></div>
 <div class="card"><div style="height:120px;background:linear-gradient(135deg,#34d399,#065f46);border-radius:12px"></div><h3>Mobile Application</h3><p class="muted">App Design · 2026</p><span class="pill">View Project →</span></div>
 <div class="card"><div style="height:120px;background:linear-gradient(135deg,#fb7185,#9f1239);border-radius:12px"></div><h3>Brand Identity</h3><p class="muted">Branding · 2026</p><span class="pill">View Project →</span></div>
</div>`)
  );

  // 20 - Newsletter
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-newsletter", "Newsletter Card", "بطاقة الاشتراك بالبريد", "#2563eb", `
<div class="card" style="max-width:520px;margin:auto;text-align:center;background:linear-gradient(135deg,#eff6ff,#f5f3ff)">
 <div style="font-size:45px">✉️</div>
 <h2>Stay in the Loop</h2>
 <p class="muted">Get the latest news and updates delivered to your inbox.</p>
 <input type="email" placeholder="Enter your email address">
 <button class="action" style="width:100%">Subscribe Now</button>
 <p class="muted">No spam. Unsubscribe anytime.</p>
</div>`)
  );

  // 21 - Modal Window
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-modal", "Modal Window", "نافذة منبثقة", "#6366f1", `
<div class="card" style="max-width:420px;margin:auto;text-align:center;border:1px solid #e2e8f0">
 <div style="font-size:45px">🎉</div>
 <h2>Congratulations!</h2>
 <p class="muted">Your changes have been saved successfully.</p>
 <button class="action" style="width:100%">Continue</button>
 <p class="muted" style="margin-top:15px">Maybe later</p>
</div>`)
  );

  // 22 - Shopping Cart
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-cart", "Shopping Cart", "واجهة سلة التسوق", "#059669", `
<div class="card" style="max-width:550px;margin:auto">
 <h2>Shopping Cart (2)</h2>
 <div class="flex"><div class="flex"><div style="font-size:40px">🎧</div><div><b>Headphones</b><p class="muted">Black · Wireless</p></div></div><b>$59</b></div><hr>
 <div class="flex"><div class="flex"><div style="font-size:40px">⌨️</div><div><b>Keyboard</b><p class="muted">Mechanical · RGB</p></div></div><b>$89</b></div><hr>
 <div class="flex"><span>Subtotal</span><b>$148.00</b></div>
 <div class="flex"><span>Shipping</span><b>$5.00</b></div>
 <div class="flex"><h3>Total</h3><h3>$153.00</h3></div>
 <button class="action" style="width:100%">Checkout</button>
</div>`)
  );

  // 23 - Analytics Panel
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-analytics", "Analytics Panel", "لوحة تحليلات مرئية", "#0891b2", `
<div class="card">
 <h2>Website Analytics</h2>
 <div class="grid">
  <div><p class="muted">Total Visits</p><h2>48,294</h2></div>
  <div><p class="muted">Bounce Rate</p><h2>24.8%</h2></div>
 </div>
 <h3>Weekly Activity</h3>
 <div class="flex" style="align-items:end;height:140px">
  ${[45, 75, 55, 95, 65, 85, 60].map((v, i) => `<div style="flex:1;text-align:center"><div style="height:${v}px;background:linear-gradient(#06b6d4,#2563eb);border-radius:7px 7px 0 0"></div><small class="muted">${["M", "T", "W", "T", "F", "S", "S"][i]}</small></div>`).join("")}
 </div>
</div>`)
  );

  // 24 - Toggle Switches
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-toggles", "Toggle Switches", "مفاتيح التشغيل والإيقاف", "#7c3aed", `
<div class="card" style="max-width:440px;margin:auto">
 <h2>Settings</h2>
 ${["Dark Mode", "Notifications", "Auto Save", "Sound Effects", "Privacy Mode"].map((x, i) => `<div class="flex" style="padding:14px 0;border-bottom:1px solid #eee"><span>${x}</span><label style="position:relative;width:48px;height:26px"><input type="checkbox" ${i === 0 || i === 1 ? "checked" : ""} style="position:absolute;opacity:0;width:100%;height:100%;margin:0;cursor:pointer"><span style="display:block;background:${i === 0 || i === 1 ? "#7c3aed" : "#cbd5e1"};border-radius:20px;height:26px"></span></label></div>`).join("")}
</div>`)
  );

  // 25 - Search Components
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-search", "Search Components", "تصاميم حقول البحث", "#2563eb", `
<div class="card">
 <h2>Search Bar Collection</h2>
 <input placeholder="⌕  Search anything...">
 <div class="flex">
  <input placeholder="Search products..." style="flex:1">
  <button class="action">Search</button>
 </div>
 <div class="flex" style="background:#f1f5f9;padding:5px 12px;border-radius:12px">
  <input placeholder="Explore ForDev..." style="background:transparent;border:0;flex:1">
  <span>⌕</span>
 </div>
</div>`)
  );

  // 26 - Video Player
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-video-player", "Video Player", "واجهة مشغل الفيديو", "#dc2626", `
<div class="card" style="max-width:600px;margin:auto;background:#111827;color:white">
 <div style="height:240px;background:linear-gradient(135deg,#334155,#0f172a);display:grid;place-items:center;border-radius:12px;font-size:55px">▶</div>
 <h3 style="margin-top:18px">Introduction to Web Design</h3>
 <p class="muted">Learning Series · 12:45 minutes</p>
 <div class="bar"><span style="width:35%;background:#ef4444"></span></div>
 <div class="flex muted"><span>04:25</span><span>12:45</span></div>
 <div class="flex" style="justify-content:center;font-size:24px">⏮　▶　⏭　⚙　⛶</div>
</div>`)
  );

  // 27 - Toast Messages
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-toast", "Toast Messages", "رسائل التنبيه", "#16a34a", `
<div class="card">
 <h2>Notification Messages</h2>
 <div style="padding:15px;background:#dcfce7;color:#166534;border-radius:10px;margin:12px 0">✓ Success! Your changes were saved.</div>
 <div style="padding:15px;background:#dbeafe;color:#1e40af;border-radius:10px;margin:12px 0">ℹ Information: New update available.</div>
 <div style="padding:15px;background:#fef3c7;color:#92400e;border-radius:10px;margin:12px 0">⚠ Warning! Check your settings.</div>
 <div style="padding:15px;background:#fee2e2;color:#991b1b;border-radius:10px;margin:12px 0">✕ Error! Something went wrong.</div>
</div>`)
  );

  // 28 - Loading Animations
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-loading", "Loading Animations", "عناصر التحميل", "#6366f1", `
<div class="card">
 <h2>Loading Collection</h2>
 <div class="grid" style="text-align:center">
  <div><div style="font-size:45px;color:#6366f1">◌</div><p>Spinner</p></div>
  <div><div style="font-size:45px;color:#0891b2">•••</div><p>Dots</p></div>
  <div><div style="font-size:45px;color:#ec4899">◉</div><p>Pulse</p></div>
  <div><div style="font-size:45px;color:#16a34a">↻</div><p>Refresh</p></div>
 </div>
 <div class="bar" style="height:12px;margin-top:20px"><span style="width:65%;background:#6366f1"></span></div>
 <p class="muted">Loading... 65%</p>
</div>`)
  );

  // 29 - Feature Cards
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-features", "Feature Cards", "بطاقات المميزات", "#0d9488", `
<div class="grid">
 <div class="card"><div style="font-size:35px">⚡</div><h3>Fast Performance</h3><p class="muted">Optimized for speed and efficiency.</p></div>
 <div class="card"><div style="font-size:35px">🔒</div><h3>Secure Platform</h3><p class="muted">Your information stays protected.</p></div>
 <div class="card"><div style="font-size:35px">🎨</div><h3>Easy Customization</h3><p class="muted">Customize your experience.</p></div>
 <div class="card"><div style="font-size:35px">🌍</div><h3>Responsive Design</h3><p class="muted">Works across different devices.</p></div>
</div>`)
  );

  // 30 - Mobile Navigation
  FORDEV_DESIGNS_30.push(
    makeForDevDesign("fd-mobile-nav", "Mobile Navigation", "شريط تنقل سفلي للهاتف", "#7c3aed", `
<div class="card" style="max-width:380px;margin:auto;min-height:280px">
 <h2>Mobile App</h2>
 <p class="muted">Welcome to your dashboard.</p>
 <div class="card" style="margin-top:50px;background:#f5f3ff;text-align:center">
  <h3>Home Overview</h3><p>Everything you need in one place.</p>
 </div>
 <div class="flex" style="margin-top:25px;padding:14px 5px;border-top:1px solid #eee;justify-content:space-around;color:#7c3aed">
  <div>⌂<br><small>Home</small></div>
  <div>⌕<br><small>Search</small></div>
  <div>♡<br><small>Saved</small></div>
  <div>●<br><small>Profile</small></div>
 </div>
</div>`)
  );

  function normalizeDesign(item) {
    if (!item || typeof item !== "object") return null;
    const title = item.title || item.label || "تصميم جاهز";
    const category = item.category || item.description || "UI Designs";
    const code =
      item.code ||
      (typeof item.buildCode === "function" ? item.buildCode(item) : item.html || "");
    const accent = item.defaultPrimary || item.primaryColor || "#6366f1";
    const previewHtml =
      item.previewHtml ||
      `
      <div style="background:#090d16;border:1px solid rgba(148,163,184,0.22);border-radius:10px;padding:8px;display:flex;flex-direction:column;gap:5px;">
        <div style="padding:5px 9px;border-radius:7px;background:${accent};color:#fff;font-size:11px;font-weight:700;">${title}</div>
        <div style="font-size:10px;color:#cbd5e1;">${item.description || category}</div>
      </div>
      `;

    return {
      ...item,
      id: item.id || title,
      title,
      label: item.label || title,
      category,
      code,
      previewHtml
    };
  }

  function mergeDesigns(baseList = [], extraList = []) {
    const map = new Map();
    for (const raw of [...baseList, ...extraList]) {
      const norm = normalizeDesign(raw);
      if (!norm) continue;
      const key = norm.id || norm.title;
      const existing = map.get(key) || {};
      map.set(key, { ...existing, ...norm });
    }
    return Array.from(map.values());
  }

  let allDesigns = mergeDesigns(INITIAL_DESIGNS, FORDEV_DESIGNS_30);

  window.ForDevDesignsLibrary = {
    getAll: () => allDesigns,
    search: (q = "") => {
      const term = String(q || "").trim().toLowerCase();
      if (!term) return allDesigns;
      return allDesigns.filter((d) =>
        [d.title, d.category, d.description, d.label]
          .filter(Boolean)
          .some((v) => String(v).toLowerCase().includes(term))
      );
    },
    addDesigns: (newList = []) => {
      if (!Array.isArray(newList)) return;
      allDesigns = mergeDesigns(allDesigns, newList);
    }
  };
})();
