// Cloudflare Worker: keeps your AI API key secret and marks PET writing.
// Deploy: Cloudflare dashboard → Workers & Pages → Create → Worker → paste this file → Deploy.
// Then Settings → Variables and Secrets → add ONE secret:
//   ANTHROPIC_API_KEY  (Claude, from console.anthropic.com)   or   GEMINI_API_KEY (Google AI Studio)
// Optional variables: MODEL (model name), ALLOWED_ORIGINS (default https://28huyenhuynh.github.io)
// Finally put the Worker URL into window.AI_FEEDBACK_URL in firebase-config.js.

const SYSTEM = `You are an experienced Cambridge B1 Preliminary (PET) writing examiner and a kind teacher for a Vietnamese learner.
Mark the answer with the official B1 Preliminary assessment scales: Content, Communicative Achievement, Organisation, Language (each 0-5).
Be accurate and fair for B1 level: do not expect C1 language; reward clear communication.
Reply with JSON only, no markdown, in exactly this shape:
{"scores":{"content":0,"communicative":0,"organisation":0,"language":0},
 "summary_vi":"2-3 câu nhận xét chung bằng tiếng Việt",
 "strengths":["điểm tốt bằng tiếng Việt"],
 "improve":["điều cần cải thiện bằng tiếng Việt, cụ thể"],
 "corrections":[{"wrong":"exact words from the answer","right":"corrected words","why":"giải thích ngắn bằng tiếng Việt"}],
 "improved":"the same answer rewritten at a good B1/B2 level, keeping the student's ideas, about 100-120 words"}
Give at most 8 corrections, the most important first. For an email, check that every note is answered. For a story, check it starts with the given sentence.`;

export default {
  async fetch(req, env) {
    const allowed = (env.ALLOWED_ORIGINS || "https://28huyenhuynh.github.io").split(",").map((s) => s.trim());
    const origin = req.headers.get("Origin") || "";
    const cors = { "Access-Control-Allow-Origin": allowed.includes(origin) ? origin : allowed[0], "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Vary": "Origin" };
    const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { ...cors, "Content-Type": "application/json" } });
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (req.method !== "POST" || !allowed.includes(origin)) return json({ error: "forbidden" }, 403);

    let b; try { b = await req.json(); } catch (e) { return json({ error: "bad json" }, 400); }
    const text = String(b.text || "").slice(0, 4000);
    if (text.split(/\s+/).length < 15) return json({ error: "too short" }, 400);
    const user = `Task type: ${b.type}\nTask:\n${String(b.prompt || "").slice(0, 2000)}\n${(b.notes || []).length ? "Notes to answer: " + b.notes.join(" | ") + "\n" : ""}${b.mustBegin ? "Story must begin with: " + b.mustBegin + "\n" : ""}\nStudent's answer:\n${text}`;

    let out = "";
    try {
      if (env.ANTHROPIC_API_KEY) {
        const r = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: { "x-api-key": env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" },
          body: JSON.stringify({ model: env.MODEL || "claude-haiku-5-5", max_tokens: 1800, system: SYSTEM, messages: [{ role: "user", content: user }] })
        });
        const d = await r.json(); if (!r.ok) return json({ error: (d.error && d.error.message) || "AI error" }, 502);
        out = (d.content || []).map((c) => c.text || "").join("");
      } else if (env.GEMINI_API_KEY) {
        const model = env.MODEL || "gemini-2.5-flash";
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${env.GEMINI_API_KEY}`, {
          method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ systemInstruction: { parts: [{ text: SYSTEM }] }, contents: [{ role: "user", parts: [{ text: user }] }], generationConfig: { responseMimeType: "application/json", temperature: 0.3 } })
        });
        const d = await r.json(); if (!r.ok) return json({ error: (d.error && d.error.message) || "AI error" }, 502);
        out = (((d.candidates || [])[0] || {}).content || { parts: [] }).parts.map((p) => p.text || "").join("");
      } else return json({ error: "no API key set on the worker" }, 500);
      const m = out.match(/\{[\s\S]*\}/); return json(JSON.parse(m ? m[0] : out));
    } catch (e) { return json({ error: "could not read AI reply" }, 502); }
  }
};
