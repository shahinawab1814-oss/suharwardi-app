export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "AI assistant is not configured. Add GEMINI_API_KEY in Vercel Environment Variables." });
  }

  try {
    const upstream = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req.body || {}),
      }
    );

    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      return res.status(upstream.status).json({
        error: data?.error?.message || "The AI service could not complete the request."
      });
    }

    const reply = data?.candidates?.[0]?.content?.parts?.map(part => part.text || "").join("\\n") || "";
    return res.status(200).json({ reply });
  } catch (error) {
    return res.status(500).json({ error: "Unable to reach the AI service." });
  }
}
