const COMPILER_IDS = {
  py: "python-3.14",
  python: "python-3.14",
  php: "php-8.5",
  java: "openjdk-25",
  cpp: "g++-15",
  cc: "g++-15",
  cs: "dotnet-csharp-10",
  csharp: "dotnet-csharp-10",
  sql: "sqlite-3",
  ts: "typescript-deno",
  typescript: "typescript-deno",
  go: "go-1.26",
  rs: "rust-1.93",
  rust: "rust-1.93",
  js: "nodejs-24",
  javascript: "nodejs-24"
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const apiKey = process.env.ONLINECOMPILER_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: "ONLINECOMPILER_API_KEY غير مضبوط في متغيرات البيئة على Vercel."
    });
  }

  const { ext = "", code = "", stdin = "" } = req.body || {};
  const cleanExt = String(ext).toLowerCase().trim();
  const compiler = COMPILER_IDS[cleanExt];

  if (!compiler) {
    return res.status(400).json({
      error: `الامتداد (.${cleanExt || "unknown"}) غير مدعوم في جدول المترجمات.`
    });
  }

  try {
    const response = await fetch("https://api.onlinecompiler.io/api/run-code-sync/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        compiler,
        code,
        stdin: stdin || ""
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data?.message || data?.error || `فشل طلب OnlineCompiler (HTTP ${response.status})`
      });
    }

    const compileErr = data.compile_output || data.compileStderr || "";
    const stdout = data.stdout || "";
    const stderr = data.stderr || "";
    const exitCode = typeof data.exit_code === "number" ? data.exit_code : (data.exitCode ?? 0);
    const combined = [compileErr, stdout, stderr].filter(Boolean).join("\n").trim();
    const isError = Boolean(compileErr || stderr || exitCode !== 0);

    return res.status(200).json({
      output: combined,
      isError,
      status: isError ? `Exit ${exitCode}` : "OK"
    });
  } catch (err) {
    return res.status(500).json({
      error: `خطأ في الاتصال بخادم OnlineCompiler: ${err.message}`
    });
  }
}
