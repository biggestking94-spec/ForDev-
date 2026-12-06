(() => {
  const ITEMS = [
    // --- 3D CSS & Interactive 3D ---
    {
      id: "cube-3d-spin",
      title: "مكعب ثلاثي الأبعاد دوّار (3D Cube)",
      category: "3D CSS",
      language: "html",
      extension: "html",
      keywords: "3d مكعب ثلاثي الابعاد دوران rotate3d transform-style",
      previewHtml: `<div style="height:76px;display:flex;align-items:center;justify-content:center;background:#070c17;border-radius:10px;border:1px solid rgba(148,163,184,0.2);color:#38bdf8;font-weight:800;font-size:12px;">3D Cube • CSS</div>`,
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>3D Cube - ForDev Studio</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #070c17;
      perspective: 900px;
      font-family: system-ui, sans-serif;
    }
    .cube {
      width: 130px;
      height: 130px;
      position: relative;
      transform-style: preserve-3d;
      animation: spin3d 8s infinite linear;
    }
    .face {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      font-weight: 800;
      color: #f8fafc;
      background: rgba(56, 189, 248, 0.16);
      border: 1.5px solid rgba(56, 189, 248, 0.65);
      border-radius: 14px;
      backdrop-filter: blur(6px);
    }
    .front  { transform: translateZ(65px); }
    .back   { transform: rotateY(180deg) translateZ(65px); }
    .right  { transform: rotateY(90deg) translateZ(65px); }
    .left   { transform: rotateY(-90deg) translateZ(65px); }
    .top    { transform: rotateX(90deg) translateZ(65px); }
    .bottom { transform: rotateX(-90deg) translateZ(65px); }
    @keyframes spin3d {
      from { transform: rotateX(-22deg) rotateY(0deg); }
      to   { transform: rotateX(-22deg) rotateY(360deg); }
    }
  </style>
</head>
<body>
  <div class="cube">
    <div class="face front">ForDev</div>
    <div class="face back">3D</div>
    <div class="face right">Studio</div>
    <div class="face left">DOT</div>
    <div class="face top">TOP</div>
    <div class="face bottom">BASE</div>
  </div>
</body>
</html>`
    },
    {
      id: "tilt-card-3d",
      title: "بطاقة تفاعلية ثلاثية الأبعاد مع حركة المؤشر",
      category: "Interactive 3D",
      language: "html",
      extension: "html",
      keywords: "3d tilt بطاقة تفاعلية ماوس لمس عمق perspective",
      previewHtml: `<div style="height:76px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,rgba(56,189,248,0.2),rgba(129,140,248,0.2));border-radius:10px;border:1px solid rgba(129,140,248,0.4);color:#f8fafc;font-weight:800;font-size:12px;">Interactive 3D Card</div>`,
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>3D Tilt Card</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #070c17;
      color: #f8fafc;
      font-family: system-ui, sans-serif;
    }
    .tilt-card {
      width: 260px;
      padding: 24px;
      border-radius: 20px;
      background: linear-gradient(145deg, #111b33, #0a101f);
      border: 1px solid rgba(56, 189, 248, 0.35);
      box-shadow: 0 20px 45px rgba(0, 0, 0, 0.55);
      transform-style: preserve-3d;
      transition: transform 0.15s ease;
    }
    .tilt-card h3 { margin: 0 0 8px; color: #38bdf8; transform: translateZ(28px); }
    .tilt-card p { margin: 0; color: #cbd5e1; font-size: 14px; line-height: 1.6; transform: translateZ(16px); }
  </style>
</head>
<body>
  <div class="tilt-card" id="card3d">
    <h3>محرك 3D للويب</h3>
    <p>حرّك المؤشر أو اسحب بإصبعك لتجربة العمق ثلاثي الأبعاد مباشرة.</p>
  </div>
  <script>
    const card = document.getElementById("card3d");
    const applyTilt = (clientX, clientY) => {
      const r = card.getBoundingClientRect();
      const x = (clientX - r.left) / r.width - 0.5;
      const y = (clientY - r.top) / r.height - 0.5;
      card.style.transform = \`rotateX(\${(-y * 26).toFixed(1)}deg) rotateY(\${(x * 26).toFixed(1)}deg)\`;
    };
    window.addEventListener("pointermove", (e) => applyTilt(e.clientX, e.clientY));
    window.addEventListener("pointerleave", () => {
      card.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
  </script>
</body>
</html>`
    },
    {
      id: "flip-card-3d",
      title: "بطاقة قابلة للقلب ثلاثية الأبعاد (3D Flip Card)",
      category: "Interactive 3D",
      language: "html",
      extension: "html",
      keywords: "3d flip بطاقة قلب وجهين backface-visibility hover تدوير",
      previewHtml: `<div style="height:76px;display:flex;align-items:center;justify-content:center;background:#070c17;border-radius:10px;border:1px solid rgba(56,189,248,0.35);color:#38bdf8;font-weight:800;font-size:12px;">3D Flip Card • Hover</div>`,
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>3D Flip Card</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #070c17;
      font-family: system-ui, sans-serif;
      perspective: 1000px;
    }
    .card {
      width: 240px;
      height: 150px;
      position: relative;
      transform-style: preserve-3d;
      transition: transform 0.7s cubic-bezier(0.4, 0.2, 0.2, 1);
      cursor: pointer;
    }
    .card:hover {
      transform: rotateY(180deg);
    }
    .side {
      position: absolute;
      inset: 0;
      backface-visibility: hidden;
      border-radius: 18px;
      display: grid;
      place-items: center;
      padding: 20px;
      text-align: center;
      border: 1px solid rgba(56, 189, 248, 0.4);
    }
    .front {
      background: #0f172a;
      color: #38bdf8;
      font-weight: 800;
      font-size: 18px;
    }
    .back {
      background: linear-gradient(135deg, #0284c7, #4f46e5);
      color: #fff;
      transform: rotateY(180deg);
      font-size: 14px;
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="side front">مرر المؤشر للقلب</div>
    <div class="side back">الوجه الخلفي للبطاقة بتأثير عمق ثلاثي الأبعاد</div>
  </div>
</body>
</html>`
    },
    {
      id: "carousel-3d-ring",
      title: "دوار صور وعناصر ثلاثي الأبعاد (3D Carousel)",
      category: "3D CSS",
      language: "html",
      extension: "html",
      keywords: "3d carousel دوار معرض صور اسطواني rotateY",
      previewHtml: `<div style="height:76px;display:flex;align-items:center;justify-content:center;background:#081021;border-radius:10px;border:1px solid rgba(129,140,248,0.35);color:#a5b4fc;font-weight:800;font-size:12px;">3D Ring Carousel</div>`,
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>3D Ring Carousel</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #070c17;
      perspective: 1100px;
      font-family: system-ui, sans-serif;
    }
    .ring {
      width: 110px;
      height: 75px;
      position: relative;
      transform-style: preserve-3d;
      animation: spinRing 12s infinite linear;
    }
    .ring:hover { animation-play-state: paused; }
    .item {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      background: rgba(99, 102, 241, 0.2);
      border: 1px solid rgba(129, 140, 248, 0.7);
      border-radius: 12px;
      color: #f8fafc;
      font-weight: 700;
    }
    .item:nth-child(1) { transform: rotateY(0deg) translateZ(140px); }
    .item:nth-child(2) { transform: rotateY(60deg) translateZ(140px); }
    .item:nth-child(3) { transform: rotateY(120deg) translateZ(140px); }
    .item:nth-child(4) { transform: rotateY(180deg) translateZ(140px); }
    .item:nth-child(5) { transform: rotateY(240deg) translateZ(140px); }
    .item:nth-child(6) { transform: rotateY(300deg) translateZ(140px); }
    @keyframes spinRing {
      from { transform: rotateX(-8deg) rotateY(0deg); }
      to   { transform: rotateX(-8deg) rotateY(360deg); }
    }
  </style>
</head>
<body>
  <div class="ring">
    <div class="item">01</div>
    <div class="item">02</div>
    <div class="item">03</div>
    <div class="item">04</div>
    <div class="item">05</div>
    <div class="item">06</div>
  </div>
</body>
</html>`
    },
    {
      id: "solar-orbit-3d",
      title: "مدارات كواكب ثلاثية الأبعاد (3D Orbital Rings)",
      category: "3D CSS",
      language: "html",
      extension: "html",
      keywords: "3d orbit planets space مدارات كواكب حلقات ذرة دوران فضاء",
      previewHtml: `<div style="height:76px;display:flex;align-items:center;justify-content:center;background:#070c17;border-radius:10px;border:1px solid rgba(56,189,248,0.3);color:#38bdf8;font-weight:800;font-size:12px;">3D Orbital Rings</div>`,
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>3D Orbital Rings</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #070c17;
      perspective: 800px;
    }
    .atom {
      width: 180px;
      height: 180px;
      position: relative;
      transform-style: preserve-3d;
    }
    .core {
      position: absolute;
      inset: 72px;
      border-radius: 50%;
      background: radial-gradient(circle, #38bdf8, #0284c7);
      box-shadow: 0 0 25px #38bdf8;
    }
    .orbit {
      position: absolute;
      inset: 0;
      border: 2px solid rgba(56, 189, 248, 0.5);
      border-radius: 50%;
      transform-style: preserve-3d;
    }
    .o1 { animation: rot1 4s linear infinite; }
    .o2 { animation: rot2 5s linear infinite; border-color: rgba(129, 140, 248, 0.5); }
    .o3 { animation: rot3 6s linear infinite; border-color: rgba(45, 212, 191, 0.5); }
    @keyframes rot1 {
      from { transform: rotateX(65deg) rotateY(20deg) rotateZ(0deg); }
      to   { transform: rotateX(65deg) rotateY(20deg) rotateZ(360deg); }
    }
    @keyframes rot2 {
      from { transform: rotateX(65deg) rotateY(-45deg) rotateZ(0deg); }
      to   { transform: rotateX(65deg) rotateY(-45deg) rotateZ(360deg); }
    }
    @keyframes rot3 {
      from { transform: rotateX(20deg) rotateY(65deg) rotateZ(0deg); }
      to   { transform: rotateX(20deg) rotateY(65deg) rotateZ(360deg); }
    }
  </style>
</head>
<body>
  <div class="atom">
    <div class="core"></div>
    <div class="orbit o1"></div>
    <div class="orbit o2"></div>
    <div class="orbit o3"></div>
  </div>
</body>
</html>`
    },
    {
      id: "isometric-stack-3d",
      title: "طبقات واجهة متراكبة (3D Isometric Layers)",
      category: "Interactive 3D",
      language: "html",
      extension: "html",
      keywords: "3d isometric طبقات واجهة تفاعل hover",
      previewHtml: `<div style="height:76px;display:flex;align-items:center;justify-content:center;background:#0b1326;border-radius:10px;border:1px solid rgba(45,212,191,0.35);color:#2dd4bf;font-weight:800;font-size:12px;">3D Isometric Stack</div>`,
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>3D Isometric Stack</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #070c17;
    }
    .stack {
      width: 160px;
      height: 160px;
      position: relative;
      transform: rotateX(55deg) rotateZ(-45deg);
      transform-style: preserve-3d;
      cursor: pointer;
    }
    .layer {
      position: absolute;
      inset: 0;
      border-radius: 18px;
      background: rgba(45, 212, 191, 0.15);
      border: 1.5px solid rgba(45, 212, 191, 0.6);
      transition: transform 0.4s ease;
    }
    .stack:hover .l1 { transform: translateZ(15px); }
    .stack:hover .l2 { transform: translateZ(45px); background: rgba(56, 189, 248, 0.25); }
    .stack:hover .l3 { transform: translateZ(75px); background: rgba(129, 140, 248, 0.35); }
  </style>
</head>
<body>
  <div class="stack">
    <div class="layer l1"></div>
    <div class="layer l2"></div>
    <div class="layer l3"></div>
  </div>
</body>
</html>`
    },
    {
      id: "floating-3d-sphere",
      title: "كرة ثلاثية الأبعاد عائمة",
      category: "3D CSS",
      language: "html",
      extension: "html",
      keywords: "3d sphere ball كرة كروية عائمة",
      previewHtml: `<div style="height:76px;display:grid;place-items:center;background:#070c17;border-radius:10px"><div style="width:45px;height:45px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#bae6fd,#0284c7,#082f49);box-shadow:0 0 25px #0ea5e9"></div></div>`,
      code: `<!DOCTYPE html>
<html lang="ar">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>3D Sphere</title>
<style>
body{margin:0;height:100vh;display:grid;place-items:center;background:#070c17}
.scene{perspective:600px}
.sphere{width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 30% 25%,#bae6fd,#0ea5e9 35%,#075985 70%,#082f49);box-shadow:inset -15px -15px 30px #0008,0 0 40px #0ea5e988;animation:float 3s ease-in-out infinite alternate}
@keyframes float{to{transform:translateY(-35px) rotateY(35deg)}}
</style>
</head>
<body><div class="scene"><div class="sphere"></div></div></body>
</html>`
    },
    {
      id: "pyramid-3d-spin",
      title: "هرم ثلاثي الأبعاد دوّار (3D Pyramid)",
      category: "3D CSS",
      language: "html",
      extension: "html",
      keywords: "3d pyramid هرم مثلث دوران ثلاثي الابعاد",
      previewHtml: `<div style="height:76px;display:flex;align-items:center;justify-content:center;background:#070c17;border-radius:10px;border:1px solid rgba(45,212,191,0.35);color:#2dd4bf;font-weight:800;font-size:12px;">3D Pyramid • CSS</div>`,
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>3D Pyramid</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #070c17;
      perspective: 800px;
    }
    .pyramid {
      width: 120px;
      height: 120px;
      position: relative;
      transform-style: preserve-3d;
      animation: spinPyr 8s linear infinite;
    }
    .side {
      position: absolute;
      width: 120px;
      height: 120px;
      background: linear-gradient(to bottom, rgba(45, 212, 191, 0.65), rgba(56, 189, 248, 0.15));
      clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
      transform-origin: bottom center;
    }
    .s1 { transform: translateZ(60px) rotateX(30deg); }
    .s2 { transform: rotateY(90deg) translateZ(60px) rotateX(30deg); }
    .s3 { transform: rotateY(180deg) translateZ(60px) rotateX(30deg); }
    .s4 { transform: rotateY(-90deg) translateZ(60px) rotateX(30deg); }
    @keyframes spinPyr {
      from { transform: rotateX(-15deg) rotateY(0deg); }
      to   { transform: rotateX(-15deg) rotateY(360deg); }
    }
  </style>
</head>
<body>
  <div class="pyramid">
    <div class="side s1"></div>
    <div class="side s2"></div>
    <div class="side s3"></div>
    <div class="side s4"></div>
  </div>
</body>
</html>`
    },
    {
      id: "3d-prism",
      title: "منشور ثلاثي الأبعاد دوّار",
      category: "3D CSS",
      language: "html",
      extension: "html",
      keywords: "3d prism منشور دوران هندسي",
      previewHtml: `<div style="height:76px;background:#070c17;display:grid;place-items:center;color:#38bdf8;font-size:28px">⬡</div>`,
      code: `<!DOCTYPE html>
<html lang="ar">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>3D Prism</title>
<style>
body{margin:0;height:100vh;display:grid;place-items:center;background:#070c17;perspective:700px}
.prism{width:100px;height:100px;position:relative;transform-style:preserve-3d;animation:rotate 8s linear infinite}
.side{position:absolute;inset:0;background:#38bdf833;border:2px solid #38bdf8;box-shadow:0 0 15px #38bdf8}
.side:nth-child(1){transform:rotateY(0deg) translateZ(50px)}
.side:nth-child(2){transform:rotateY(60deg) translateZ(50px)}
.side:nth-child(3){transform:rotateY(120deg) translateZ(50px)}
.side:nth-child(4){transform:rotateY(180deg) translateZ(50px)}
.side:nth-child(5){transform:rotateY(240deg) translateZ(50px)}
.side:nth-child(6){transform:rotateY(300deg) translateZ(50px)}
@keyframes rotate{to{transform:rotateX(360deg) rotateY(360deg)}}
</style>
</head>
<body><div class="prism"><div class="side"></div><div class="side"></div><div class="side"></div><div class="side"></div><div class="side"></div><div class="side"></div></div></body>
</html>`
    },
    {
      id: "css-3d-floating-diamond",
      title: "ماسة ثلاثية الأبعاد",
      category: "3D CSS",
      language: "html",
      extension: "html",
      keywords: "diamond 3d gem ماسة",
      previewHtml: `<div style="height:76px;background:#070c17;display:grid;place-items:center;color:#67e8f9;font-size:35px">◇</div>`,
      code: `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>3D Diamond</title>
<style>
body{margin:0;height:100vh;display:grid;place-items:center;background:#070c17;perspective:700px}
.diamond{width:100px;height:100px;position:relative;transform-style:preserve-3d;animation:float 4s ease-in-out infinite}
.face{position:absolute;inset:0;border:2px solid #67e8f9;background:#22d3ee22;box-shadow:0 0 20px #22d3ee55}
.face:nth-child(1){transform:rotateY(0deg) translateZ(50px)}
.face:nth-child(2){transform:rotateY(90deg) translateZ(50px)}
.face:nth-child(3){transform:rotateY(180deg) translateZ(50px)}
.face:nth-child(4){transform:rotateY(270deg) translateZ(50px)}
@keyframes float{0%,100%{transform:rotateX(20deg) rotateY(0) translateY(0)}50%{transform:rotateX(50deg) rotateY(180deg) translateY(-25px)}}
</style>
</head>
<body><div class="diamond"><div class="face"></div><div class="face"></div><div class="face"></div><div class="face"></div></div></body>
</html>`
    },
    {
      id: "perspective-grid-3d",
      title: "شبكة أرضية ثلاثية الأبعاد متحركة (3D Retro Grid)",
      category: "3D CSS",
      language: "html",
      extension: "html",
      keywords: "3d grid perspective grid cyberpunk شبكة أرضية مستقبلية منظور neon",
      previewHtml: `<div style="height:76px;display:flex;align-items:center;justify-content:center;background:#070c17;border-radius:10px;border:1px solid rgba(236,72,153,0.4);color:#f472b6;font-weight:800;font-size:12px;">3D Horizon Grid</div>`,
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>3D Horizon Grid</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      background: #070c17;
      overflow: hidden;
      perspective: 400px;
    }
    .grid-floor {
      position: absolute;
      inset: -50% -50% 0 -50%;
      background-image: 
        linear-gradient(to right, rgba(236, 72, 153, 0.35) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(236, 72, 153, 0.35) 1px, transparent 1px);
      background-size: 45px 45px;
      transform: rotateX(70deg);
      animation: moveGrid 2s linear infinite;
    }
    @keyframes moveGrid {
      from { background-position: 0 0; }
      to   { background-position: 0 45px; }
    }
  </style>
</head>
<body>
  <div class="grid-floor"></div>
</body>
</html>`
    },
    {
      id: "parallax-layers-3d",
      title: "عمق بارالاكس متعدد الطبقات (3D Mouse Parallax)",
      category: "Interactive 3D",
      language: "html",
      extension: "html",
      keywords: "parallax بارالاكس عمق طبقات ماوس تفاعلي",
      previewHtml: `<div style="height:76px;display:flex;align-items:center;justify-content:center;background:#0a1224;border-radius:10px;border:1px solid rgba(168,85,247,0.35);color:#c084fc;font-weight:800;font-size:12px;">3D Depth Parallax</div>`,
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>3D Mouse Parallax</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #070c17;
      overflow: hidden;
      font-family: system-ui, sans-serif;
    }
    .scene {
      position: relative;
      width: 280px;
      height: 180px;
      display: grid;
      place-items: center;
    }
    .p-layer {
      position: absolute;
      border-radius: 20px;
      transition: transform 0.1s ease-out;
    }
    .bg-box {
      inset: 0;
      background: rgba(168, 85, 247, 0.15);
      border: 1px solid rgba(168, 85, 247, 0.4);
    }
    .mid-circle {
      width: 90px;
      height: 90px;
      border-radius: 50%;
      background: rgba(56, 189, 248, 0.25);
    }
    .fg-text {
      color: #f8fafc;
      font-weight: 800;
      font-size: 20px;
    }
  </style>
</head>
<body>
  <div class="scene" id="scene">
    <div class="p-layer bg-box" data-depth="10"></div>
    <div class="p-layer mid-circle" data-depth="25"></div>
    <div class="p-layer fg-text" data-depth="45">تأثير العمق البصري</div>
  </div>
  <script>
    const layers = document.querySelectorAll(".p-layer");
    window.addEventListener("pointermove", (e) => {
      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;
      layers.forEach(el => {
        const d = el.dataset.depth;
        el.style.transform = \`translate(\${x * d}px, \${y * d}px)\`;
      });
    });
  </script>
</body>
</html>`
    },

    // --- Buttons & Interactive UI ---
    {
      id: "neon-glowing-button",
      title: "زر نيون متوهج",
      category: "CSS Effects",
      language: "html",
      extension: "html",
      keywords: "neon button glow زر متوهج اضاءة",
      previewHtml: `<div style="padding:24px;text-align:center;background:#070c17;border-radius:10px"><button style="background:#070c17;color:#38bdf8;border:1px solid #38bdf8;padding:10px 25px;border-radius:8px;box-shadow:0 0 15px #38bdf8">NEON BUTTON</button></div>`,
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Neon Button</title>
<style>
body{margin:0;min-height:100vh;display:grid;place-items:center;background:#070c17;font-family:Arial}
button{padding:16px 35px;background:transparent;color:#38bdf8;border:2px solid #38bdf8;border-radius:10px;font-size:18px;cursor:pointer;letter-spacing:2px;box-shadow:0 0 10px #38bdf8,inset 0 0 10px #38bdf8;transition:.3s}
button:hover{background:#38bdf8;color:#070c17;box-shadow:0 0 40px #38bdf8;transform:scale(1.08)}
</style>
</head>
<body><button>FORDEV</button></body>
</html>`
    },
    {
      id: "btn-3d-push",
      title: "زر ثلاثي الأبعاد قابل للضغط (3D Tactile Button)",
      category: "Interactive 3D",
      language: "html",
      extension: "html",
      keywords: "3d button زر ضغط تفاعلي shadow tactile",
      previewHtml: `<div style="height:76px;display:flex;align-items:center;justify-content:center;background:#070c17;border-radius:10px;border:1px solid rgba(56,189,248,0.3);color:#38bdf8;font-weight:800;font-size:12px;">3D Tactile Button</div>`,
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>3D Push Button</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #070c17;
      font-family: system-ui, sans-serif;
    }
    .btn-3d {
      padding: 16px 36px;
      font-size: 18px;
      font-weight: 800;
      color: #070c17;
      background: #38bdf8;
      border: none;
      border-radius: 14px;
      cursor: pointer;
      box-shadow: 0 8px 0 #0284c7, 0 15px 25px rgba(2, 132, 199, 0.4);
      transition: transform 0.1s ease, box-shadow 0.1s ease;
    }
    .btn-3d:active {
      transform: translateY(6px);
      box-shadow: 0 2px 0 #0284c7, 0 5px 10px rgba(2, 132, 199, 0.4);
    }
  </style>
</head>
<body>
  <button class="btn-3d">اضغط للتجربة</button>
</body>
</html>`
    },
    {
      id: "neumorphism-button",
      title: "زر بتأثير Neumorphism",
      category: "UI Design",
      language: "html",
      extension: "html",
      keywords: "neumorphism button زر ناعم",
      previewHtml: `<div style="height:76px;background:#1e293b;display:grid;place-items:center;border-radius:10px"><button style="padding:12px 25px;border:0;border-radius:12px;background:#1e293b;color:#38bdf8;box-shadow:5px 5px 10px #0b1220,-5px -5px 10px #334155">CLICK ME</button></div>`,
      code: `<!DOCTYPE html>
<html lang="ar">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Neumorphism</title>
<style>
body{margin:0;height:100vh;display:grid;place-items:center;background:#1e293b;font-family:Arial}
button{padding:20px 45px;border:0;border-radius:15px;background:#1e293b;color:#38bdf8;font-size:18px;box-shadow:8px 8px 16px #0b1220,-8px -8px 16px #334155;cursor:pointer;transition:.2s}
button:active{box-shadow:inset 6px 6px 12px #0b1220,inset -6px -6px 12px #334155;transform:scale(.97)}
</style>
</head>
<body><button>FORDEV</button></body>
</html>`
    },
    {
      id: "magnetic-button",
      title: "زر مغناطيسي ينجذب للمؤشر (Magnetic Hover Button)",
      category: "Interactive Effects",
      language: "html",
      extension: "html",
      keywords: "magnetic cursor button زر مغناطيسي حركة مؤشر تفاعلي",
      previewHtml: `<div style="height:76px;display:flex;align-items:center;justify-content:center;background:#0a1122;border-radius:10px;border:1px solid rgba(129,140,248,0.35);color:#818cf8;font-weight:800;font-size:12px;">Magnetic Button</div>`,
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Magnetic Button</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #070c17;
      font-family: system-ui, sans-serif;
    }
    .mag-btn {
      padding: 16px 32px;
      border-radius: 99px;
      border: 1px solid rgba(129, 140, 248, 0.6);
      background: rgba(129, 140, 248, 0.15);
      color: #f8fafc;
      font-weight: 800;
      font-size: 16px;
      cursor: pointer;
      transition: transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
  </style>
</head>
<body>
  <button class="mag-btn" id="mag">اقترب بالمؤشر</button>
  <script>
    const btn = document.getElementById("mag");
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.4;
      const y = (e.clientY - r.top - r.height / 2) * 0.4;
      btn.style.transform = \`translate(\${x}px, \${y}px)\`;
    });
    btn.addEventListener("pointerleave", () => {
      btn.style.transform = "translate(0, 0)";
    });
  </script>
</body>
</html>`
    },
    {
      id: "circular-menu",
      title: "قائمة دائرية تفاعلية",
      category: "Interactive UI",
      language: "html",
      extension: "html",
      keywords: "circular menu radial قائمة دائرية",
      previewHtml: `<div style="height:76px;background:#070c17;display:grid;place-items:center;border-radius:10px;color:#38bdf8;font-size:22px">✥</div>`,
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Circular Menu</title>
<style>
body{margin:0;height:100vh;display:grid;place-items:center;background:#070c17;font-family:Arial}
.menu{position:relative;width:240px;height:240px}
.main{position:absolute;left:85px;top:85px;width:70px;height:70px;border:0;border-radius:50%;background:#0284c7;color:white;font-size:25px;z-index:2;cursor:pointer}
.item{position:absolute;left:100px;top:100px;width:40px;height:40px;border-radius:50%;background:#818cf8;color:white;display:grid;place-items:center;opacity:0;transition:.4s;transform:translate(0,0)}
.menu.open .item{opacity:1}
.menu.open .item:nth-child(2){transform:translate(0,-90px)}
.menu.open .item:nth-child(3){transform:translate(90px,0)}
.menu.open .item:nth-child(4){transform:translate(0,90px)}
.menu.open .item:nth-child(5){transform:translate(-90px,0)}
</style>
</head>
<body>
<div class="menu" id="menu">
<button class="main" onclick="menu.classList.toggle('open')">+</button>
<div class="item">⌂</div><div class="item">★</div><div class="item">⚙</div><div class="item">✉</div>
</div>
</body>
</html>`
    },
    {
      id: "animated-sidebar",
      title: "قائمة جانبية متحركة",
      category: "Navigation UI",
      language: "html",
      extension: "html",
      keywords: "sidebar navigation menu قائمة جانبية",
      previewHtml: `<div style="height:76px;background:#070c17;display:flex;align-items:center;gap:10px;padding:10px;border-radius:10px"><div style="width:45px;height:55px;background:#172554;border-radius:8px"></div><span style="color:#38bdf8">☰ MENU</span></div>`,
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Animated Sidebar</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#070c17;color:white;font-family:Arial}
button{margin:20px;padding:12px 20px;background:#0284c7;color:white;border:0;border-radius:8px;cursor:pointer}
.sidebar{position:fixed;top:0;right:-260px;width:250px;height:100%;background:#111827;padding:30px 20px;transition:.4s;border-left:1px solid #38bdf8}
.sidebar.open{right:0}
.sidebar h2{color:#38bdf8}
.sidebar a{display:block;padding:15px;color:#cbd5e1;text-decoration:none;border-bottom:1px solid #334155}
.sidebar a:hover{color:#38bdf8}
</style>
</head>
<body>
<button onclick="toggleMenu()">☰ القائمة</button>
<div class="sidebar" id="sidebar"><h2>ForDev</h2><a href="#">الرئيسية</a><a href="#">المشاريع</a><a href="#">التصاميم</a><a href="#">الإعدادات</a></div>
<script>
function toggleMenu(){document.getElementById("sidebar").classList.toggle("open")}
</script>
</body>
</html>`
    },
    {
      id: "animated-toggle-switch",
      title: "مفتاح تشغيل وإيقاف متحرك",
      category: "UI Components",
      language: "html",
      extension: "html",
      keywords: "toggle switch dark light مفتاح تشغيل",
      previewHtml: `<div style="height:76px;background:#070c17;display:grid;place-items:center;border-radius:10px"><div style="width:55px;height:28px;border-radius:20px;background:#0284c7;padding:3px"><div style="width:22px;height:22px;border-radius:50%;background:white;margin-right:auto"></div></div></div>`,
      code: `<!DOCTYPE html>
<html lang="ar">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Toggle Switch</title>
<style>
body{margin:0;height:100vh;display:grid;place-items:center;background:#070c17;color:white;font-family:Arial;transition:.3s}
body.light{background:#e2e8f0;color:#0f172a}
.switch{width:75px;height:38px;border-radius:30px;background:#334155;padding:4px;cursor:pointer;transition:.3s}
.circle{width:30px;height:30px;border-radius:50%;background:white;transition:.3s}
.switch.active{background:#0284c7}
.switch.active .circle{transform:translateX(37px)}
</style>
</head>
<body>
<div style="text-align:center"><div class="switch" id="switch"><div class="circle"></div></div><p>Dark / Light Mode</p></div>
<script>
const sw=document.getElementById("switch");
sw.addEventListener("click",()=>{
sw.classList.toggle("active");
document.body.classList.toggle("light");
});
</script>
</body>
</html>`
    },
    {
      id: "notification-popup",
      title: "إشعار منبثق أنيق",
      category: "UI Components",
      language: "html",
      extension: "html",
      keywords: "notification toast popup اشعار منبثق",
      previewHtml: `<div style="height:76px;background:#070c17;display:grid;place-items:center;border-radius:10px"><div style="padding:12px;background:#172554;border:1px solid #38bdf8;border-radius:9px;color:white;font-size:12px">✓ تم بنجاح</div></div>`,
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Notification</title>
<style>
body{margin:0;height:100vh;display:grid;place-items:center;background:#070c17;font-family:Arial}
button{padding:14px 25px;border:0;border-radius:10px;background:#0284c7;color:white;cursor:pointer}
.toast{position:fixed;top:25px;right:20px;padding:16px 22px;background:#172554;color:white;border:1px solid #38bdf8;border-radius:12px;opacity:0;transform:translateX(120%);transition:.4s}
.toast.show{opacity:1;transform:translateX(0)}
</style>
</head>
<body>
<button onclick="showToast()">عرض الإشعار</button>
<div class="toast" id="toast">✓ تم تنفيذ العملية بنجاح</div>
<script>
function showToast(){
const toast=document.getElementById("toast");
toast.classList.add("show");
setTimeout(()=>toast.classList.remove("show"),3000);
}
</script>
</body>
</html>`
    },
    {
      id: "animated-progress-bar",
      title: "شريط تقدم متحرك",
      category: "UI Components",
      language: "html",
      extension: "html",
      keywords: "progress bar شريط تقدم نسبة",
      previewHtml: `<div style="padding:20px;background:#070c17;border-radius:10px"><div style="height:9px;background:#1e293b;border-radius:10px"><div style="height:9px;width:75%;background:#38bdf8;border-radius:10px"></div></div></div>`,
      code: `<!DOCTYPE html>
<html lang="ar">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Progress Bar</title>
<style>
body{margin:0;min-height:100vh;display:grid;place-items:center;background:#070c17;font-family:Arial;color:white}
.container{width:280px}
.track{height:15px;background:#1e293b;border-radius:20px;overflow:hidden}
.bar{height:100%;width:0;background:linear-gradient(90deg,#0284c7,#818cf8);border-radius:20px;transition:width 1.5s}
</style>
</head>
<body>
<div class="container"><h3>Loading Progress</h3><div class="track"><div class="bar" id="bar"></div></div><p id="value">0%</p></div>
<script>
let value=0;
const timer=setInterval(()=>{
value++;
document.getElementById("bar").style.width=value+"%";
document.getElementById("value").textContent=value+"%";
if(value>=100)clearInterval(timer);
},35);
</script>
</body>
</html>`
    },
    {
      id: "animated-counter",
      title: "عداد أرقام تصاعدي",
      category: "JavaScript UI",
      language: "html",
      extension: "html",
      keywords: "counter number count عداد أرقام",
      previewHtml: `<div style="height:76px;background:#070c17;display:grid;place-items:center;border-radius:10px;color:#38bdf8;font-size:28px;font-weight:bold">1250+</div>`,
      code: `<!DOCTYPE html>
<html lang="ar">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Animated Counter</title>
<style>
body{margin:0;height:100vh;display:grid;place-items:center;background:#070c17;font-family:Arial;color:#38bdf8}
.counter{text-align:center}
.number{font-size:65px;font-weight:bold}
p{color:#94a3b8}
</style>
</head>
<body>
<div class="counter"><div class="number" id="number">0</div><p>مشروع تم إنجازه</p></div>
<script>
const target=1250;
const element=document.getElementById("number");
let current=0;
const step=Math.ceil(target/100);
const timer=setInterval(()=>{
current=Math.min(current+step,target);
element.textContent=current.toLocaleString();
if(current>=target)clearInterval(timer);
},20);
</script>
</body>
</html>`
    },

    // --- Cards, Borders & Hover Effects ---
    {
      id: "glassmorphism-card",
      title: "بطاقة زجاجية متطورة",
      category: "Glassmorphism",
      language: "html",
      extension: "html",
      keywords: "glass card glassmorphism زجاج شفافية",
      previewHtml: `<div style="padding:20px;background:linear-gradient(135deg,#172554,#581c87);border-radius:10px"><div style="padding:15px;background:#ffffff20;border:1px solid #ffffff50;border-radius:12px;color:white;text-align:center">GLASS CARD</div></div>`,
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Glass Card</title>
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#172554,#581c87,#0f172a);font-family:Arial}
.card{width:290px;padding:30px;background:#ffffff18;border:1px solid #ffffff40;border-radius:22px;backdrop-filter:blur(15px);color:white;box-shadow:0 20px 50px #0005;text-align:center}
.card h2{color:#67e8f9}
.card p{line-height:1.8;color:#e2e8f0}
.card button{background:#38bdf8;border:0;padding:12px 25px;border-radius:9px;cursor:pointer}
</style>
</head>
<body>
<div class="card"><h2>ForDev Studio</h2><p>تصميم زجاجي احترافي بواجهة عصرية.</p><button>استكشف الآن</button></div>
</body>
</html>`
    },
    {
      id: "gradient-border-card",
      title: "بطاقة بإطار متدرج متحرك",
      category: "CSS Animation",
      language: "html",
      extension: "html",
      keywords: "gradient border animated إطار متدرج",
      previewHtml: `<div style="padding:20px;background:linear-gradient(90deg,#38bdf8,#a855f7,#ec4899);border-radius:12px"><div style="background:#070c17;padding:15px;color:white;text-align:center;border-radius:8px">GRADIENT BORDER</div></div>`,
      code: `<!DOCTYPE html>
<html lang="ar">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Gradient Border</title>
<style>
body{margin:0;min-height:100vh;display:grid;place-items:center;background:#070c17;font-family:Arial}
.card{width:260px;padding:3px;border-radius:18px;background:linear-gradient(45deg,#38bdf8,#a855f7,#ec4899,#38bdf8);background-size:300%;animation:gradient 4s linear infinite}
.content{background:#101827;padding:35px 20px;text-align:center;border-radius:16px;color:white}
@keyframes gradient{to{background-position:300% center}}
</style>
</head>
<body><div class="card"><div class="content"><h2>ForDev</h2><p>Creative Design</p></div></div></body>
</html>`
    },
    {
      id: "neon-border-spin",
      title: "إطار نيون دوّار حول البطاقة (Animated Conic Border)",
      category: "Website Animation",
      language: "html",
      extension: "html",
      keywords: "neon border إطار متحرك conic-gradient glow",
      previewHtml: `<div style="height:76px;display:flex;align-items:center;justify-content:center;background:#070c17;border-radius:10px;border:1px solid rgba(56,189,248,0.4);color:#38bdf8;font-weight:800;font-size:12px;">Spinning Neon Border</div>`,
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Spinning Neon Border</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #070c17;
      font-family: system-ui, sans-serif;
    }
    .neon-wrap {
      position: relative;
      width: 230px;
      height: 130px;
      border-radius: 18px;
      overflow: hidden;
      display: grid;
      place-items: center;
      padding: 2px;
    }
    .neon-wrap::before {
      content: "";
      position: absolute;
      width: 150%;
      height: 150%;
      background: conic-gradient(transparent, #38bdf8, #818cf8, transparent 40%);
      animation: rotateBorder 3s linear infinite;
    }
    .inner {
      position: relative;
      inset: 0;
      width: 100%;
      height: 100%;
      background: #0b1120;
      border-radius: 16px;
      display: grid;
      place-items: center;
      color: #f8fafc;
      font-weight: 800;
    }
    @keyframes rotateBorder {
      to { transform: rotate(360deg); }
    }
  </style>
</head>
<body>
  <div class="neon-wrap">
    <div class="inner">إطار نيون متحرك</div>
  </div>
</body>
</html>`
    },
    {
      id: "spotlight-card",
      title: "بطاقة بإضاءة تتبع المؤشر (Spotlight Card)",
      category: "Interactive Effects",
      language: "html",
      extension: "html",
      keywords: "spotlight card light mouse ضوء بطاقة إضاءة radial-gradient",
      previewHtml: `<div style="height:76px;background:radial-gradient(circle at 50% 50%,#164e63,#111827 65%);display:grid;place-items:center;border-radius:10px;color:white">SPOTLIGHT</div>`,
      code: `<!DOCTYPE html>
<html lang="ar">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Spotlight Card</title>
<style>
body{margin:0;height:100vh;display:grid;place-items:center;background:#070c17;font-family:Arial;color:white}
.card{width:260px;padding:35px;text-align:center;border:1px solid #334155;border-radius:20px;background:radial-gradient(circle at var(--x,50%) var(--y,50%),#0ea5e955,transparent 45%),#111827;transition:background .1s}
h2{color:#38bdf8}
</style>
</head>
<body>
<div class="card" id="card"><h2>ForDev</h2><p>Move your pointer</p></div>
<script>
const card=document.getElementById("card");
card.addEventListener("pointermove",e=>{
const r=card.getBoundingClientRect();
card.style.setProperty("--x",(e.clientX-r.left)+"px");
card.style.setProperty("--y",(e.clientY-r.top)+"px");
});
</script>
</body>
</html>`
    },
    {
      id: "mouse-follow-glow",
      title: "إضاءة تتبع مؤشر الماوس",
      category: "Interactive Effects",
      language: "html",
      extension: "html",
      keywords: "mouse follow glow cursor ضوء مؤشر",
      previewHtml: `<div style="height:76px;background:radial-gradient(circle at center,#164e63,#070c17 65%);display:grid;place-items:center;color:#38bdf8;border-radius:10px">MOVE MOUSE</div>`,
      code: `<!DOCTYPE html>
<html lang="ar">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Mouse Glow</title>
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:grid;place-items:center;background:#070c17;color:white;font-family:Arial;overflow:hidden}
.glow{position:fixed;width:260px;height:260px;border-radius:50%;background:radial-gradient(circle,#0ea5e955,transparent 70%);pointer-events:none;transform:translate(-50%,-50%)}
h1{position:relative;z-index:1;color:#38bdf8}
</style>
</head>
<body>
<div class="glow" id="glow"></div><h1>ForDev Studio</h1>
<script>
const glow=document.getElementById("glow");
window.addEventListener("pointermove",e=>{
glow.style.left=e.clientX+"px";
glow.style.top=e.clientY+"px";
});
</script>
</body>
</html>`
    },
    {
      id: "image-hover-zoom",
      title: "تأثير تكبير الصورة",
      category: "Image Effects",
      language: "html",
      extension: "html",
      keywords: "image zoom hover صورة تكبير",
      previewHtml: `<div style="height:76px;background:linear-gradient(135deg,#0e7490,#312e81);display:grid;place-items:center;color:white;border-radius:10px">IMAGE ZOOM</div>`,
      code: `<!DOCTYPE html>
<html lang="ar">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Image Zoom</title>
<style>
body{margin:0;min-height:100vh;display:grid;place-items:center;background:#070c17}
.frame{width:290px;height:190px;overflow:hidden;border-radius:18px;border:2px solid #38bdf8}
img{width:100%;height:100%;object-fit:cover;transition:transform .6s}
.frame:hover img{transform:scale(1.3)}
</style>
</head>
<body>
<div class="frame"><img src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=700" alt="Technology"></div>
</body>
</html>`
    },

    // --- Typography, Hero & Scroll Animations ---
    {
      id: "kinetic-hero-anim",
      title: "قسم افتتاحي متحرك (Kinetic Hero Animation)",
      category: "Website Animation",
      language: "html",
      extension: "html",
      keywords: "animation انيميشن حركة موقع hero keyframes wave",
      previewHtml: `<div style="height:76px;display:flex;align-items:center;justify-content:center;background:#091122;border-radius:10px;border:1px solid rgba(56,189,248,0.3);color:#818cf8;font-weight:800;font-size:12px;">Kinetic Hero • Motion</div>`,
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Website Animation</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #070c17;
      color: #f8fafc;
      font-family: system-ui, sans-serif;
      overflow: hidden;
    }
    .orb {
      position: absolute;
      width: 240px;
      height: 240px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(56,189,248,0.35), transparent 70%);
      animation: floatOrb 6s ease-in-out infinite alternate;
    }
    .hero-box {
      position: relative;
      z-index: 1;
      text-align: center;
      padding: 28px 22px;
      border-radius: 22px;
      background: rgba(15, 23, 42, 0.72);
      border: 1px solid rgba(148, 163, 184, 0.22);
      backdrop-filter: blur(10px);
    }
    .hero-box h1 {
      margin: 0 0 10px;
      font-size: 24px;
      animation: riseIn 0.8s ease both;
    }
    .hero-box p {
      margin: 0;
      color: #94a3b8;
      animation: riseIn 1.1s ease both;
    }
    @keyframes floatOrb {
      from { transform: translate(-40px, -25px) scale(0.95); }
      to   { transform: translate(40px, 25px) scale(1.12); }
    }
    @keyframes riseIn {
      from { opacity: 0; transform: translateY(16px); }
      to   { opacity: 1; transform: translateY(0); }
    }
  </style>
</head>
<body>
  <div class="orb"></div>
  <div class="hero-box">
    <h1>حركة سلسة لواجهة موقعك</h1>
    <p>انتقالات بصرية وخلفية متحركة متجاوبة مع الشاشات</p>
  </div>
</body>
</html>`
    },
    {
      id: "kinetic-marquee",
      title: "شريط نصي متحرك لا نهائي (Infinite Marquee)",
      category: "Website Animation",
      language: "html",
      extension: "html",
      keywords: "marquee شريط متحرك نصوص لا نهائي loop",
      previewHtml: `<div style="height:76px;display:flex;align-items:center;justify-content:center;background:#091122;border-radius:10px;border:1px solid rgba(56,189,248,0.25);color:#38bdf8;font-weight:800;font-size:12px;">Infinite Marquee</div>`,
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Infinite Marquee</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #070c17;
      color: #f8fafc;
      font-family: system-ui, sans-serif;
    }
    .marquee {
      width: 100%;
      overflow: hidden;
      background: rgba(56, 189, 248, 0.08);
      border-block: 1px solid rgba(56, 189, 248, 0.3);
      padding: 16px 0;
      display: flex;
    }
    .track {
      display: flex;
      gap: 40px;
      white-space: nowrap;
      animation: scrollText 10s linear infinite;
      font-weight: 800;
      font-size: 20px;
      color: #38bdf8;
    }
    @keyframes scrollText {
      from { transform: translateX(0); }
      to   { transform: translateX(50%); }
    }
  </style>
</head>
<body>
  <div class="marquee">
    <div class="track">
      <span>تصميم واجهات •</span>
      <span>حركات 3D •</span>
      <span>تطوير ويب حديث •</span>
      <span>تجربة مستخدم سلسة •</span>
      <span>تصميم واجهات •</span>
      <span>حركات 3D •</span>
      <span>تطوير ويب حديث •</span>
      <span>تجربة مستخدم سلسة •</span>
    </div>
  </div>
</body>
</html>`
    },
    {
      id: "typing-text-effect",
      title: "تأثير الكتابة الآلية",
      category: "Text Animation",
      language: "html",
      extension: "html",
      keywords: "typing text typewriter كتابة نص",
      previewHtml: `<div style="padding:25px;background:#070c17;color:#38bdf8;text-align:center;border-radius:10px;font-weight:bold">Hello Developer |</div>`,
      code: `<!DOCTYPE html>
<html lang="ar">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Typing Effect</title>
<style>
body{margin:0;min-height:100vh;display:grid;place-items:center;background:#070c17;color:#38bdf8;font-family:monospace}
h1{font-size:clamp(22px,6vw,40px)}
.cursor{display:inline-block;width:3px;height:35px;background:#38bdf8;animation:blink .7s infinite}
@keyframes blink{50%{opacity:0}}
</style>
</head>
<body><h1><span id="text"></span><span class="cursor"></span></h1>
<script>
const words=["Hello Developer","Welcome to ForDev","Create Something Amazing"];
let word=0,char=0,deleting=false;
function type(){
const current=words[word];
document.getElementById("text").textContent=current.substring(0,char);
if(!deleting&&char<current.length){char++;setTimeout(type,100)}
else if(!deleting){deleting=true;setTimeout(type,1200)}
else if(char>0){char--;setTimeout(type,45)}
else{deleting=false;word=(word+1)%words.length;setTimeout(type,300)}
}
type();
</script>
</body>
</html>`
    },
    {
      id: "animated-gradient-text",
      title: "نص بتدرج لوني متحرك",
      category: "Typography",
      language: "html",
      extension: "html",
      keywords: "gradient text animated نص ملون",
      previewHtml: `<div style="height:76px;background:#070c17;display:grid;place-items:center;border-radius:10px"><span style="font-weight:900;font-size:21px;background:linear-gradient(90deg,#38bdf8,#a855f7,#ec4899);background-clip:text;color:transparent">FORDEV</span></div>`,
      code: `<!DOCTYPE html>
<html lang="ar">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Gradient Text</title>
<style>
body{margin:0;height:100vh;display:grid;place-items:center;background:#070c17;font-family:Arial}
h1{font-size:clamp(40px,10vw,75px);font-weight:900;background:linear-gradient(90deg,#38bdf8,#818cf8,#ec4899,#38bdf8);background-size:300%;background-clip:text;-webkit-background-clip:text;color:transparent;animation:move 5s linear infinite}
@keyframes move{to{background-position:300% center}}
</style>
</head>
<body><h1>FORDEV</h1></body>
</html>`
    },
    {
      id: "stagger-list-reveal",
      title: "ظهور متتابع للعناصر (Staggered Cards Reveal)",
      category: "Website Animation",
      language: "html",
      extension: "html",
      keywords: "stagger ظهور متتابع بطاقات animation-delay",
      previewHtml: `<div style="height:76px;display:flex;align-items:center;justify-content:center;background:#091122;border-radius:10px;border:1px solid rgba(45,212,191,0.3);color:#2dd4bf;font-weight:800;font-size:12px;">Staggered Reveal</div>`,
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Staggered Reveal</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #070c17;
      font-family: system-ui, sans-serif;
    }
    .grid {
      display: flex;
      gap: 14px;
    }
    .box {
      width: 75px;
      height: 95px;
      border-radius: 14px;
      background: #0f172a;
      border: 1px solid rgba(45, 212, 191, 0.5);
      display: grid;
      place-items: center;
      color: #2dd4bf;
      font-weight: 800;
      opacity: 0;
      animation: popUp 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
    }
    .box:nth-child(1) { animation-delay: 0.1s; }
    .box:nth-child(2) { animation-delay: 0.25s; }
    .box:nth-child(3) { animation-delay: 0.4s; }
    @keyframes popUp {
      from { opacity: 0; transform: translateY(25px) scale(0.9); }
      to   { opacity: 1; transform: translateY(0) scale(1); }
    }
  </style>
</head>
<body>
  <div class="grid">
    <div class="box">01</div>
    <div class="box">02</div>
    <div class="box">03</div>
  </div>
</body>
</html>`
    },
    {
      id: "reveal-on-scroll",
      title: "ظهور العناصر عند التمرير",
      category: "Scroll Animation",
      language: "html",
      extension: "html",
      keywords: "scroll reveal animation ظهور التمرير",
      previewHtml: `<div style="height:76px;background:#070c17;display:grid;place-items:center;color:#38bdf8;border-radius:10px">SCROLL REVEAL</div>`,
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Scroll Reveal</title>
<style>
body{margin:0;background:#070c17;color:white;font-family:Arial;text-align:center}
section{min-height:100vh;display:grid;place-items:center}
.box{padding:40px;background:#111827;border:1px solid #38bdf8;border-radius:20px;opacity:0;transform:translateY(50px);transition:1s}
.box.visible{opacity:1;transform:translateY(0)}
h2{color:#38bdf8}
</style>
</head>
<body>
<section><div class="box"><h2>ForDev Studio</h2><p>مرحباً بك</p></div></section>
<section><div class="box"><h2>Creative Design</h2><p>تصميم وتطوير الويب</p></div></section>
<section><div class="box"><h2>Build Your Future</h2><p>ابدأ مشروعك الآن</p></div></section>
<script>
const observer=new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting)entry.target.classList.add("visible");
});
},{threshold:.3});
document.querySelectorAll(".box").forEach(box=>observer.observe(box));
</script>
</body>
</html>`
    },

    // --- Loaders & Pulses ---
    {
      id: "animated-loading-ring",
      title: "دائرة تحميل احترافية",
      category: "Loader Animation",
      language: "html",
      extension: "html",
      keywords: "loader loading spinner دائرة تحميل",
      previewHtml: `<div style="height:76px;background:#070c17;display:grid;place-items:center;border-radius:10px"><div style="width:35px;height:35px;border:4px solid #334155;border-top-color:#38bdf8;border-radius:50%"></div></div>`,
      code: `<!DOCTYPE html>
<html lang="ar">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Loading Ring</title>
<style>
body{margin:0;height:100vh;display:grid;place-items:center;background:#070c17}
.loader{width:90px;height:90px;border:7px solid #1e293b;border-top-color:#38bdf8;border-right-color:#818cf8;border-radius:50%;animation:spin 1s linear infinite;box-shadow:0 0 25px #38bdf855}
@keyframes spin{to{transform:rotate(360deg)}}
</style>
</head>
<body><div class="loader"></div></body>
</html>`
    },
    {
      id: "wave-bars-loader",
      title: "موجات صوتية وتحميل متحركة (Audio Wave Bars)",
      category: "Website Animation",
      language: "html",
      extension: "html",
      keywords: "loader wave موجات تحميل شريط صوتي",
      previewHtml: `<div style="height:76px;display:flex;align-items:center;justify-content:center;background:#070c17;border-radius:10px;border:1px solid rgba(56,189,248,0.3);color:#38bdf8;font-weight:800;font-size:12px;">Wave Loader Bars</div>`,
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Wave Loader</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #070c17;
    }
    .bars {
      display: flex;
      align-items: center;
      gap: 6px;
      height: 50px;
    }
    .bar {
      width: 7px;
      height: 16px;
      border-radius: 6px;
      background: #38bdf8;
      animation: wave 1s ease-in-out infinite;
    }
    .bar:nth-child(2) { animation-delay: 0.15s; }
    .bar:nth-child(3) { animation-delay: 0.3s; }
    .bar:nth-child(4) { animation-delay: 0.45s; }
    .bar:nth-child(5) { animation-delay: 0.6s; }
    @keyframes wave {
      0%, 100% { height: 14px; background: #0284c7; }
      50%      { height: 48px; background: #38bdf8; }
    }
  </style>
</head>
<body>
  <div class="bars">
    <div class="bar"></div>
    <div class="bar"></div>
    <div class="bar"></div>
    <div class="bar"></div>
    <div class="bar"></div>
  </div>
</body>
</html>`
    },
    {
      id: "3d-flipping-loader",
      title: "مكعب تحميل ثلاثي الأبعاد",
      category: "3D Animation",
      language: "html",
      extension: "html",
      keywords: "3d cube loader مكعب تحميل",
      previewHtml: `<div style="height:76px;background:#070c17;display:grid;place-items:center;border-radius:10px;color:#38bdf8">◇ 3D LOADER ◇</div>`,
      code: `<!DOCTYPE html>
<html lang="ar">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>3D Loader</title>
<style>
body{margin:0;height:100vh;display:grid;place-items:center;background:#070c17;perspective:600px}
.cube{width:70px;height:70px;position:relative;transform-style:preserve-3d;animation:spin 3s linear infinite}
.face{position:absolute;inset:0;background:#0ea5e955;border:2px solid #38bdf8;box-shadow:0 0 15px #38bdf8}
.front{transform:translateZ(35px)}
.back{transform:rotateY(180deg) translateZ(35px)}
.right{transform:rotateY(90deg) translateZ(35px)}
.left{transform:rotateY(-90deg) translateZ(35px)}
.top{transform:rotateX(90deg) translateZ(35px)}
.bottom{transform:rotateX(-90deg) translateZ(35px)}
@keyframes spin{to{transform:rotateX(360deg) rotateY(360deg)}}
</style>
</head>
<body>
<div class="cube"><div class="face front"></div><div class="face back"></div><div class="face right"></div><div class="face left"></div><div class="face top"></div><div class="face bottom"></div></div>
</body>
</html>`
    },
    {
      id: "pulse-radar-waves",
      title: "نبضات رادار دائرية (Radar Pulse Rings)",
      category: "Website Animation",
      language: "html",
      extension: "html",
      keywords: "radar pulse نبض دوائر إشعار موقع",
      previewHtml: `<div style="height:76px;display:flex;align-items:center;justify-content:center;background:#091122;border-radius:10px;border:1px solid rgba(56,189,248,0.3);color:#38bdf8;font-weight:800;font-size:12px;">Radar Pulse Rings</div>`,
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Radar Pulse</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #070c17;
    }
    .radar {
      position: relative;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: #38bdf8;
    }
    .ring {
      position: absolute;
      inset: 0;
      border-radius: 50%;
      border: 2px solid #38bdf8;
      animation: pulseOut 2.4s ease-out infinite;
    }
    .ring:nth-child(2) { animation-delay: 0.8s; }
    .ring:nth-child(3) { animation-delay: 1.6s; }
    @keyframes pulseOut {
      from { transform: scale(1); opacity: 0.9; }
      to   { transform: scale(5.5); opacity: 0; }
    }
  </style>
</head>
<body>
  <div class="radar">
    <div class="ring"></div>
    <div class="ring"></div>
    <div class="ring"></div>
  </div>
</body>
</html>`
    },

    // --- Backgrounds, SVG & Canvas ---
    {
      id: "liquid-blob-morph",
      title: "شكل سائل متحول باستمرار (Liquid Blob Morph)",
      category: "Website Animation",
      language: "html",
      extension: "html",
      keywords: "blob morph سائل شكل متحول border-radius animation",
      previewHtml: `<div style="height:76px;display:flex;align-items:center;justify-content:center;background:#070c17;border-radius:10px;border:1px solid rgba(129,140,248,0.35);color:#818cf8;font-weight:800;font-size:12px;">Liquid Blob Morph</div>`,
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Liquid Blob</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #070c17;
    }
    .blob {
      width: 170px;
      height: 170px;
      background: linear-gradient(135deg, #38bdf8, #818cf8);
      animation: morph 6s ease-in-out infinite alternate;
      box-shadow: 0 0 40px rgba(56, 189, 248, 0.35);
    }
    @keyframes morph {
      0%   { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; transform: rotate(0deg); }
      50%  { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
      100% { border-radius: 50% 50% 30% 70% / 40% 70% 40% 60%; transform: rotate(90deg); }
    }
  </style>
</head>
<body>
  <div class="blob"></div>
</body>
</html>`
    },
    {
      id: "animated-wave-background",
      title: "خلفية أمواج متحركة",
      category: "Background Animation",
      language: "html",
      extension: "html",
      keywords: "wave waves background موج خلفية",
      previewHtml: `<div style="height:76px;background:linear-gradient(160deg,#0c4a6e,#070c17);border-radius:10px;display:grid;place-items:center;color:white">WAVE BACKGROUND</div>`,
      code: `<!DOCTYPE html>
<html lang="ar">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Wave Background</title>
<style>
*{box-sizing:border-box}
body{margin:0;height:100vh;display:grid;place-items:center;background:#070c17;overflow:hidden;font-family:Arial;color:white}
.wave{position:absolute;bottom:-120px;left:-50%;width:200%;height:250px;border-radius:45%;background:#0284c755;animation:wave 9s linear infinite}
.wave.two{background:#38bdf833;animation-duration:13s;bottom:-150px}
h1{z-index:1}
@keyframes wave{to{transform:rotate(360deg)}}
</style>
</head>
<body><div class="wave"></div><div class="wave two"></div><h1>ForDev Waves</h1></body>
</html>`
    },
    {
      id: "floating-bubbles",
      title: "فقاعات متحركة بالخلفية",
      category: "Background Effects",
      language: "html",
      extension: "html",
      keywords: "bubbles particles فقاعات جسيمات",
      previewHtml: `<div style="height:76px;background:#070c17;display:flex;justify-content:space-around;align-items:end;border-radius:10px"><i style="width:18px;height:18px;border-radius:50%;background:#38bdf8"></i><i style="width:30px;height:30px;border-radius:50%;background:#818cf8"></i><i style="width:12px;height:12px;border-radius:50%;background:#0ea5e9"></i></div>`,
      code: `<!DOCTYPE html>
<html lang="ar">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Floating Bubbles</title>
<style>
*{box-sizing:border-box}
body{margin:0;height:100vh;overflow:hidden;background:#070c17;font-family:Arial;color:white;display:grid;place-items:center}
.bubble{position:absolute;bottom:-60px;border:1px solid #38bdf8;border-radius:50%;background:#38bdf822;animation:rise linear infinite}
h1{z-index:1}
@keyframes rise{to{transform:translateY(-110vh) translateX(60px);opacity:0}}
</style>
</head>
<body>
<h1>Floating Bubbles</h1>
<script>
for(let i=0;i<25;i++){
const b=document.createElement("div");
b.className="bubble";
const s=10+Math.random()*35;
b.style.width=s+"px";
b.style.height=s+"px";
b.style.left=Math.random()*100+"%";
b.style.animationDuration=5+Math.random()*10+"s";
b.style.animationDelay=-Math.random()*12+"s";
document.body.appendChild(b);
}
</script>
</body>
</html>`
    },
    {
      id: "canvas-particle-network",
      title: "شبكة جسيمات تفاعلية",
      category: "Canvas Animation",
      language: "html",
      extension: "html",
      keywords: "canvas particles network جسيمات شبكة",
      previewHtml: `<div style="height:76px;background:#070c17;display:grid;place-items:center;color:#38bdf8;border-radius:10px">PARTICLE NETWORK</div>`,
      code: `<!DOCTYPE html>
<html lang="ar">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Particle Network</title>
<style>
*{margin:0;padding:0}
body{background:#070c17;overflow:hidden}
canvas{display:block}
</style>
</head>
<body>
<canvas id="canvas"></canvas>
<script>
const canvas=document.getElementById("canvas");
const ctx=canvas.getContext("2d");
let particles=[];
function resize(){
canvas.width=innerWidth;
canvas.height=innerHeight;
}
resize();
addEventListener("resize",resize);
for(let i=0;i<65;i++){
particles.push({
x:Math.random()*innerWidth,
y:Math.random()*innerHeight,
vx:(Math.random()-.5)*.8,
vy:(Math.random()-.5)*.8
});
}
function animate(){
ctx.clearRect(0,0,canvas.width,canvas.height);
particles.forEach((p,i)=>{
p.x+=p.vx;p.y+=p.vy;
if(p.x<0||p.x>canvas.width)p.vx*=-1;
if(p.y<0||p.y>canvas.height)p.vy*=-1;
ctx.fillStyle="#38bdf8";
ctx.beginPath();
ctx.arc(p.x,p.y,2,0,Math.PI*2);
ctx.fill();
particles.slice(i+1).forEach(q=>{
const d=Math.hypot(p.x-q.x,p.y-q.y);
if(d<120){
ctx.strokeStyle="rgba(56,189,248,"+(1-d/120)*.5+")";
ctx.beginPath();
ctx.moveTo(p.x,p.y);
ctx.lineTo(q.x,q.y);
ctx.stroke();
}
});
});
requestAnimationFrame(animate);
}
animate();
</script>
</body>
</html>`
    },
    {
      id: "canvas-fireworks",
      title: "ألعاب نارية تفاعلية",
      category: "Canvas Effects",
      language: "html",
      extension: "html",
      keywords: "fireworks canvas العاب نارية انفجار",
      previewHtml: `<div style="height:76px;background:#070c17;display:grid;place-items:center;color:#facc15;border-radius:10px">✦ FIREWORKS ✦</div>`,
      code: `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Fireworks</title>
<style>
body{margin:0;background:#070c17;overflow:hidden}
canvas{display:block}
</style>
</head>
<body>
<canvas id="c"></canvas>
<script>
const c=document.getElementById("c");
const ctx=c.getContext("2d");
function resize(){c.width=innerWidth;c.height=innerHeight}
resize();addEventListener("resize",resize);
let particles=[];
function burst(x,y){
const color="hsl("+Math.random()*360+",100%,65%)";
for(let i=0;i<65;i++){
const a=Math.random()*Math.PI*2;
const speed=1+Math.random()*5;
particles.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,life:1,color});
}
}
addEventListener("pointerdown",e=>burst(e.clientX,e.clientY));
function animate(){
ctx.fillStyle="rgba(7,12,23,.2)";
ctx.fillRect(0,0,c.width,c.height);
particles=particles.filter(p=>p.life>0);
particles.forEach(p=>{
p.x+=p.vx;p.y+=p.vy;p.vy+=.04;p.life-=.012;
ctx.globalAlpha=p.life;
ctx.fillStyle=p.color;
ctx.beginPath();ctx.arc(p.x,p.y,3,0,Math.PI*2);ctx.fill();
});
ctx.globalAlpha=1;
requestAnimationFrame(animate);
}
animate();
</script>
</body>
</html>`
    },
    {
      id: "canvas-particle-explosion",
      title: "انفجار الجسيمات",
      category: "Canvas Effects",
      language: "html",
      extension: "html",
      keywords: "particle explosion جسيمات انفجار",
      previewHtml: `<div style="height:76px;background:#070c17;display:grid;place-items:center;color:#f97316;border-radius:10px">✹ PARTICLES</div>`,
      code: `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Particle Explosion</title>
<style>
body{margin:0;background:#070c17;overflow:hidden}
canvas{display:block}
</style>
</head>
<body>
<canvas id="c"></canvas>
<script>
const c=document.getElementById("c"),ctx=c.getContext("2d");
function resize(){c.width=innerWidth;c.height=innerHeight}
resize();addEventListener("resize",resize);
let particles=[];
function explode(x,y){
for(let i=0;i<45;i++){
const a=Math.random()*Math.PI*2;
const s=Math.random()*6+1;
particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:1});
}
}
addEventListener("pointerdown",e=>explode(e.clientX,e.clientY));
function draw(){
ctx.clearRect(0,0,c.width,c.height);
particles=particles.filter(p=>p.life>0);
particles.forEach(p=>{
p.x+=p.vx;p.y+=p.vy;p.life-=.018;
ctx.globalAlpha=p.life;
ctx.fillStyle="#"+Math.floor(Math.random()*16777215).toString(16).padStart(6,"0");
ctx.fillRect(p.x,p.y,4,4);
});
ctx.globalAlpha=1;
requestAnimationFrame(draw);
}
draw();
</script>
</body>
</html>`
    },
    {
      id: "canvas-fluid-gradient",
      title: "خلفية تدرجات سائلة",
      category: "Canvas Animation",
      language: "html",
      extension: "html",
      keywords: "fluid gradient canvas سائل الوان",
      previewHtml: `<div style="height:76px;background:radial-gradient(circle at 30% 30%,#0ea5e9,#7c3aed,#070c17);border-radius:10px"></div>`,
      code: `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Fluid Gradient</title>
<style>
body{margin:0;background:#070c17;overflow:hidden}
canvas{width:100%;height:100vh;display:block}
</style>
</head>
<body>
<canvas id="c"></canvas>
<script>
const c=document.getElementById("c"),ctx=c.getContext("2d");
function resize(){c.width=innerWidth;c.height=innerHeight}
resize();addEventListener("resize",resize);
let t=0;
function draw(){
t+=.008;
ctx.clearRect(0,0,c.width,c.height);
const colors=["#0284c7","#7c3aed","#ec4899"];
colors.forEach((color,i)=>{
const x=c.width/2+Math.sin(t+i*2)*c.width*.25;
const y=c.height/2+Math.cos(t*1.2+i)*c.height*.25;
const g=ctx.createRadialGradient(x,y,5,x,y,c.width*.4);
g.addColorStop(0,color);
g.addColorStop(1,"transparent");
ctx.fillStyle=g;
ctx.fillRect(0,0,c.width,c.height);
});
requestAnimationFrame(draw);
}
draw();
</script>
</body>
</html>`
    },
    {
      id: "canvas-audio-visualizer",
      title: "محلل صوتي بصري",
      category: "Audio Visualization",
      language: "html",
      extension: "html",
      keywords: "audio visualizer sound waves محلل صوت",
      previewHtml: `<div style="height:76px;background:#070c17;display:flex;align-items:center;justify-content:center;gap:4px">${Array.from({length:13},(_,i)=>`<i style="height:${15+(i*17)%43}px;width:4px;background:#38bdf8;border-radius:5px"></i>`).join("")}</div>`,
      code: `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Audio Visualizer</title>
<style>
body{margin:0;background:#070c17;color:white;display:grid;place-items:center;min-height:100vh;font-family:Arial}
button{padding:12px 25px;background:#0284c7;color:white;border:0;border-radius:8px}
canvas{display:block;margin-top:20px;max-width:100%}
</style>
</head>
<body>
<div>
<button id="start">تشغيل الميكروفون</button>
<canvas id="c" width="320" height="160"></canvas>
</div>
<script>
const c=document.getElementById("c");
const ctx=c.getContext("2d");
document.getElementById("start").onclick=async()=>{
try{
const stream=await navigator.mediaDevices.getUserMedia({audio:true});
const audio=new AudioContext();
const source=audio.createMediaStreamSource(stream);
const analyser=audio.createAnalyser();
analyser.fftSize=128;
source.connect(analyser);
const data=new Uint8Array(analyser.frequencyBinCount);
function draw(){
requestAnimationFrame(draw);
analyser.getByteFrequencyData(data);
ctx.clearRect(0,0,c.width,c.height);
data.forEach((v,i)=>{
const h=v/255*130;
ctx.fillStyle="#38bdf8";
ctx.fillRect(i*5,c.height-h,3,h);
});
}
draw();
}catch(e){alert("تعذر الوصول إلى الميكروفون")}
};
</script>
</body>
</html>`
    },
    {
      id: "canvas-sound-wave",
      title: "موجة صوتية متحركة",
      category: "Canvas Animation",
      language: "html",
      extension: "html",
      keywords: "sound wave audio موجة صوت",
      previewHtml: `<div style="height:76px;background:#070c17;display:grid;place-items:center;color:#38bdf8;font-size:24px">〰〰〰</div>`,
      code: `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Sound Wave</title>
<style>
body{margin:0;height:100vh;display:grid;place-items:center;background:#070c17}
canvas{width:100%;max-width:600px}
</style>
</head>
<body>
<canvas id="c" width="600" height="200"></canvas>
<script>
const c=document.getElementById("c"),ctx=c.getContext("2d");
let t=0;
function draw(){
ctx.clearRect(0,0,c.width,c.height);
ctx.beginPath();
for(let x=0;x<c.width;x++){
const y=100+Math.sin(x*.035+t)*30*Math.sin(x*.008);
if(x===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
}
ctx.strokeStyle="#38bdf8";
ctx.lineWidth=3;ctx.shadowBlur=15;ctx.shadowColor="#38bdf8";
ctx.stroke();ctx.shadowBlur=0;
t+=.06;
requestAnimationFrame(draw);
}
draw();
</script>
</body>
</html>`
    },
    {
      id: "canvas-starfield",
      title: "فضاء النجوم المتحركة",
      category: "Space Effects",
      language: "html",
      extension: "html",
      keywords: "starfield space stars فضاء نجوم",
      previewHtml: `<div style="height:76px;background:#020617;color:white;display:grid;place-items:center;border-radius:10px">✦ · ✧ · ✦</div>`,
      code: `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Starfield</title>
<style>
body{margin:0;background:#020617;overflow:hidden}
canvas{display:block}
</style>
</head>
<body>
<canvas id="c"></canvas>
<script>
const c=document.getElementById("c"),ctx=c.getContext("2d");
function resize(){c.width=innerWidth;c.height=innerHeight}
resize();addEventListener("resize",resize);
const stars=Array.from({length:220},()=>({
x:Math.random()*c.width,
y:Math.random()*c.height,
r:Math.random()*1.8+.3,
speed:Math.random()*1.3+.2
}));
function draw(){
ctx.fillStyle="#020617";ctx.fillRect(0,0,c.width,c.height);
stars.forEach(s=>{
s.y+=s.speed;
if(s.y>c.height){s.y=0;s.x=Math.random()*c.width}
ctx.fillStyle="white";
ctx.globalAlpha=.4+Math.random()*.6;
ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill();
});
ctx.globalAlpha=1;
requestAnimationFrame(draw);
}
draw();
</script>
</body>
</html>`
    },
    {
      id: "canvas-ripple-effect",
      title: "تأثير التموج المائي",
      category: "Canvas Effects",
      language: "html",
      extension: "html",
      keywords: "ripple water effect تموج مائي",
      previewHtml: `<div style="height:76px;background:radial-gradient(circle,#38bdf8 1px,transparent 3px),#082f49;background-size:20px 20px;border-radius:10px"></div>`,
      code: `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Ripple Effect</title>
<style>
body{margin:0;background:#082f49;overflow:hidden}
canvas{display:block}
</style>
</head>
<body>
<canvas id="c"></canvas>
<script>
const c=document.getElementById("c"),ctx=c.getContext("2d");
function resize(){c.width=innerWidth;c.height=innerHeight}
resize();addEventListener("resize",resize);
let rings=[];
addEventListener("pointerdown",e=>rings.push({x:e.clientX,y:e.clientY,r:0,alpha:1}));
function draw(){
ctx.clearRect(0,0,c.width,c.height);
rings.forEach(r=>{
r.r+=1.8;r.alpha-=.012;
ctx.strokeStyle="rgba(125,211,252,"+r.alpha+")";
ctx.lineWidth=2;
ctx.beginPath();ctx.arc(r.x,r.y,r.r,0,Math.PI*2);ctx.stroke();
});
rings=rings.filter(r=>r.alpha>0);
requestAnimationFrame(draw);
}
draw();
</script>
</body>
</html>`
    },
    {
      id: "canvas-matrix-rain",
      title: "تأثير Matrix الرقمي",
      category: "Canvas Effects",
      language: "html",
      extension: "html",
      keywords: "matrix rain digital code مطر رقمي",
      previewHtml: `<div style="height:76px;background:#020b08;color:#22c55e;display:grid;place-items:center;font-family:monospace;border-radius:10px">0101010101</div>`,
      code: `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Matrix Rain</title>
<style>
body{margin:0;background:black;overflow:hidden}
canvas{display:block}
</style>
</head>
<body>
<canvas id="c"></canvas>
<script>
const c=document.getElementById("c"),ctx=c.getContext("2d");
let drops=[];
function resize(){
c.width=innerWidth;c.height=innerHeight;
drops=Array(Math.ceil(c.width/18)).fill(0);
}
resize();addEventListener("resize",resize);
function draw(){
ctx.fillStyle="rgba(0,0,0,.08)";
ctx.fillRect(0,0,c.width,c.height);
ctx.fillStyle="#22c55e";
ctx.font="16px monospace";
drops.forEach((y,i)=>{
ctx.fillText(Math.floor(Math.random()*2),i*18,y*18);
drops[i]=y*18>c.height&&Math.random()>.97?0:y+1;
});
requestAnimationFrame(draw);
}
draw();
</script>
</body>
</html>`
    },
    {
      id: "svg-animated-logo",
      title: "شعار SVG متحرك",
      category: "SVG Animation",
      language: "html",
      extension: "html",
      keywords: "svg logo animation شعار متحرك",
      previewHtml: `<div style="height:76px;background:#070c17;display:grid;place-items:center;color:#38bdf8;font-weight:bold;font-size:22px">FORDEV</div>`,
      code: `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>SVG Logo</title>
<style>
body{margin:0;height:100vh;display:grid;place-items:center;background:#070c17}
svg{width:180px;overflow:visible}
path{fill:none;stroke:#38bdf8;stroke-width:5;stroke-linecap:round;stroke-dasharray:300;stroke-dashoffset:300;animation:draw 3s ease forwards}
@keyframes draw{to{stroke-dashoffset:0}}
</style>
</head>
<body>
<svg viewBox="0 0 200 100">
<path d="M70 20 L30 50 L70 80 M130 20 L170 50 L130 80 M110 20 L90 80"/>
</svg>
</body>
</html>`
    },
    {
      id: "svg-morphing-shape",
      title: "تحول الأشكال SVG",
      category: "SVG Animation",
      language: "html",
      extension: "html",
      keywords: "svg morph shape تحول الاشكال",
      previewHtml: `<div style="height:76px;background:#070c17;display:grid;place-items:center;color:#a78bfa;font-size:35px">◉</div>`,
      code: `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>SVG Morph</title>
<style>
body{margin:0;height:100vh;display:grid;place-items:center;background:#070c17}
svg{width:180px;height:180px}
.shape{fill:#38bdf8;transform-origin:center;animation:morph 4s ease-in-out infinite alternate}
@keyframes morph{
0%{transform:rotate(0) scale(1)}
50%{transform:rotate(90deg) scale(.7)}
100%{transform:rotate(180deg) scale(1.1)}
}
</style>
</head>
<body>
<svg viewBox="0 0 200 200">
<path class="shape" d="M100 10 L190 100 L100 190 L10 100 Z"/>
</svg>
</body>
</html>`
    },
    {
      id: "canvas-spiral-art",
      title: "فن هندسي حلزوني",
      category: "Generative Art",
      language: "html",
      extension: "html",
      keywords: "spiral generative art فن هندسي",
      previewHtml: `<div style="height:76px;background:#070c17;display:grid;place-items:center;color:#a78bfa;font-size:30px">◎</div>`,
      code: `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Spiral Art</title>
<style>
body{margin:0;background:#070c17;display:grid;place-items:center;height:100vh}
canvas{max-width:100%;max-height:100%;width:500px;height:500px}
</style>
</head>
<body>
<canvas id="c" width="500" height="500"></canvas>
<script>
const c=document.getElementById("c"),ctx=c.getContext("2d");
let t=0;
function draw(){
ctx.fillStyle="#070c17";ctx.fillRect(0,0,500,500);
ctx.save();ctx.translate(250,250);
for(let i=0;i<400;i++){
const a=i*.12+t;
const r=i*.38;
ctx.fillStyle="hsl("+(i+t*20)%360+",90%,65%)";
ctx.beginPath();
ctx.arc(Math.cos(a)*r,Math.sin(a)*r,2,0,Math.PI*2);
ctx.fill();
}
ctx.restore();
t+=.02;
requestAnimationFrame(draw);
}
draw();
</script>
</body>
</html>`
    },
    {
      id: "webgl-rotating-triangle",
      title: "مثلث ثلاثي الأبعاد WebGL",
      category: "WebGL",
      language: "html",
      extension: "html",
      keywords: "webgl triangle 3d مثلث",
      previewHtml: `<div style="height:76px;background:#070c17;display:grid;place-items:center;color:#38bdf8;font-size:34px">△</div>`,
      code: `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>WebGL Triangle</title>
<style>
body{margin:0;background:#070c17;display:grid;place-items:center;height:100vh}
canvas{width:300px;height:300px;max-width:100%}
</style>
</head>
<body>
<canvas id="c"></canvas>
<script>
const c=document.getElementById("c");
const gl=c.getContext("webgl");
if(!gl){document.body.innerHTML="WebGL غير مدعوم";throw Error("WebGL unavailable")}
const vs=gl.createShader(gl.VERTEX_SHADER);
gl.shaderSource(vs,\`
attribute vec2 position;
uniform float angle;
void main(){
float a=angle;
gl_Position=vec4(
position.x*cos(a)-position.y*sin(a),
position.x*sin(a)+position.y*cos(a),0.0,1.0);
}\`);
gl.compileShader(vs);
const fs=gl.createShader(gl.FRAGMENT_SHADER);
gl.shaderSource(fs,\`
precision mediump float;
void main(){gl_FragColor=vec4(.2,.7,1.,1.);}
\`);
gl.compileShader(fs);
const program=gl.createProgram();
gl.attachShader(program,vs);gl.attachShader(program,fs);
gl.linkProgram(program);gl.useProgram(program);
const buffer=gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,.7,-.6,-.5,.6,-.5]),gl.STATIC_DRAW);
const loc=gl.getAttribLocation(program,"position");
gl.enableVertexAttribArray(loc);
gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
const angle=gl.getUniformLocation(program,"angle");
function draw(t){
gl.viewport(0,0,c.width,c.height);
gl.clearColor(.027,.047,.09,1);gl.clear(gl.COLOR_BUFFER_BIT);
gl.uniform1f(angle,t*.001);
gl.drawArrays(gl.TRIANGLES,0,3);
requestAnimationFrame(draw);
}
draw(0);
</script>
</body>
</html>`
    },
    {
      id: "canvas-generative-circles",
      title: "لوحة دوائر فنية مولدة",
      category: "Generative Art",
      language: "html",
      extension: "html",
      keywords: "generative circles art دوائر فن",
      previewHtml: `<div style="height:76px;background:#070c17;display:grid;place-items:center;color:#818cf8;font-size:30px">◉ ◉ ◉</div>`,
      code: `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Generative Circles</title>
<style>
body{margin:0;background:#070c17;overflow:hidden}
canvas{display:block}
</style>
</head>
<body>
<canvas id="c"></canvas>
<script>
const c=document.getElementById("c"),ctx=c.getContext("2d");
function resize(){c.width=innerWidth;c.height=innerHeight}
resize();addEventListener("resize",resize);
function draw(){
ctx.clearRect(0,0,c.width,c.height);
for(let i=0;i<45;i++){
const x=Math.random()*c.width;
const y=Math.random()*c.height;
const r=5+Math.random()*50;
ctx.strokeStyle="hsla("+(180+Math.random()*100)+",90%,65%,.4)";
ctx.lineWidth=1.5;
ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.stroke();
}
}
draw();
c.addEventListener("click",draw);
</script>
</body>
</html>`
    },
    {
      id: "canvas-3d-terrain",
      title: "تضاريس ثلاثية الأبعاد Canvas",
      category: "Generative Art",
      language: "html",
      extension: "html",
      keywords: "terrain landscape 3d تضاريس",
      previewHtml: `<div style="height:76px;background:linear-gradient(160deg,#0c4a6e,#070c17);display:grid;place-items:center;color:#67e8f9;border-radius:10px">3D TERRAIN</div>`,
      code: `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Terrain Lines</title>
<style>
body{margin:0;background:#070c17;overflow:hidden}
canvas{display:block}
</style>
</head>
<body>
<canvas id="c"></canvas>
<script>
const c=document.getElementById("c"),ctx=c.getContext("2d");
function resize(){c.width=innerWidth;c.height=innerHeight}
resize();addEventListener("resize",resize);
let t=0;
function draw(){
ctx.fillStyle="#070c17";ctx.fillRect(0,0,c.width,c.height);
for(let z=0;z<22;z++){
ctx.beginPath();
for(let x=0;x<c.width;x+=5){
const y=c.height*.48+z*12+Math.sin(x*.012+t+z*.3)*25;
if(x===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
}
ctx.strokeStyle="rgba(56,189,248,"+(1-z/25)+")";
ctx.stroke();
}
t+=.025;
requestAnimationFrame(draw);
}
draw();
</script>
</body>
</html>`
    },
    {
      id: "canvas-mouse-trail",
      title: "أثر ضوئي يتبع اللمس",
      category: "Interactive Effects",
      language: "html",
      extension: "html",
      keywords: "mouse trail touch cursor اثر ضوئي",
      previewHtml: `<div style="height:76px;background:#070c17;display:grid;place-items:center;color:#38bdf8;border-radius:10px">✦ CURSOR TRAIL</div>`,
      code: `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Mouse Trail</title>
<style>
body{margin:0;background:#070c17;overflow:hidden;touch-action:pan-y}
canvas{display:block}
</style>
</head>
<body>
<canvas id="c"></canvas>
<script>
const c=document.getElementById("c"),ctx=c.getContext("2d");
function resize(){c.width=innerWidth;c.height=innerHeight}
resize();addEventListener("resize",resize);
let points=[];
addEventListener("pointermove",e=>{
points.push({x:e.clientX,y:e.clientY,life:1});
});
function draw(){
ctx.clearRect(0,0,c.width,c.height);
points=points.filter(p=>p.life>0);
points.forEach(p=>{
ctx.globalAlpha=p.life;
ctx.fillStyle="#38bdf8";
ctx.shadowBlur=15;ctx.shadowColor="#38bdf8";
ctx.beginPath();ctx.arc(p.x,p.y,5*p.life,0,Math.PI*2);ctx.fill();
p.life-=.025;
});
ctx.globalAlpha=1;ctx.shadowBlur=0;
requestAnimationFrame(draw);
}
draw();
</script>
</body>
</html>`
    },
    {
      id: "canvas-animated-clock",
      title: "ساعة رقمية متوهجة",
      category: "JavaScript UI",
      language: "html",
      extension: "html",
      keywords: "digital clock ساعة رقمية",
      previewHtml: `<div style="height:76px;background:#070c17;display:grid;place-items:center;color:#38bdf8;font-size:25px;font-family:monospace">12:45:30</div>`,
      code: `<!DOCTYPE html>
<html lang="ar">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Digital Clock</title>
<style>
body{margin:0;height:100vh;display:grid;place-items:center;background:#070c17;font-family:monospace}
.clock{font-size:clamp(35px,9vw,65px);color:#38bdf8;text-shadow:0 0 15px #38bdf8;letter-spacing:4px}
</style>
</head>
<body>
<div class="clock" id="clock">00:00:00</div>
<script>
function update(){
const now=new Date();
document.getElementById("clock").textContent=
[now.getHours(),now.getMinutes(),now.getSeconds()]
.map(n=>String(n).padStart(2,"0")).join(":");
}
update();
setInterval(update,1000);
</script>
</body>
</html>`
    },
    {
      id: "canvas-animated-bars",
      title: "أعمدة بيانية متحركة",
      category: "Data Visualization",
      language: "html",
      extension: "html",
      keywords: "animated chart bars بيانات رسم بياني",
      previewHtml: `<div style="height:76px;background:#070c17;display:flex;align-items:end;justify-content:center;gap:8px;padding:10px">${[25,45,35,60,48,65].map(h=>`<i style="width:17px;height:${h}%;background:#38bdf8;border-radius:4px 4px 0 0"></i>`).join("")}</div>`,
      code: `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Animated Chart</title>
<style>
body{margin:0;min-height:100vh;display:grid;place-items:center;background:#070c17;font-family:Arial}
.chart{height:220px;width:min(90vw,400px);display:flex;align-items:end;justify-content:space-around;gap:10px;padding:20px;background:#111827;border-radius:15px}
.bar{flex:1;background:linear-gradient(#38bdf8,#6366f1);border-radius:7px 7px 0 0;animation:grow 1s ease-out backwards;transform-origin:bottom}
.bar:nth-child(1){height:35%;animation-delay:.1s}
.bar:nth-child(2){height:70%;animation-delay:.2s}
.bar:nth-child(3){height:50%;animation-delay:.3s}
.bar:nth-child(4){height:90%;animation-delay:.4s}
.bar:nth-child(5){height:60%;animation-delay:.5s}
@keyframes grow{from{transform:scaleY(0)}to{transform:scaleY(1)}}
</style>
</head>
<body>
<div class="chart"><div class="bar"></div><div class="bar"></div><div class="bar"></div><div class="bar"></div><div class="bar"></div></div>
</body>
</html>`
    }
  ];

  // إزالة أي تكرار في id وضمان سلامة البيانات
  const UNIQUE_ITEMS = Array.from(
    new Map(ITEMS.map((item) => [item.id, item])).values()
  );

  function resolveItem(idOrItem) {
    if (!idOrItem) return null;
    if (typeof idOrItem === "object" && idOrItem.code) return idOrItem;
    return UNIQUE_ITEMS.find((item) => item.id === String(idOrItem)) || null;
  }

  function sanitizeFilename(name, fallback = "fordev-snippet", ext = "html") {
    const clean = String(name || fallback)
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/gi, "-")
      .replace(/^-+|-+$/g, "");
    const safeBase = clean || fallback;
    const safeExt = String(ext || "html").replace(/^\.+/, "") || "html";
    return `${safeBase}.${safeExt}`;
  }

  function search(query = "") {
    const q = String(query || "").trim().toLowerCase();
    if (!q) return UNIQUE_ITEMS.slice();

    return UNIQUE_ITEMS.filter((item) => {
      const hay = [
        item.title,
        item.category,
        item.keywords || "",
        item.id
      ].join(" ").toLowerCase();

      return hay.includes(q);
    });
  }

  function byCategory(category = "") {
    const c = String(category || "").trim().toLowerCase();
    if (!c || c === "all") return UNIQUE_ITEMS.slice();
    return UNIQUE_ITEMS.filter(
      (item) => String(item.category || "").toLowerCase() === c
    );
  }

  function getById(id) {
    return UNIQUE_ITEMS.find((item) => item.id === String(id)) || null;
  }

  function getCategories() {
    return Array.from(new Set(UNIQUE_ITEMS.map((item) => item.category)));
  }

  function downloadItem(idOrItem, customFilename = "") {
    const item = resolveItem(idOrItem);
    if (!item || typeof item.code !== "string") return false;

    const filename = sanitizeFilename(
      customFilename || item.id,
      item.id || "snippet",
      item.extension || "html"
    );

    const blob = new Blob([item.code], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return true;
  }

  async function copyCode(idOrItem) {
    const item = resolveItem(idOrItem);
    if (!item || typeof item.code !== "string") return false;

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(item.code);
        return true;
      } catch (_) {
        // ننتقل للطريقة الاحتياطية في حال رفض الصلاحية
      }
    }

    try {
      const ta = document.createElement("textarea");
      ta.value = item.code;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return Boolean(ok);
    } catch (_) {
      return false;
    }
  }

  const libraryAPI = {
    items: UNIQUE_ITEMS,
    search,
    byCategory,
    getById,
    getCategories,
    downloadItem,
    copyCode
  };

  window.ForDevAnimationLibrary = libraryAPI;
  window.ForDev3DAnimationLibrary = libraryAPI;
  window.ForDevAdvancedEffectsLibrary = libraryAPI;
})();
