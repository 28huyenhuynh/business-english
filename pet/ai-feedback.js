// Instant writing feedback for PET Writing.
// 1) Always: PET checks (length, layout, task rules, linking words) + grammar/spelling from LanguageTool (free public API).
// 2) Optional: AI marking through your own proxy (see ai-worker.js). Set window.AI_FEEDBACK_URL in firebase-config.js.
(function () {
  "use strict";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const words = (t) => (String(t).match(/[A-Za-zÀ-ỹ0-9']+/g) || []);
  const norm = (t) => String(t).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim();
  const LINKERS = ["but", "because", "so", "also", "however", "although", "then", "after that", "finally", "first", "when", "while", "if", "which", "who", "as well", "too", "for example", "in the end", "suddenly", "luckily", "unfortunately", "what's more", "in my opinion", "that's why", "so that", "even though", "before", "after", "until"];
  const IRREG = ["was", "were", "went", "saw", "had", "came", "took", "got", "made", "said", "told", "found", "thought", "felt", "left", "ran", "began", "knew", "heard", "met", "gave", "bought", "brought", "could", "sat", "stood", "lost", "won", "ate", "drank", "wrote", "spoke", "woke", "fell", "became", "kept", "put", "did"];

  function petChecks(task, text) {
    const w = words(text), n = w.length, lines = text.trim().split(/\n/).map((x) => x.trim()).filter(Boolean);
    const paras = text.trim().split(/\n\s*\n/).filter((p) => p.trim()).length;
    const low = " " + norm(text) + " ", out = [];
    const ok = (good, msg, tip) => out.push({ good, msg, tip: good ? "" : tip });
    ok(n >= 80 && n <= 140, `Độ dài: ${n} từ`, n < 80 ? "Viết thêm cho đủ khoảng 100 từ. Bài quá ngắn thường thiếu ý và bị trừ điểm Content." : "Bài hơi dài. Trên 140 từ dễ sai nhiều hơn và tốn thời gian, hãy viết gọn lại.");
    ok(paras >= 3 || lines.length >= 4, `Chia đoạn: ${Math.max(paras, 1)} đoạn`, "Chia bài thành 3-5 đoạn ngắn (mở, thân, kết). Bấm Enter 2 lần để xuống đoạn.");
    const usedLinks = LINKERS.filter((l) => low.includes(" " + l + " "));
    ok(usedLinks.length >= 4, `Từ nối: ${usedLinks.length ? usedLinks.join(", ") : "chưa có"}`, "Dùng thêm từ nối khác nhau: because, so, but, however, although, when, which…");
    if (task.type === "email") {
      ok(/^(hi|hello|dear|hey)\b/i.test(lines[0] || ""), "Câu chào mở đầu email", "Mở đầu bằng Hi + tên (ví dụ: Hi Alex,).");
      ok(/(see you|best wishes|love|bye|take care|write (back )?soon|regards|looking forward|cheers|speak soon|talk soon)/i.test(lines.slice(-3).join(" ")), "Câu kết thư", "Kết thư bằng một câu như See you soon! / Write back soon! rồi ký tên.");
      (task.notes || []).forEach((note, i) => {
        const nl = note.toLowerCase(); let sig = null, tip = "";
        if (/suggest|recommend|idea/.test(nl)) { sig = /(why don't|how about|what about|you should|you could|we could|let's|i suggest|i recommend|i'd recommend|try)/i.test(text); tip = "Chưa thấy câu gợi ý (Why don't we…? / How about…? / You should…)."; }
        else if (/explain|why|reason/.test(nl)) { sig = /(because|so |as |since |that's why)/i.test(text); tip = "Chưa thấy phần giải thích lý do (because / so / that's why)."; }
        else if (/^yes|^no/.test(nl)) { sig = /\b(yes|no|of course|sure|definitely|i'm afraid|unfortunately)\b/i.test(text); tip = "Ý này cần trả lời rõ Yes/No trước khi nói thêm."; }
        else if (/offer|help/.test(nl)) { sig = /(i can|i could|i'll|i will|i'd be happy)/i.test(text); tip = "Chưa thấy câu đề nghị giúp (I can… / I'd be happy to…)."; }
        if (sig === null) out.push({ good: null, msg: `Ý ${i + 1} "${note}": hãy tự kiểm tra đã trả lời chưa` });
        else ok(sig, `Ý ${i + 1} "${note}"`, tip);
      });
    }
    if (task.type === "article") {
      ok((lines[0] || "").split(/\s+/).length <= 8 && !/[.!]$/.test(lines[0] || ""), "Có tiêu đề bài viết", "Article nên có tiêu đề ngắn ở dòng đầu (không chấm câu).");
      ok(/\?/.test(text), "Có câu hỏi thu hút người đọc", "Thử mở bài bằng một câu hỏi: Have you ever…? / Do you…?");
      ok(/(i think|in my opinion|personally|for me|i believe|i love|i like|my favourite)/i.test(text), "Nêu ý kiến cá nhân", "Thêm ý kiến cá nhân: In my opinion… / Personally, I think…");
    }
    if (task.type === "story") {
      if (task.mustBegin) ok(norm(text).startsWith(norm(task.mustBegin).slice(0, Math.min(40, norm(task.mustBegin).length))), "Bắt đầu đúng câu đề cho", `Story phải bắt đầu nguyên văn bằng câu: "${task.mustBegin}". Sai câu mở đầu bị trừ điểm nặng.`);
      const past = w.filter((x) => /ed$/i.test(x) || IRREG.includes(x.toLowerCase())).length;
      ok(past >= 6, `Dùng thì quá khứ: ${past} động từ`, "Truyện kể nên dùng thì quá khứ (went, saw, was walking, had never seen…).");
      ok(/(in the end|finally|at last|that's why|since then|i'll never forget|from that day)/i.test(text), "Có kết thúc rõ ràng", "Thêm câu kết: In the end… / I'll never forget that day.");
    }
    const uniq = new Set(w.map((x) => x.toLowerCase())).size;
    return { n, paras, links: usedLinks, checks: out, variety: n ? uniq / n : 0 };
  }

  async function grammar(text) {
    const body = new URLSearchParams({ text, language: "en-GB", level: "default" });
    const ctrl = new AbortController(); const tm = setTimeout(() => ctrl.abort(), 15000);
    try {
      const r = await fetch("https://api.languagetool.org/v2/check", { method: "POST", body, signal: ctrl.signal });
      if (!r.ok) throw new Error("HTTP " + r.status);
      const d = await r.json();
      return (d.matches || []).filter((m) => {
        const id = m.rule && m.rule.id || "", w = text.substr(m.offset, m.length);
        if (/WHITESPACE|EN_QUOTES|DASH_RULE|COMMA_PARENTHESIS|COMMA_COMPOUND_SENTENCE|PUNCTUATION_PARAGRAPH_END/.test(id)) return false;
        if ((m.rule && m.rule.issueType) === "misspelling" && /^[A-ZÀ-Ỹ]/.test(w)) return false; // names of people and places
        return true;
      }).slice(0, 25).map((m) => ({
        wrong: text.substr(m.offset, m.length), fix: (m.replacements || []).slice(0, 3).map((x) => x.value), msg: m.message, ctx: m.context ? m.context.text : "", type: m.rule && m.rule.issueType || ""
      }));
    } finally { clearTimeout(tm); }
  }

  function estimate(task, pc, errs) {
    const dens = errs ? errs.length / Math.max(pc.n, 1) * 100 : null;
    const bad = pc.checks.filter((c) => c.good === false).length;
    const clamp = (x) => Math.max(0, Math.min(5, Math.round(x)));
    let content = 5 - (pc.n < 80 ? 1.5 : 0) - pc.checks.filter((c) => c.good === false && /Ý |Bắt đầu đúng|câu hỏi thu hút/.test(c.msg)).length * 1.2 - pc.checks.filter((c) => c.good === null).length * 0.5;
    let comm = 5 - pc.checks.filter((c) => c.good === false && /chào|kết thư|tiêu đề|ý kiến|kết thúc/.test(c.msg)).length;
    let org = (pc.paras >= 3 ? 3 : 2) + (pc.links.length >= 6 ? 2 : pc.links.length >= 4 ? 1 : 0);
    let lang = dens == null ? null : (dens < 1 && pc.links.length >= 5 ? 5 : dens < 3 ? 4 : dens < 5 ? 3 : dens < 8 ? 2 : 1) - (pc.variety < 0.45 ? 1 : 0);
    return { content: clamp(content), comm: clamp(comm), org: clamp(org), lang: lang == null ? null : clamp(lang), dens, bad };
  }

  async function aiMark(task, text) {
    const url = window.AI_FEEDBACK_URL; if (!url) return null;
    const ctrl = new AbortController(); const tm = setTimeout(() => ctrl.abort(), 45000);
    try {
      const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: task.type, prompt: task.prompt, notes: task.notes || [], mustBegin: task.mustBegin || "", text }), signal: ctrl.signal });
      if (!r.ok) throw new Error("HTTP " + r.status);
      return await r.json();
    } finally { clearTimeout(tm); }
  }

  function render(res) {
    const s = res.scores, sc = (v) => v == null ? "?" : v;
    const total = s.lang == null ? null : s.content + s.comm + s.org + s.lang;
    let h = `<div class="autofb"><div class="autofb-head"><b>🤖 Nhận xét tự động</b> <span class="muted small">${new Date(res.t).toLocaleString()}</span></div>`;
    if (res.ai && res.ai.scores) {
      const a = res.ai.scores, at = ["content", "communicative", "organisation", "language"].reduce((n, k) => n + (+a[k] || 0), 0);
      h += `<div class="aiblock"><b>✨ AI chấm theo tiêu chí Cambridge: ${at}/20</b>
        <div class="scores4"><span>Content <b>${a.content}</b>/5</span><span>Communicative <b>${a.communicative}</b>/5</span><span>Organisation <b>${a.organisation}</b>/5</span><span>Language <b>${a.language}</b>/5</span></div>
        ${res.ai.summary_vi ? `<p>${esc(res.ai.summary_vi)}</p>` : ""}
        ${(res.ai.strengths || []).length ? `<p><b>Điểm tốt:</b></p><ul>${res.ai.strengths.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        ${(res.ai.improve || []).length ? `<p><b>Cần cải thiện:</b></p><ul>${res.ai.improve.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        ${(res.ai.corrections || []).length ? `<p><b>Sửa lỗi:</b></p><table class="fbtable"><tr><th>Viết</th><th>Sửa</th><th>Vì sao</th></tr>${res.ai.corrections.map((c) => `<tr><td class="lowtxt">${esc(c.wrong)}</td><td class="goodtxt">${esc(c.right)}</td><td>${esc(c.why)}</td></tr>`).join("")}</table>` : ""}
        ${res.ai.improved ? `<details><summary>Xem bản viết lại (giữ ý của bạn)</summary><p>${esc(res.ai.improved).replace(/\n/g, "<br>")}</p></details>` : ""}</div>`;
    } else if (res.aiError) h += `<p class="muted small">Chưa gọi được AI (${esc(res.aiError)}). Dưới đây là nhận xét tự động cơ bản.</p>`;
    h += `<div class="scores4"><span>Content ~<b>${sc(s.content)}</b>/5</span><span>Communicative ~<b>${sc(s.comm)}</b>/5</span><span>Organisation ~<b>${sc(s.org)}</b>/5</span><span>Language ~<b>${sc(s.lang)}</b>/5</span>${total != null ? `<span>Tổng ước lượng ~<b>${total}</b>/20</span>` : ""}</div>
      <p class="muted small">Điểm máy ước lượng từ các tiêu chí bên dưới, chỉ để tham khảo. Giáo viên sẽ chấm chính thức.</p>
      <ul class="checklist">${res.checks.map((c) => `<li class="${c.good === true ? "ok" : c.good === false ? "bad" : "q"}">${c.good === true ? "✓" : c.good === false ? "✗" : "?"} ${esc(c.msg)}${c.tip ? `<div class="tip">${esc(c.tip)}</div>` : ""}</li>`).join("")}</ul>`;
    if (res.errors == null) h += `<p class="muted small">Không kiểm tra được ngữ pháp lúc này (cần mạng). Bấm "Nhận xét lại" để thử lại.</p>`;
    else if (!res.errors.length) h += `<p class="goodtxt">Không phát hiện lỗi ngữ pháp, chính tả rõ ràng. 👏</p>`;
    else h += `<p><b>Lỗi ngữ pháp và chính tả có thể có (${res.errors.length}):</b></p><table class="fbtable"><tr><th>Viết</th><th>Gợi ý</th><th>Ghi chú</th></tr>${res.errors.map((e) => `<tr><td class="lowtxt">${esc(e.wrong)}</td><td class="goodtxt">${esc(e.fix.join(" / ") || "-")}</td><td class="small">${esc(e.msg)}</td></tr>`).join("")}</table><p class="muted small">Công cụ có thể bắt nhầm, đọc lại từng gợi ý trước khi sửa.</p>`;
    return h + "</div>";
  }

  async function run(task, text, host) {
    host.innerHTML = '<div class="autofb"><b>🤖 Đang nhận xét bài viết…</b> <span class="muted small">(khoảng 5-20 giây)</span></div>';
    const pc = petChecks(task, text);
    let errors = null, ai = null, aiError = "";
    const [g, a] = await Promise.allSettled([grammar(text), aiMark(task, text)]);
    if (g.status === "fulfilled") errors = g.value;
    if (a.status === "fulfilled") ai = a.value; else if (window.AI_FEEDBACK_URL) aiError = String(a.reason && a.reason.message || a.reason);
    const res = { t: Date.now(), words: pc.n, checks: pc.checks, errors, scores: estimate(task, pc, errors), ai: ai && !ai.error ? ai : null, aiError: ai && ai.error ? ai.error : aiError };
    host.innerHTML = render(res);
    return res;
  }

  window.WritingFeedback = { run, render };
})();
