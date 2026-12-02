const JUDGE0_LANGUAGE_IDS = {
  py: 71,    // Python (3.8.1)
  python: 71,
  php: 68,   // PHP (7.4.1)
  java: 62,  // Java (OpenJDK 13.0.1)
  cpp: 54,   // C++ (GCC 9.2.0)
  cc: 54,
  cs: 51,    // C# (Mono 6.6.0.161)
  csharp: 51,
  sql: 82,   // SQL (SQLite 3.27.2)
  ts: 74,    // TypeScript (3.7.4)
  typescript: 74,
  go: 60,    // Go (1.13.5)
  rs: 73,    // Rust (1.40.0)
  rust: 73,
  js: 63,    // JavaScript (Node.js 12.14.0)
  javascript: 63
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const apiKey = process.env.JUDGE0_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: "JUDGE0_API_KEY غير مضبوط في متغيرات البيئة على Vercel."
    });
  }

  const { ext = "", code = "", stdin = "" } = req.body || {};
  const cleanExt = String(ext).toLowerCase().trim();
  const languageId = JUDGE0_LANGUAGE_IDS[cleanExt];

  if (!languageId) {
    return res.status(400).json({
      error: `الامتداد (.${cleanExt || "unknown"}) غير مدعوم في جدول اللغات.`
    });
  }

  try {
    const response = await fetch(
      "https://judge0-ce.p.rapidapi.com/submissions?base64_encoded=false&wait=true",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-RapidAPI-Key": apiKey,
          "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com"
        },
        body: JSON.stringify({
          language_id: languageId,
          source_code: code,
          stdin: stdin || ""
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data?.message || `فشل طلب Judge0 (HTTP ${response.status})`
      });
    }

    const compileOut = data.compile_output || "";
    const stdout = data.stdout || "";
    const stderr = data.stderr || "";
    const message = data.message || "";
    const combined = [compileOut, message, stdout, stderr].filter(Boolean).join("\n").trim();
    const isError = Boolean(compileOut || stderr || (data.status && data.status.id >= 6));

    return res.status(200).json({
      output: combined,
      isError,
      status: data.status?.description || "Done"
    });
  } catch (err) {
    return res.status(500).json({
      error: `خطأ في الاتصال بالخادم الوسيط: ${err.message}`
    });
  }
}
