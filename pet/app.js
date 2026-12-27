(function () {
  "use strict";
  const G = window.GRAMMAR, V = window.VOCAB, T = window.TESTS || [];
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const app = $("#app");

  /* ---------- storage ---------- */
  const KEY = "pet-b1-v1";
  const today = () => new Date().toISOString().slice(0, 10);
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  const fresh = () => ({ known: {}, best: {}, raw: {}, days: [], log: [], plan: {}, writing: {}, speak: {}, drafts: {}, attempts: {}, wdraft: {}, wbak: {}, notes: {}, fbSeen: {}, autoFb: {}, examDate: "", start: today(), voice: "", rate: 0.9, owner: "" });
  let S = Object.assign(fresh(), load());
  if (!S.start) S.start = today();
  const TIMED = ["writing", "attempts", "drafts", "wdraft", "wbak", "notes", "autoFb", "dictMiss", "errs"];
  // Merge only time-stamped data from another copy (another tab), so a stale tab never wipes newer work.
  function mergeTimed(r) {
    if (!r || typeof r !== "object") return;
    for (const f of TIMED) { S[f] = S[f] || {}; for (const [k, v] of Object.entries(r[f] || {})) {
      if (f === "wbak") { S.wbak[k] = mergeBak(S.wbak[k], v); continue; }
      if (!S[f][k] || (v.t || 0) > (S[f][k].t || 0)) S[f][k] = v; } }
    S.fbSeen = S.fbSeen || {}; for (const [k, v] of Object.entries(r.fbSeen || {})) if (v > (S.fbSeen[k] || 0)) S.fbSeen[k] = v;
    for (const [k, v] of Object.entries(S.drafts)) if (S.attempts[k] && (S.attempts[k].t || 0) > (v.t || 0)) delete S.drafts[k];
    S.days = [...new Set([...(S.days || []), ...(r.days || [])])].sort().slice(-400);
    const seen = new Set(S.log.map((x) => x.k + x.t));
    (r.log || []).forEach((x) => { if (!seen.has(x.k + x.t)) S.log.push(x); });
    S.log.sort((a, b) => a.t - b.t); S.log = S.log.slice(-400);
  }
  function mergeBak(a, b) {
    const all = [...(a || []), ...(b || [])], seen = new Set();
    return all.filter((x) => x && x.text && !seen.has(x.t) && seen.add(x.t)).sort((x, y) => x.t - y.t).slice(-6);
  }
  function writeLocal() {
    try { mergeTimed(load()); localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ }
  }
  // Another tab saved: take its newer work so this tab does not overwrite it later.
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY || !e.newValue) return;
    let r; try { r = JSON.parse(e.newValue); } catch (x) { return; }
    mergeTimed(r);
    if (r.known) S.known = r.known; if (r.plan) S.plan = r.plan;
    for (const [k, v] of Object.entries(r.best || {})) if (v >= (S.best[k] || 0)) { S.best[k] = v; if (r.raw && r.raw[k]) S.raw[k] = r.raw[k]; }
    syncBoxes();
  });
  // Show newer draft text (from another tab or device) in open writing boxes.
  function syncBoxes() {
    $$(".wbox").forEach((box) => { const ta = $(".wtext", box), d = (S.wdraft || {})[box.dataset.k];
      if (!ta || !d || d.text === ta.value || (d.t || 0) <= (Number(ta.dataset.t) || 0)) return;
      if (document.activeElement !== ta) { ta.value = d.text; ta.dataset.t = d.t; ta.dispatchEvent(new Event("refresh")); return; }
      if (!$(".othertab", box)) { ta.insertAdjacentHTML("beforebegin", `<div class="notice resume othertab">⚠️ Bài này vừa được sửa ở <b>tab hoặc máy khác</b>. <button class="btn small">Tải bản mới nhất</button> rồi chỉ viết ở 1 tab thôi nhé.</div>`);
        $(".othertab button", box).onclick = () => { const x = S.wdraft[box.dataset.k]; ta.value = x.text; ta.dataset.t = x.t; ta.dispatchEvent(new Event("refresh")); $(".othertab", box).remove(); }; } });
  }
  function save() {
    writeLocal();
    if (window.Cloud && window.Cloud.user) window.Cloud.queueSave(S);
  }
  function logResult(k, pct) { S.log.push({ k, pct, t: Date.now() }); S.log = S.log.slice(-400); }
  function setScore(k, got, total) {
    const pct = Math.round(got / total * 100);
    if (pct >= (S.best[k] || 0)) { S.best[k] = pct; S.raw[k] = got + "/" + total; }
    logResult(k, pct); markToday(); save(); return pct;
  }
  function merge(r) {
    if (!r || typeof r !== "object") return;
    Object.assign(S.known, r.known || {}); Object.assign(S.plan, r.plan || {}); Object.assign(S.speak, r.speak || {});
    for (const [k, v] of Object.entries(r.best || {})) if (v >= (S.best[k] || 0)) { S.best[k] = v; if (r.raw && r.raw[k]) S.raw[k] = r.raw[k]; }
    mergeTimed(r);
    for (const [k, v] of Object.entries(S.notes)) if (v.del && !v.text) delete S.notes[k];
    if (r.examDate) S.examDate = r.examDate;
    if (r.planMode) S.planMode = r.planMode;
    if (r.start && r.start < S.start) S.start = r.start;
  }
  function markToday() { const d = today(); if (!S.days.includes(d)) { S.days.push(d); S.days = S.days.slice(-400); } }
  function streak(days) {
    const set = new Set(days || S.days); let n = 0; const d = new Date();
    if (!set.has(d.toISOString().slice(0, 10))) d.setDate(d.getDate() - 1);
    while (set.has(d.toISOString().slice(0, 10))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  /* ---------- helpers ---------- */
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const br = (s) => esc(s).replace(/\n/g, "<br>");
  const paras = (s) => String(s).split(/\n\n+/).map((p) => `<p>${br(p)}</p>`).join("");
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const norm = (s) => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ,.:-]/g, " ").replace(/\s+/g, " ").trim().replace(/[.]$/, "");
  const L = "ABCDEFGH";
  const SPK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>';
  const speakBtn = (text) => `<button class="speak" data-say="${esc(text)}" aria-label="Listen" title="Listen">${SPK}</button>`;
  const testById = (id) => T.find((t) => t.id === id);
  const SKILLS = { reading: "Reading", listening: "Listening", writing: "Writing", speaking: "Speaking" };
  const SKILL_VI = { reading: "Đọc · 45 phút · 6 phần · 32 câu", listening: "Nghe · ~30 phút · 4 phần · 25 câu", writing: "Viết · 45 phút · 2 phần", speaking: "Nói · 12-17 phút · 4 phần" };
  const TIME = { reading: 45, listening: 30, writing: 45 };
  const PASS = { reading: 23, listening: 18 };
  function alertBox(msg) { const n = document.createElement("div"); n.className = "notice"; n.textContent = msg; app.prepend(n); setTimeout(() => n.remove(), 6000); }

  /* ---------- text to speech ---------- */
  let voices = [];
  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    voices = speechSynthesis.getVoices().filter((v) => /^en(-|_|$)/i.test(v.lang));
    const sel = $("#voiceSel");
    if (sel) sel.innerHTML = voices.length ? voices.map((v) => `<option value="${esc(v.name)}" ${v.name === S.voice ? "selected" : ""}>${esc(v.name)} (${esc(v.lang)})</option>`).join("") : '<option value="">Default voice</option>';
  }
  function pickVoice() {
    if (S.voice) { const v = voices.find((x) => x.name === S.voice); if (v) return v; }
    return voices.find((v) => /en-GB/i.test(v.lang) && /Google|Natural|Daniel|Serena|Kate/i.test(v.name)) ||
      voices.find((v) => /en-GB/i.test(v.lang)) || voices.find((v) => /en-US/i.test(v.lang)) || voices[0] || null;
  }
  function secondVoice(first) {
    const lang = first ? first.lang.slice(0, 2) : "en";
    return voices.find((v) => v !== first && /en-GB/i.test(v.lang)) || voices.find((v) => v !== first && v.lang.startsWith(lang)) || first;
  }
  function utter(text, voice, pitch, rate) {
    const u = new SpeechSynthesisUtterance(text);
    if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = "en-GB";
    u.pitch = pitch || 1; u.rate = rate || S.rate || 0.9; return u;
  }
  function say(text, rate) {
    if (!("speechSynthesis" in window)) { alertBox("This browser cannot read text aloud. Please use Chrome or Safari."); return; }
    stopAudio(); speechSynthesis.speak(utter(text, pickVoice(), 1, rate));
  }
  // Play a script (array of "Speaker: text" lines) N times, with two voices.
  let playToken = 0;
  function stopAudio() { playToken++; if ("speechSynthesis" in window) speechSynthesis.cancel(); }
  function playScript(lines, times, onStatus) {
    if (!("speechSynthesis" in window)) { alertBox("This browser cannot play the audio. Please use Chrome, Edge or Safari."); return; }
    stopAudio(); const my = playToken;
    const v1 = pickVoice(), v2 = secondVoice(v1);
    const seen = [];
    const items = [];
    lines.forEach((ln) => {
      const m = ln.match(/^([A-Z][A-Za-z]{0,6}):\s*(.*)$/);
      let who = m ? m[1] : "_", text = m ? m[2] : ln;
      if (!seen.includes(who)) seen.push(who);
      const idx = seen.indexOf(who) % 2;
      text.split(/(?<=[.!?])\s+/).forEach((sen) => sen.trim() && items.push({ text: sen, voice: idx ? v2 : v1, pitch: idx ? (v1 === v2 ? 1.25 : 1.05) : 0.95 }));
    });
    let round = 0, i = 0;
    const next = () => {
      if (my !== playToken) return;
      if (i >= items.length) {
        round++; i = 0;
        if (round >= times) { onStatus && onStatus("done"); return; }
        onStatus && onStatus("pause"); setTimeout(() => { if (my === playToken) { onStatus && onStatus("play2"); next(); } }, 2500); return;
      }
      const it = items[i++]; const u = utter(it.text, it.voice, it.pitch);
      u.onend = next; u.onerror = next; speechSynthesis.speak(u);
    };
    onStatus && onStatus("play1"); next();
  }
  if ("speechSynthesis" in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-say]");
    if (b) { e.preventDefault(); e.stopPropagation(); say(b.getAttribute("data-say")); }
  });

  /* ---------- speech recognition ---------- */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function listen(onResult, onEnd) {
    if (!SR) return null;
    const r = new SR(); r.lang = "en-GB"; r.interimResults = true; r.continuous = true;
    let finalText = "";
    r.onresult = (ev) => {
      let interim = "";
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        if (ev.results[i].isFinal) finalText += ev.results[i][0].transcript + " "; else interim += ev.results[i][0].transcript;
      }
      onResult(finalText + interim);
    };
    r.onerror = (ev) => { if (ev.error === "not-allowed") alertBox("Please allow microphone access to practise speaking."); };
    r.onend = () => onEnd(finalText);
    try { r.start(); } catch (e) { return null; }
    return r;
  }

  /* ---------- timer ---------- */
  let timerInt = null;
  function startTimer(el, minutes, onEnd, onTick) {
    clearInterval(timerInt); const end = Date.now() + minutes * 60000;
    const tick = () => {
      const left = Math.max(0, end - Date.now()); const m = Math.floor(left / 60000), s = Math.floor(left / 1000) % 60;
      onTick && onTick(left);
      if (!document.body.contains(el)) { clearInterval(timerInt); return; }
      el.textContent = `${m}:${String(s).padStart(2, "0")}`; el.classList.toggle("low", left < 5 * 60000);
      if (!left) { clearInterval(timerInt); onEnd && onEnd(); }
    };
    tick(); timerInt = setInterval(tick, 1000);
  }

  // phones often close a tab without "beforeunload": save the exam when the page is hidden
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden" && flushExam) { try { flushExam(); } catch (e) { /* ignore */ } } });
  /* ---------- router ---------- */
  function setActive(route) { $$("#nav a").forEach((a) => a.classList.toggle("active", a.dataset.route === route)); }
  function router() {
    if (flushExam) { try { flushExam(); } catch (e) { /* ignore */ } flushExam = null; }
    if (stopActiveRec) { try { stopActiveRec(); } catch (e) { /* ignore */ } }
    stopAudio(); clearInterval(timerInt);
    const [r, a, b, c] = location.hash.replace(/^#\/?/, "").split("/");
    window.scrollTo(0, 0);
    if (!r) { setActive("home"); return home(); }
    if (r === "plan") { setActive("plan"); return planPage(); }
    if (r === "grammar") { setActive("grammar"); const g = G.find((x) => x.id === a); return g ? grammarTopic(g, b || "notes") : grammarList(); }
    if (r === "quick") { setActive("grammar"); return quickPage(); }
    if (r === "dictation") { setActive("tests"); return dictPage(a); }
    if (r === "errors") { setActive("notes"); return errorsPage(); }
    if (r === "vocab-challenge") { setActive("vocab"); return vocabChallenge(); }
    if (r === "vocab") { setActive("vocab"); const v = V.find((x) => x.id === a); return v ? vocabTopic(v, b || "list") : vocabList(); }
    if (r === "tests") { setActive("tests"); return testsPage(); }
    if (r === "test" && testById(a)) {
      setActive("tests"); const t = testById(a);
      if (b === "reading") return readingPage(t, c ? +c : 0);
      if (b === "listening") return listeningPage(t, c ? +c : 0);
      if (b === "writing") return writingPage(t);
      if (b === "speaking") return speakingTest(t);
      return testOverview(t);
    }
    if (r === "skills" || r === "writing" || r === "speaking" || r === "resources") { setActive("skills"); return skillsPage(r === "skills" ? (a || "writing") : r); }
    if (r === "review" && testById(a) && (b === "reading" || b === "listening")) { setActive("tests"); return reviewPage(testById(a), b, +c || 0, location.hash.split("/")[5] || ""); }
    if (r === "recordings") { setActive("skills"); return recordingsPage(); }
    if (r === "inbox") { setActive(""); return inboxPage(); }
    if (r === "notes") { setActive("notes"); return notesPage(); }
    if (r === "progress") { setActive("tests"); return progressPage(); }
    if (r === "account") { setActive(""); return accountPage(); }
    if (r === "admin") { setActive(""); return adminPage(); }
    location.hash = "#/";
  }
  window.addEventListener("hashchange", router);

  /* ---------- home ---------- */
  function planDayIndex() { return Math.max(0, Math.floor((new Date(today()) - new Date(S.start)) / 864e5)); }
  const planX3 = () => S.planMode !== "x1" && !!window.PLAN_X3;
  const allPlanDays = () => (planX3() ? window.PLAN_X3 : window.PLAN).flatMap((w, wi) => w.days.map((d, di) => ({ key: (planX3() ? "x" : "") + wi + "-" + di, d, w: w.w })));
  function daysLeft() { if (!S.examDate) return null; return Math.ceil((new Date(S.examDate) - new Date(today())) / 864e5); }
  function taskLinks(d) { const out = []; for (let i = 0; i < d.length; i += 2) if (d[i]) out.push([d[i], d[i + 1]]); return out; }
  function home() {
    const days = allPlanDays(); const idx = Math.min(planDayIndex(), days.length - 1); const td = days[idx];
    const done = Object.values(S.plan).filter(Boolean).length; const dl = daysLeft();
    const testsDone = T.reduce((n, t) => n + ["reading", "listening"].filter((s) => S.best[t.id + "-" + s] != null).length, 0);
    app.innerHTML = `${fbBanner()}
      <section class="hero">
        <div><div class="kicker">Cambridge B1 Preliminary</div>
        <h1>PET in <span>30 days</span></h1>
        <p>Ngữ pháp, từ vựng và ${T.length} đề thi thử đủ 4 kỹ năng theo đúng format mới. ${planX3() ? "Lộ trình tăng cường: mỗi ngày khoảng 3-4 tiếng." : "Mỗi ngày khoảng 60-90 phút."}</p></div>
        <div class="hero-side"><div class="countdown">${dl == null ? "?" : Math.max(dl, 0)}</div><div class="muted small">${dl == null ? '<a href="#" id="setDate">Đặt ngày thi</a> để đếm ngược' : "days until the exam"}</div></div>
      </section>
      <div class="stats">
        <div class="stat"><b>${idx + 1}</b><span>day of the plan</span></div>
        <div class="stat"><b>${done}/${days.length}</b><span>days completed</span></div>
        <div class="stat"><b>${streak()}</b><span>day streak</span></div>
        <div class="stat"><b>${testsDone}/${T.length * 2}</b><span>mock papers done</span></div>
      </div>
      ${cloudOn() && window.Cloud && !window.Cloud.user ? '<div class="notice" style="margin-top:22px"><b>Log in</b> để lưu tiến độ và bài viết, dùng trên mọi thiết bị. <a href="#/account">Log in →</a></div>' : ""}
      ${draftList()}
      <h2>Today <small>${esc(td.w)}</small></h2>
      <div class="today">${taskLinks(td.d).map(([l, h], i) => `<a class="card" href="${h || "#/plan"}"><span class="num">0${i + 1}</span><h3>${esc(l)}</h3></a>`).join("")}</div>
      <div class="row" style="margin-top:14px"><button class="btn ${S.plan[td.key] ? "ok" : ""}" id="doneToday">${S.plan[td.key] ? "✓ Done today" : "Mark today as done"}</button><a class="btn ghost" href="#/plan">See the full plan</a></div>
      ${(() => { const sp = weakSpots(S, 3); return sp.length ? `<h2>🎯 Nên ôn <small>từ lỗi sai của bạn · <a href="#/errors">xem Sổ lỗi sai →</a></small></h2><div class="spots">${sp.map((x) => spotCard(x, true)).join("")}</div>` : ""; })()}
      <h2>Practise</h2>
      <div class="grid">
        <a class="card" href="#/tests"><span class="num">01</span><h3>Mock tests</h3><span class="sub">${T.length} full tests</span><div class="muted small">Reading, Listening, Writing, Speaking with timer and auto-marking.</div></a>
        <a class="card" href="#/grammar"><span class="num">02</span><h3>Grammar</h3><span class="sub">${G.length} topics</span><div class="muted small">Short notes in Vietnamese + a quiz for each topic.</div></a>
        <a class="card" href="#/vocab"><span class="num">03</span><h3>Vocabulary</h3><span class="sub">${V.reduce((n, v) => n + v.words.length, 0)} words</span><div class="muted small">12 B1 topics with flashcards, audio and quizzes.</div></a>
        <a class="card" href="#/skills/writing"><span class="num">04</span><h3>Writing & Speaking tips</h3><span class="sub">templates</span><div class="muted small">How each part is marked, useful phrases, model answers.</div></a>
        <a class="card" href="#/notes"><span class="num">📝</span><h3>Sổ ghi chú</h3><span class="sub">${Object.values(S.notes).filter((x) => x.text).length} notes</span><div class="muted small">Ghi chú lỗi sai ở từng câu và ghi chú chung để ôn trước ngày thi.</div></a>
        <a class="card" href="#/dictation"><span class="num">🎧</span><h3>Nghe & điền từ</h3><span class="sub">dictation</span><div class="muted small">Nghe từng câu rồi gõ từ còn thiếu, có nghe chậm và ôn câu sai.</div></a>
        <a class="card" href="#/quick"><span class="num">05</span><h3>Quick test</h3><span class="sub">10-40 questions</span><div class="muted small">Mixed grammar questions from all topics.</div></a>
        <a class="card" href="#/skills/resources"><span class="num">06</span><h3>Official tests</h3><span class="sub">Cambridge</span><div class="muted small">Free official sample papers to do in week 3-4.</div></a>
      </div>`;
    $("#doneToday").onclick = () => { S.plan[td.key] = !S.plan[td.key]; markToday(); save(); home(); };
    const sd = $("#setDate"); if (sd) sd.onclick = (e) => { e.preventDefault(); openSettings(); };
  }

  /* ---------- plan ---------- */
  function planPage() {
    const cur = planDayIndex(); let n = 0; const P = planX3() ? window.PLAN_X3 : window.PLAN, pre = planX3() ? "x" : "";
    app.innerHTML = `<div class="kicker">Plan</div><div class="page-head"><h1>30-day plan</h1><span class="en">lộ trình 30 ngày</span></div>
      <div class="tabs" id="mode"><button data-m="x3" class="${planX3() ? "active" : ""}">Tăng cường x3 · 3-4 tiếng/ngày</button><button data-m="x1" class="${planX3() ? "" : "active"}">Thường · 60-90 phút/ngày</button></div>
      <p class="muted">Bắt đầu từ ${esc(S.start)}. Mỗi ngày làm các mục rồi tick ✓. Ngày hôm nay được tô đậm. <a href="#" id="restart">Bắt đầu lại từ hôm nay</a></p>
      ${planX3() ? `<div class="notice">Mỗi ngày gồm: 📖 Reading · 🎧 Listening · 📐 2 bài ngữ pháp · 🔤 2 chủ đề từ vựng · ✏️ Writing · 🗣 Speaking · 🔁 ôn lại. Mục 📕 📗 không có link là test trong bộ sách format 2020 (B1 Preliminary 1, Trainer, Oxford Exam Trainer, Exam Booster), mở bằng file <b>sach-pet-2020.html</b> trong thư mục PET trên máy. Mệt thì ưu tiên 📖 🎧 ✏️ 🗣 trước.</div>` : ""}
      ${P.map((w, wi) => `<h2>${esc(w.w)}</h2><div class="plan">${w.days.map((d, di) => {
        const key = pre + wi + "-" + di, num = ++n;
        return `<div class="plan-day ${num - 1 === cur ? "now" : ""} ${S.plan[key] ? "done" : ""}">
          <label class="pd-check"><input type="checkbox" data-k="${key}" ${S.plan[key] ? "checked" : ""}><b>Day ${num}</b></label>
          <div class="pd-tasks ${planX3() ? "x3" : ""}">${taskLinks(d).map(([l, h]) => h ? `<a href="${h}">${esc(l)}</a>` : `<span>${esc(l)}</span>`).join("")}</div></div>`;
      }).join("")}</div>`).join("")}`;
    $$("[data-k]").forEach((c) => c.onchange = () => { S.plan[c.dataset.k] = c.checked; if (c.checked) markToday(); save(); c.closest(".plan-day").classList.toggle("done", c.checked); });
    $$("#mode button").forEach((b) => b.onclick = () => { S.planMode = b.dataset.m; save(); planPage(); });
    $("#restart").onclick = (e) => { e.preventDefault(); if (confirm("Đặt ngày hôm nay là Day 1?")) { S.start = today(); save(); planPage(); } };
  }

  /* ---------- quiz engine ---------- */
  function tabs(base, cur, list) { return `<div class="tabs">${list.map(([k, l]) => `<button class="${k === cur ? "active" : ""}" onclick="location.hash='${base}/${k}'">${l}</button>`).join("")}</div>`; }
  function notes(pane, list) {
    pane.innerHTML = `<p class="muted small">Bấm vào câu ví dụ in nghiêng để nghe.</p>` + list.map((n) => `<div class="note"><h3>${esc(n.h)}</h3><ul>${n.b.map((x) => `<li>${x}</li>`).join("")}</ul></div>`).join("");
    $$(".note i", pane).forEach((el) => el.addEventListener("click", () => say(el.textContent)));
  }
  function quiz(pane, pool, key, n) {
    const qs = shuffle(pool).slice(0, Math.min(n || pool.length, pool.length)).map((q) => {
      if (q.t !== "mc") return q;
      const idx = shuffle(q.o.map((_, j) => j));
      return Object.assign({}, q, { o: idx.map((j) => q.o[j]), a: idx.indexOf(q.a) });
    });
    let i = 0, score = 0; const wrong = [];
    function show() {
      if (i >= qs.length) return finish();
      const q = qs[i];
      pane.innerHTML = `<div class="quiz"><div class="qcard">
        <div class="qhead"><span>Question ${i + 1}/${qs.length}</span><span>Score: ${score}</span></div>
        <div class="bar" style="margin-bottom:12px"><span style="width:${(i / qs.length) * 100}%"></span></div>
        <div class="qtext">${esc(q.q).replace(/_{2,}/g, "<b>______</b>")}</div>
        ${q.t === "mc" ? `<div class="opts">${q.o.map((o, j) => `<button class="opt" data-j="${j}">${esc(o)}</button>`).join("")}</div>`
          : `<form id="ff" autocomplete="off"><input class="fill" id="fin" placeholder="Type your answer…" autocapitalize="off" spellcheck="false"><div class="row" style="margin-top:10px"><button class="btn">Check</button></div></form>`}
        <div id="fb"></div></div></div>`;
      if (q.t === "mc") {
        $$(".opt", pane).forEach((b) => b.onclick = () => {
          const j = +b.dataset.j, ok = j === q.a;
          $$(".opt", pane).forEach((x) => { x.disabled = true; if (+x.dataset.j === q.a) x.classList.add("correct"); });
          if (!ok) b.classList.add("wrong"); done(ok, q.o[q.a], q.o[j]);
        });
      } else {
        const f = $("#ff"), inp = $("#fin"); inp.focus();
        f.onsubmit = (e) => {
          e.preventDefault(); if (!inp.value.trim()) return;
          const ok = q.a.some((a) => norm(a) === norm(inp.value));
          inp.disabled = true; f.querySelector("button").remove(); inp.style.borderColor = ok ? "var(--ok)" : "var(--bad)";
          done(ok, q.a[0], inp.value.trim());
        };
      }
      function done(ok, ans, given) {
        if (ok) score++; else { wrong.push({ q: q.q, a: ans, e: q.e });
          const km = String(key || "").match(/^(gram|gramadv|vocab|vctx|vtype)-([gv]\d+)$/);
          const cat = q.topic || (km ? (km[1].startsWith("gram") ? "gram:" : "vocab:") + km[2] : "");
          if (cat) { logErr({ cat, src: labelFor(key || ""), q: String(q.q).slice(0, 200), a: ans, g: given }); writeLocal(); } }
        $("#fb").innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}"><b>${ok ? "Correct!" : "Not quite."}</b> ${ok ? "" : "Answer: <b>" + esc(ans) + "</b>. "}${esc(q.e || "")}</div>
          <div class="row" style="margin-top:12px">${q.say === false ? "" : speakBtn(q.q.replace(/_{2,}/g, ans).replace(/\(.*?\)/g, ""))}<span class="spacer"></span><button class="btn" id="next">${i + 1 < qs.length ? "Next →" : "See results"}</button></div>`;
        const nx = $("#next"); nx.focus(); nx.onclick = () => { i++; show(); };
      }
    }
    function finish() {
      const pct = key ? setScore(key, score, qs.length) : Math.round(score / qs.length * 100);
      pane.innerHTML = `<div class="quiz"><div class="qcard result">
        <div class="score">${pct}%</div><p>${score}/${qs.length} correct${key && S.best[key] != null ? ` · best ${S.best[key]}%` : ""}</p>
        <p class="muted">${pct >= 80 ? "Excellent! 👏" : pct >= 50 ? "Good job. Review the questions you missed." : "Đọc lại phần ghi chú rồi làm lại nhé."}</p>
        <div class="row" style="justify-content:center"><button class="btn" id="redo">New quiz</button>${wrong.length ? '<a class="btn ghost" href="#/errors">🎯 Xem gợi ý ôn tập</a>' : ""}</div>
        ${wrong.length ? `<h3 style="margin-top:20px;text-align:left">Review these</h3>${wrong.map((w) => `<div class="review-item">${esc(w.q)}<br><b style="color:var(--ok)">${esc(w.a)}</b> <span class="muted">${esc(w.e || "")}</span></div>`).join("")}` : ""}
      </div></div>`;
      $("#redo").onclick = () => quiz(pane, pool, key, n);
    }
    show();
  }

  /* ---------- grammar ---------- */
  function grammarList() {
    app.innerHTML = `<div class="kicker">Grammar</div><div class="page-head"><h1>Grammar for B1</h1><span class="en">ngữ pháp</span></div>
      <p class="muted">${G.length} chủ điểm hay gặp trong đề PET. Đọc ghi chú rồi làm quiz, cố gắng đạt 80% trở lên.</p>
      <div class="row" style="margin:12px 0 4px"><a class="btn" href="#/quick">Quick test: mixed grammar →</a></div>
      <p class="muted small">Mỗi chủ điểm có 2 mức: <b>Quiz</b> (cơ bản) và <b>Ứng dụng</b> (sửa lỗi sai, viết lại câu, dùng trong email và hội thoại, giống Reading Part 5-6 và Writing).</p>
      <div class="grid">${G.map((g, i) => `<a class="card" href="#/grammar/${g.id}"><span class="num">${String(i + 1).padStart(2, "0")}</span><h3>${esc(g.title)}</h3><span class="sub">${esc(g.vi)}</span>
        <div class="bar"><span style="width:${S.best["gram-" + g.id] || 0}%"></span></div><div class="muted small">Quiz: ${S.best["gram-" + g.id] != null ? S.best["gram-" + g.id] + "%" : "-"} · Ứng dụng: ${S.best["gramadv-" + g.id] != null ? S.best["gramadv-" + g.id] + "%" : "-"}</div></a>`).join("")}</div>`;
  }
  function grammarTopic(g, tab) {
    app.innerHTML = `<a class="back-link" href="#/grammar">← All grammar</a>
      <div class="page-head"><h1>${esc(g.title)}</h1><span class="en">${esc(g.vi)}</span></div>
      ${tabs("#/grammar/" + g.id, tab, [["notes", "Notes"], ["quiz", "Quiz"], ["apply", "Ứng dụng 🔥"]])}<div id="pane"></div>`;
    const pane = $("#pane"), adv = advOf(g.id);
    if (tab === "quiz") quiz(pane, g.quiz, "gram-" + g.id);
    else if (tab === "apply") { if (!adv.length) { pane.innerHTML = '<p class="muted">Chưa có bài ứng dụng cho chủ điểm này.</p>'; return; } pane.innerHTML = '<p class="muted">Dạng bài khó hơn: tìm và sửa lỗi sai, viết lại câu giữ nguyên nghĩa, chọn đáp án trong email, tin nhắn, hội thoại. Gõ đúng chính tả nhé.</p><div id="aq"></div>'; quiz($("#aq"), adv, "gramadv-" + g.id); }
    else { notes(pane, g.notes); pane.insertAdjacentHTML("beforeend", `<div class="row"><a class="btn" href="#/grammar/${g.id}/quiz">Take the quiz →</a>${adv.length ? `<a class="btn ghost" href="#/grammar/${g.id}/apply">Ứng dụng 🔥</a>` : ""}</div>`); }
  }
  const advOf = (gid) => ((window.GRAMMAR_ADV || {})[gid] || []).map((q) => Object.assign({ say: false }, q));
  function quickPage() {
    app.innerHTML = `<a class="back-link" href="#/grammar">← Grammar</a><div class="page-head"><h1>Quick test</h1><span class="en">kiểm tra nhanh</span></div>
      <p class="muted">Câu hỏi ngẫu nhiên từ tất cả chủ điểm ngữ pháp, có giải thích sau mỗi câu.</p>
      <div class="row" style="margin:14px 0"><select class="inline" id="lvl"><option value="basic">Cơ bản</option><option value="adv">Ứng dụng (khó) 🔥</option><option value="mix" selected>Trộn cả hai</option></select><select class="inline" id="len"><option value="10">10 questions</option><option value="20" selected>20 questions</option><option value="40">40 questions</option></select><button class="btn" id="go">Start</button></div>
      <div id="pane"></div>`;
    $("#go").onclick = () => { const l = $("#lvl").value, basic = G.flatMap((g) => g.quiz.map((q) => Object.assign({ topic: "gram:" + g.id }, q))), adv = G.flatMap((g) => advOf(g.id).map((q) => Object.assign({ topic: "gram:" + g.id }, q)));
      quiz($("#pane"), l === "basic" ? basic : l === "adv" ? adv : basic.concat(adv, adv), l === "basic" ? "quick" : "quick-" + l, +$("#len").value); };
  }

  /* ---------- vocabulary ---------- */
  const wkey = (v, w) => v.id + "|" + w[0];
  function vocabList() {
    app.innerHTML = `<div class="kicker">Vocabulary</div><div class="page-head"><h1>B1 topics</h1><span class="en">từ vựng theo chủ đề</span></div>
      <p class="muted">Mỗi ngày học 1 chủ đề: xem danh sách, lật flashcards, làm quiz, rồi làm <b>Điền từ</b> và <b>Gõ từ</b> để dùng từ trong câu.</p>
      <div class="row" style="margin:10px 0"><a class="btn" href="#/vocab-challenge">Thử thách từ vựng: trộn tất cả chủ đề 🔥</a></div>
      <div class="grid">${V.map((v, i) => { const k = v.words.filter((w) => S.known[wkey(v, w)]).length; return `<a class="card" href="#/vocab/${v.id}"><span class="num">${String(i + 1).padStart(2, "0")}</span><h3>${esc(v.title)}</h3><span class="sub">${esc(v.vi)}</span>
        <div class="bar"><span style="width:${Math.round(k / v.words.length * 100)}%"></span></div><div class="muted small">${k}/${v.words.length} words known</div></a>`; }).join("")}</div>`;
  }
  // Applied vocabulary: blank the word inside its own example sentence.
  function blankOf(w) {
    const cands = w[0].replace(/\(.*?\)/g, "").split(/[→\/]/).map((x) => x.trim()).filter(Boolean);
    for (const c of cands) {
      const base = c.replace(/[^A-Za-z' -]/g, "").trim(); if (!base) continue;
      const forms = [base, base + "s", base + "es", base + "ed", base + "d", base + "ing", base.replace(/e$/, "") + "ing", base.replace(/y$/, "ies"), base.replace(/y$/, "ied")];
      for (const f of forms) {
        const m = w[2].match(new RegExp("\\b" + f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i"));
        if (m) return { base, form: m[0], sent: w[2].slice(0, m.index) + "_____" + w[2].slice(m.index + m[0].length) };
      }
    }
    return null;
  }
  function vocabApplied(topics, mode) {
    const items = topics.flatMap((v) => v.words.map((w) => ({ v, w, b: blankOf(w) }))).filter((x) => x.b);
    return items.map((x) => {
      if (mode === "type") return { topic: "vocab:" + x.v.id, t: "fill", q: `${x.w[1]}: "${x.b.sent}" (${x.b.form[0]}…)`, a: [x.b.form, x.b.base], e: x.w[2], say: false };
      const sameTopic = items.filter((y) => y.v === x.v && y.b.base.toLowerCase() !== x.b.base.toLowerCase());
      const others = shuffle(sameTopic.length >= 3 ? sameTopic : items.filter((y) => y.b.base !== x.b.base)).slice(0, 3).map((y) => y.b.base);
      return { topic: "vocab:" + x.v.id, t: "mc", q: x.b.sent, o: [x.b.base, ...others], a: 0, e: `${x.w[0]}: ${x.w[1]}. ${x.w[2]}`, say: false };
    });
  }
  function vocabChallenge() {
    app.innerHTML = `<a class="back-link" href="#/vocab">← Vocabulary</a><div class="page-head"><h1>Thử thách từ vựng 🔥</h1><span class="en">vocabulary challenge</span></div>
      <p class="muted">Câu hỏi ngẫu nhiên từ tất cả ${V.length} chủ đề, dùng từ trong ngữ cảnh thật.</p>
      <div class="row" style="margin:14px 0"><select class="inline" id="vm"><option value="context">Chọn từ điền vào câu</option><option value="type">Gõ từ (khó hơn)</option></select><select class="inline" id="vl"><option value="20" selected>20 câu</option><option value="40">40 câu</option></select><button class="btn" id="go">Start</button></div><div id="pane"></div>`;
    $("#go").onclick = () => { const m = $("#vm").value; quiz($("#pane"), vocabApplied(V, m), "vchal-" + m, +$("#vl").value); };
  }
  function vocabTopic(v, tab) {
    app.innerHTML = `<a class="back-link" href="#/vocab">← All topics</a><div class="page-head"><h1>${esc(v.title)}</h1><span class="en">${esc(v.vi)}</span></div>
      ${tabs("#/vocab/" + v.id, tab, [["list", "Word list"], ["flash", "Flashcards"], ["quiz", "Quiz"], ["context", "Điền từ 🔥"], ["type", "Gõ từ 🔥"]])}<div id="pane"></div>`;
    const pane = $("#pane");
    if (tab === "flash") return flashcards(pane, v);
    if (tab === "context" || tab === "type") {
      const pool = vocabApplied([v], tab); if (!pool.length) { pane.innerHTML = '<p class="muted">Chủ đề này chưa có câu phù hợp.</p>'; return; }
      pane.innerHTML = `<p class="muted">${tab === "context" ? "Chọn từ hợp với câu. Các đáp án đều cùng chủ đề nên phải hiểu ngữ cảnh." : "Đọc nghĩa tiếng Việt và câu, gõ đúng từ còn thiếu (chia đúng dạng như trong câu, có gợi ý chữ cái đầu)."}</p><div id="vq"></div>`;
      return quiz($("#vq"), pool, (tab === "context" ? "vctx-" : "vtype-") + v.id);
    }
    if (tab === "quiz") {
      const pool = v.words.map((w) => {
        const others = shuffle(v.words.filter((x) => x !== w)).slice(0, 3);
        return Math.random() < 0.5
          ? { t: "mc", q: `What does "${w[0]}" mean?`, o: [w[1], ...others.map((x) => x[1])], a: 0, e: w[2], say: false }
          : { t: "mc", q: `Which word means "${w[1]}"?`, o: [w[0], ...others.map((x) => x[0])], a: 0, e: w[2], say: false };
      });
      return quiz(pane, pool, "vocab-" + v.id);
    }
    pane.innerHTML = `<div class="vlist">${v.words.map((w) => `<div class="vitem ${S.known[wkey(v, w)] ? "known" : ""}">${speakBtn(w[0])}<div><div class="w">${esc(w[0])}</div><div class="vi">${esc(w[1])}</div><div class="ex">${esc(w[2])} ${speakBtn(w[2])}</div></div></div>`).join("")}</div>`;
  }
  function flashcards(pane, v) {
    let deck = shuffle(v.words.filter((w) => !S.known[wkey(v, w)])); if (!deck.length) deck = shuffle(v.words);
    let i = 0;
    function draw() {
      if (i >= deck.length) { pane.innerHTML = `<div class="out-card" style="text-align:center"><h3>Done! 🎉</h3><p class="muted">${v.words.filter((w) => S.known[wkey(v, w)]).length}/${v.words.length} words known.</p><div class="row" style="justify-content:center"><button class="btn" id="again">Study again</button><a class="btn ghost" href="#/vocab/${v.id}/quiz">Take the quiz</a></div></div>`; $("#again").onclick = () => flashcards(pane, v); return; }
      const w = deck[i];
      pane.innerHTML = `<div class="fc-wrap"><div class="progress-line">${i + 1}/${deck.length}</div>
        <div class="flash" id="fl"><div class="flash-inner"><div class="face"><div class="big">${esc(w[0])}</div><div class="hint">Tap to flip</div></div><div class="face back"><div class="big">${esc(w[1])}</div><div class="hint">${esc(w[2])}</div></div></div></div>
        <div class="row" style="justify-content:center;margin-top:14px">${speakBtn(w[0])}<button class="btn ghost" id="no">Still learning</button><button class="btn ok" id="yes">I know it ✓</button></div></div>`;
      $("#fl").onclick = () => $("#fl").classList.toggle("flipped");
      $("#yes").onclick = () => { S.known[wkey(v, w)] = 1; markToday(); save(); i++; draw(); };
      $("#no").onclick = () => { delete S.known[wkey(v, w)]; save(); i++; draw(); };
      say(w[0]);
    }
    draw();
  }

  /* ---------- tests list ---------- */
  function scoreTag(k, total) { return S.best[k] != null ? `<b class="${S.best[k] >= (PASS[k.split("-")[1]] || 0) / (total || 1) * 100 ? "good" : "low"}">${esc(S.raw[k] || S.best[k] + "%")}</b>` : '<span class="muted">-</span>'; }
  function examLabel(k) { const m = k.match(/^(t\d+)-(reading|listening|[rl]\d)$/); if (!m) return k; const t = testById(m[1]); const sk = m[2]; return `${t ? t.title : m[1]} · ${sk.length > 2 ? SKILLS[sk] : (sk[0] === "r" ? "Reading" : "Listening") + " Part " + sk[1]}`; }
  function examHref(k, review) { const m = k.match(/^(t\d+)-(reading|listening|([rl])(\d))$/); if (!m) return "#/tests"; const sk = m[3] ? (m[3] === "r" ? "reading" : "listening") : m[2]; return review ? `#/review/${m[1]}/${sk}/${m[4] || 0}` : `#/test/${m[1]}/${sk}${m[4] ? "/" + m[4] : ""}`; }
  function draftList() {
    const ds = Object.entries(S.drafts || {}).filter(([, d]) => d.ans && Object.keys(d.ans).length).sort((a, b) => b[1].t - a[1].t);
    return ds.length ? `<div class="notice resume"><b>▶ Bài đang làm dở</b>${ds.map(([k, d]) => `<div><a href="${examHref(k)}">${esc(examLabel(k))}</a> <span class="muted small">· ${Object.keys(d.ans).length} câu đã làm · ${new Date(d.t).toLocaleString()}</span></div>`).join("")}</div>` : "";
  }
  function testsPage() {
    app.innerHTML = `<div class="kicker">Mock tests</div><div class="page-head"><h1>Practice tests</h1><span class="en">đề thi thử</span></div>
      <p class="muted">${T.length} đề viết theo đúng format B1 Preliminary từ 2020. Làm full đề có bấm giờ, hoặc luyện từng Part. Sau đó làm thêm đề mẫu chính thức ở mục <a href="#/skills/resources">Official tests</a>.</p>
      <div class="notice">Mục tiêu đạt B1 (ước lượng): Reading từ <b>23/32</b>, Listening từ <b>18/25</b>. Writing và Speaking tự đánh giá theo tiêu chí, hoặc gửi bài cho giáo viên chấm.</div>
      <div class="notice resume">🎧 <b>Mới: Nghe & điền từ.</b> Nghe từng câu trong bài nghe của 8 đề rồi gõ từ còn thiếu. <a class="btn small" href="#/dictation">Luyện ngay →</a></div>
      ${draftList()}
      <div class="grid">${T.map((t, i) => `<a class="card" href="#/test/${t.id}"><span class="num">${String(i + 1).padStart(2, "0")}</span><h3>${esc(t.title)}</h3><span class="sub">4 skills</span>
        <div class="small" style="margin-top:8px">Reading ${scoreTag(t.id + "-reading", 32)} · Listening ${scoreTag(t.id + "-listening", 25)}</div>
        <div class="small muted">Writing ${S.writing[t.id + "-w1"] ? "✓" : "-"} · Speaking ${S.speak[t.id] ? "✓" : "-"}</div></a>`).join("")}</div>
      <h2>Practise by part <small>luyện từng phần</small></h2>
      <table class="ptable"><thead><tr><th></th>${T.map((t) => `<th>${esc(t.title.replace("Practice ", ""))}</th>`).join("")}</tr></thead><tbody>
      ${[1, 2, 3, 4, 5, 6].map((p) => `<tr><td>Reading Part ${p}</td>${T.map((t) => `<td><a href="#/test/${t.id}/reading/${p}">${S.best[t.id + "-r" + p] != null ? S.best[t.id + "-r" + p] + "%" : "Start"}</a></td>`).join("")}</tr>`).join("")}
      ${[1, 2, 3, 4].map((p) => `<tr><td>Listening Part ${p}</td>${T.map((t) => `<td><a href="#/test/${t.id}/listening/${p}">${S.best[t.id + "-l" + p] != null ? S.best[t.id + "-l" + p] + "%" : "Start"}</a></td>`).join("")}</tr>`).join("")}
      </tbody></table>
      <div class="row" style="margin-top:16px"><a class="btn ghost" href="#/progress">See all my scores</a></div>`;
  }
  function testOverview(t) {
    app.innerHTML = `<a class="back-link" href="#/tests">← All tests</a><div class="page-head"><h1>${esc(t.title)}</h1><span class="en">đề thi thử đủ 4 kỹ năng</span></div>
      <div class="grid">${Object.keys(SKILLS).map((s, i) => `<a class="card" href="#/test/${t.id}/${s}"><span class="num">0${i + 1}</span><h3>${SKILLS[s]}</h3><span class="sub">${SKILL_VI[s]}</span>
        <div class="small" style="margin-top:8px">${s === "reading" ? "Best: " + scoreTag(t.id + "-reading", 32) : s === "listening" ? "Best: " + scoreTag(t.id + "-listening", 25) : s === "writing" ? (S.writing[t.id + "-w1"] ? "✓ Submitted" : "Not done") : (S.speak[t.id] ? "✓ Practised" : "Not done")}</div>
        ${S.drafts[t.id + "-" + s] && Object.keys(S.drafts[t.id + "-" + s].ans || {}).length ? '<div class="small goodtxt">▶ Đang làm dở, bấm để làm tiếp</div>' : ""}</a>`).join("")}</div>
      ${["reading", "listening"].some((s) => S.attempts[t.id + "-" + s]) ? `<h2>Xem lại bài đã nộp</h2><div class="row">${["reading", "listening"].filter((s) => S.attempts[t.id + "-" + s]).map((s) => { const a = S.attempts[t.id + "-" + s]; return `<a class="btn ghost" href="#/review/${t.id}/${s}/0">${SKILLS[s]}: ${a.got}/${a.total} · sai ${(a.wrong || []).length} câu</a>`; }).join("")}</div>` : ""}
      <p class="muted small" style="margin-top:18px">Thứ tự thi thật: Reading → Writing → Listening, Speaking thi riêng (có thể khác ngày).</p>`;
  }

  /* ---------- reading ---------- */
  const radio = (name, opts, labels) => `<div class="ropts">${opts.map((o, j) => `<label class="ropt"><input type="radio" name="${name}" value="${j}"><span><b>${(labels || L)[j]}</b> ${esc(o)}</span></label>`).join("")}</div>`;
  const sel = (name, n, labels) => `<select class="gap" name="${name}"><option value="">${"…"}</option>${Array.from({ length: n }, (_, j) => `<option value="${j}">${labels ? esc(labels[j]) : L[j]}</option>`).join("")}</select>`;
  const READ_INFO = [
    "", "For each question, choose the correct answer.",
    "For each question, choose the correct answer (A-H). There are three extra texts.",
    "Read the text and choose the correct answer for each question.",
    "Five sentences have been removed from the text. Choose the correct sentence for each gap. There are three extra sentences.",
    "For each question, choose the correct answer.",
    "For each question, write the correct answer. Write ONE word for each gap."
  ];
  function readingPart(t, p, qn) {
    const R = t.reading; let h = `<section class="part" data-part="${p}"><h2>Part ${p} <small>Questions ${qn}-${qn + [0, 5, 5, 5, 5, 6, 6][p] - 1}</small></h2><p class="muted small">${READ_INFO[p]}</p>`;
    if (p === 1) h += R.p1.map((q, i) => `<div class="qb" data-key="r1-${i}"><div class="qn">${qn + i}</div><div><div class="sign">${esc(q.text)}</div><div class="q">${esc(q.q)}</div>${radio("r1-" + i, q.o)}<div class="fbk"></div></div></div>`).join("");
    if (p === 2) h += `<p>${esc(R.p2.intro)}</p><div class="p2"><div>${R.p2.people.map((x, i) => `<div class="qb" data-key="r2-${i}"><div class="qn">${qn + i}</div><div><b>${esc(x.n)}</b><div>${esc(x.d)}</div><div style="margin-top:6px">Answer: ${sel("r2-" + i, 8)}</div><div class="fbk"></div></div></div>`).join("")}</div>
      <div class="texts">${R.p2.texts.map((x) => `<div class="tx"><b>${esc(x.t)}</b><div>${esc(x.b)}</div></div>`).join("")}</div></div>`;
    if (p === 3) h += `<div class="reading-text"><h3>${esc(R.p3.title)}</h3>${paras(R.p3.text)}</div>` + R.p3.qs.map((q, i) => `<div class="qb" data-key="r3-${i}"><div class="qn">${qn + i}</div><div><div class="q">${esc(q.q)}</div>${radio("r3-" + i, q.o)}<div class="fbk"></div></div></div>`).join("");
    if (p === 4) h += `<div class="reading-text"><h3>${esc(R.p4.title)}</h3>${R.p4.paras.map((x) => `<p>${esc(x).replace(/\((\d)\)/g, (m, d) => `<span class="qb inline" data-key="r4-${d - 1}"><b>(${qn + +d - 1})</b> ${sel("r4-" + (d - 1), 8)}<span class="fbk"></span></span>`)}</p>`).join("")}</div>
      <div class="texts">${R.p4.options.map((o) => `<div class="tx">${esc(o)}</div>`).join("")}</div>`;
    if (p === 5) h += `<div class="reading-text"><h3>${esc(R.p5.title)}</h3><p>${esc(R.p5.text).replace(/\((\d)\) ___/g, (m, d) => `<b>(${qn + +d - 1})</b> ______`)}</p></div>` +
      R.p5.qs.map((q, i) => `<div class="qb" data-key="r5-${i}"><div class="qn">${qn + i}</div><div>${radio("r5-" + i, q.o)}<div class="fbk"></div></div></div>`).join("");
    if (p === 6) h += `<div class="reading-text"><h3>${esc(R.p6.title)}</h3><p>${br(R.p6.text).replace(/\((\d)\) ___/g, (m, d) => `<span class="qb inline" data-key="r6-${d - 1}"><b>(${qn + +d - 1})</b> <input class="gapin" name="r6-${d - 1}" autocomplete="off" autocapitalize="off" spellcheck="false"><span class="fbk"></span></span>`)}</p></div>`;
    return h + "</section>";
  }
  function readingAnswers(t, p) {
    const R = t.reading;
    if (p === 1) return R.p1.map((q, i) => ({ k: "r1-" + i, a: q.a, show: L[q.a] + ". " + q.o[q.a] }));
    if (p === 2) return R.p2.a.map((a, i) => ({ k: "r2-" + i, a, show: R.p2.texts[a].t }));
    if (p === 3) return R.p3.qs.map((q, i) => ({ k: "r3-" + i, a: q.a, show: L[q.a] + ". " + q.o[q.a] }));
    if (p === 4) return R.p4.a.map((a, i) => ({ k: "r4-" + i, a, show: R.p4.options[a] }));
    if (p === 5) return R.p5.qs.map((q, i) => ({ k: "r5-" + i, a: q.a, show: L[q.a] + ". " + q.o[q.a] }));
    if (p === 6) return R.p6.a.map((a, i) => ({ k: "r6-" + i, text: a, show: a.join(" / ") }));
  }
  function gradeItems(root, items) {
    let got = 0;
    items.forEach((it) => {
      const box = root.querySelector(`[data-key="${it.k}"]`); if (!box) return;
      let ok;
      let blank = false;
      if (it.text) { const inp = box.querySelector("input"); blank = !inp.value.trim(); ok = it.text.some((a) => norm(a) === norm(inp.value)); inp.disabled = true; }
      else {
        const r = box.querySelector(`input[name="${it.k}"]:checked`), s = box.querySelector("select");
        const val = r ? +r.value : s && s.value !== "" ? +s.value : -1; ok = val === it.a; blank = val === -1;
        $$("input,select", box).forEach((x) => x.disabled = true);
        $$(".ropt", box).forEach((lab, j) => { if (j === it.a) lab.classList.add("right"); else if (j === val) lab.classList.add("wrongopt"); });
      }
      if (ok) got++;
      box.classList.add(ok ? "is-ok" : "is-bad");
      const f = box.querySelector(".fbk"); if (f) f.innerHTML = (ok ? '<span class="okmark">✓</span>' : `<span class="badmark">✗ ${blank ? "(bỏ trống) " : ""}${esc(it.show)}</span>`) + (it.ex ? `<div class="explain">💡 ${esc(it.ex)}</div>` : "");
    });
    return got;
  }
  function examShell(t, skill, part, inner, total) {
    const single = !!part;
    return `<a class="back-link" href="#/test/${t.id}">← ${esc(t.title)}</a>
      <div class="exam-bar"><div><b>${esc(t.title)} · ${SKILLS[skill]}${single ? " · Part " + part : ""}</b><div class="muted small">${single ? "Practice mode" : SKILL_VI[skill]}</div></div>
      ${single ? "" : `<div class="timer" id="timer">${TIME[skill]}:00</div>`}</div>
      <div id="exam">${inner}</div>
      <div class="row" style="margin:26px 0"><button class="btn" id="submit">Submit & check answers</button><span class="muted small" id="answered"></span></div>
      <div id="result"></div>`;
  }
  function showResult(t, skill, part, got, total, key) {
    const pct = setScore(key, got, total);
    const pass = !part && PASS[skill];
    $("#result").innerHTML = `<div class="qcard result"><div class="score">${got}/${total}</div><p>${pct}% · best ${esc(S.raw[key] || "")}</p>
      ${pass ? `<p class="${got >= pass ? "goodtxt" : "lowtxt"}">${got >= pass ? "Đạt mức B1 (ước lượng). Giỏi lắm! 🎉" : `Cần khoảng ${pass}/${total} để đạt B1 (ước lượng). Xem lại câu sai bên trên nhé.`}</p>` : ""}
      <div class="row" style="justify-content:center"><button class="btn ghost" id="retry">Try again</button><a class="btn" href="#/test/${t.id}">Back to test</a>${got < total ? '<a class="btn ghost" href="#/errors">🎯 Gợi ý ôn tập</a>' : ""}</div></div>`;
    $("#retry").onclick = () => router();
    $("#result").scrollIntoView({ behavior: "smooth" });
  }
  /* ---------- exam engine: autosave + resume + attempts ---------- */
  let flushExam = null;
  const examKey = (t, skill, part) => part ? `${t.id}-${skill[0]}${part}` : `${t.id}-${skill}`;
  const R_START = [0, 1, 6, 11, 16, 21, 27], L_START = [0, 1, 8, 14, 20];
  const qNum = (k) => { const [pp, i] = k.split("-"); return (pp[0] === "r" ? R_START : L_START)[+pp.slice(1)] + +i; };
  function collect(root) {
    const a = {};
    $$("[data-key]", root).forEach((b) => {
      const r = b.querySelector("input[type=radio]:checked"), s = b.querySelector("select"), i = b.querySelector(".gapin");
      const v = r ? r.value : s ? s.value : i ? i.value : "";
      if (v !== "") a[b.dataset.key] = v;
    });
    return a;
  }
  function restore(root, a) {
    for (const [k, v] of Object.entries(a || {})) {
      const b = root.querySelector(`[data-key="${k}"]`); if (!b) continue;
      const r = b.querySelector(`input[type=radio][value="${v}"]`); if (r) { r.checked = true; continue; }
      const s = b.querySelector("select"); if (s) { s.value = v; continue; }
      const i = b.querySelector(".gapin"); if (i) i.value = v;
    }
  }
  const fmt = (ms) => `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, "0")}`;
  function runExam(t, skill, part, items) {
    const key = examKey(t, skill, part), exam = $("#exam"), d = S.drafts[key];
    let left = TIME[skill] * 60000, lastSave = 0;
    if (d && d.ans && Object.keys(d.ans).length) {
      restore(exam, d.ans); if (!part && d.left > 0) left = d.left;
      exam.insertAdjacentHTML("beforebegin", `<div class="notice resume">▶ <b>Đang làm tiếp</b> bài bạn làm dở lúc ${new Date(d.t).toLocaleString()} (${Object.keys(d.ans).length}/${items.length} câu${part ? "" : ", còn " + fmt(left)}). <a href="#" id="restart">Làm lại từ đầu</a></div>`);
      $("#restart").onclick = (e) => { e.preventDefault(); if (confirm("Xoá bài đang làm dở và làm lại từ đầu?")) { S.drafts[key] = { ans: {}, t: Date.now() }; save(); flushExam = null; router(); } };
    }
    const persist = (force) => {
      const ans = collect(exam); if (!Object.keys(ans).length && !S.drafts[key]) return;
      S.drafts[key] = { ans, left, t: Date.now() };
      if (force || Date.now() - lastSave > 20000) { lastSave = Date.now(); save(); } else writeLocal();
    };
    const count = () => { const n = Object.keys(collect(exam)).length; $("#answered").textContent = `${n}/${items.length} answered · tự động lưu ✓`; };
    exam.addEventListener("change", () => { count(); persist(true); });
    exam.addEventListener("input", () => { count(); persist(false); });
    count();
    flushExam = () => persist(true);
    window.addEventListener("beforeunload", () => flushExam && flushExam(), { once: true });
    let submitted = false;
    const submit = () => {
      if (submitted) return; submitted = true; flushExam = null; stopAudio(); clearInterval(timerInt); $("#submit").disabled = true;
      const ans = collect(exam), got = gradeItems(exam, items); noteButtons(exam, t, S.notes, true);
      if (skill === "listening") $$("details.script").forEach((x) => x.classList.add("unlocked"));
      S.attempts[key] = { ans, got, total: items.length, t: Date.now(), wrong: items.filter((it) => exam.querySelector(`[data-key="${it.k}"]`).classList.contains("is-bad")).map((it) => it.k) };
      delete S.drafts[key];
      showResult(t, skill, part, got, items.length, key);
    };
    $("#submit").onclick = () => { const n = items.length - Object.keys(collect(exam)).length; if (n > 0 && !confirm(`Còn ${n} câu chưa làm. Nộp bài?`)) return; submit(); };
    if (!part) startTimer($("#timer"), left / 60000, () => { alertBox("Time's up! Your answers have been submitted."); submit(); }, (l) => { left = l; if (Date.now() - lastSave > 30000) persist(true); });
  }
  /* ---------- notes (student's own notebook) ---------- */
  let jumpKey = "";
  function qText(t, k) {
    const [pp, i] = k.split("-"), n = +i, R_ = t.reading, L_ = t.listening;
    try {
      if (pp === "r1") return R_.p1[n].q; if (pp === "r2") return R_.p2.people[n].n + ": " + R_.p2.people[n].d.slice(0, 70) + "…";
      if (pp === "r3") return R_.p3.qs[n].q; if (pp === "r4") return R_.p4.title + ", gap " + qNum(k); if (pp === "r5") return R_.p5.title + ": " + R_.p5.qs[n].o.join(" / ");
      if (pp === "r6") return R_.p6.title + ", gap " + qNum(k); if (pp === "l1" || pp === "l2") return L_[pp === "l1" ? "p1" : "p2"][n].q;
      if (pp === "l3") return L_.p3.gaps[n].l; if (pp === "l4") return L_.p4.qs[n].q;
    } catch (e) { /* ignore */ }
    return k;
  }
  const noteId = (t, k) => t.id + ":" + k;
  function noteHref(id) {
    const [tid, k] = id.split(":"), sk = k[0] === "r" ? "reading" : "listening", part = k.split("-")[0].slice(1);
    if (S.attempts[`${tid}-${sk}`]) return `#/review/${tid}/${sk}/0`;
    if (S.attempts[`${tid}-${k[0]}${part}`]) return `#/review/${tid}/${sk}/${part}`;
    return `#/test/${tid}/${sk}/${part}`;
  }
  function noteButtons(root, t, notes, editable) {
    $$("[data-key]", root).forEach((box) => {
      const k = box.dataset.key, id = noteId(t, k), host = box.querySelector(".fbk"); if (!host) return;
      const wrap = document.createElement("div"); wrap.className = "note-box"; host.after(wrap);
      const draw = () => {
        const n = notes[id] && notes[id].text ? notes[id] : null;
        wrap.innerHTML = (n ? `<div class="note-text">📝 ${br(n.text)}</div>` : "") + (editable ? `<button class="note-btn" type="button">${n ? "Sửa ghi chú" : "📝 Ghi chú"}</button>` : "");
        const b = wrap.querySelector(".note-btn"); if (b) b.onclick = edit;
      };
      const edit = () => {
        const cur = (notes[id] && notes[id].text) || "";
        wrap.innerHTML = `<textarea class="note-in" placeholder="Vì sao mình sai? Từ mới, mẹo nhớ, cấu trúc cần ôn…">${esc(cur)}</textarea>
          <div class="row"><button class="btn small" type="button" data-s>Lưu</button><button class="btn small ghost" type="button" data-c>Huỷ</button>${cur ? '<button class="btn small ghost" type="button" data-d>Xoá</button>' : ""}</div>`;
        const ta = wrap.querySelector("textarea"); ta.focus();
        wrap.querySelector("[data-s]").onclick = () => { const v = ta.value.trim(); notes[id] = v ? { text: v, t: Date.now(), wrong: box.classList.contains("is-bad") } : { text: "", t: Date.now(), del: 1 }; markToday(); save(); draw(); };
        wrap.querySelector("[data-c]").onclick = draw;
        const d = wrap.querySelector("[data-d]"); if (d) d.onclick = () => { notes[id] = { text: "", t: Date.now(), del: 1 }; save(); draw(); };
      };
      draw();
    });
  }
  function notesList(notes, linkable) {
    const list = Object.entries(notes || {}).filter(([id, n]) => id.includes(":") && n.text).sort((a, b) => b[1].t - a[1].t);
    if (!list.length) return '<p class="muted">Chưa có ghi chú nào.</p>';
    const byTest = {}; list.forEach(([id, n]) => { (byTest[id.split(":")[0]] = byTest[id.split(":")[0]] || []).push([id, n]); });
    return T.filter((t) => byTest[t.id]).map((t) => `<h3>${esc(t.title)}</h3>${byTest[t.id].sort((a, b) => qNum(a[0].split(":")[1]) - qNum(b[0].split(":")[1])).map(([id, n]) => {
      const k = id.split(":")[1];
      return `<div class="note-item"><div class="note-head"><b>${k[0] === "r" ? "Reading" : "Listening"} · câu ${qNum(k)}</b> ${n.wrong ? '<span class="badmark small">sai</span>' : ""} <span class="muted small">${esc(qText(t, k))}</span></div>
        <div>${br(n.text)}</div><div class="muted small">${new Date(n.t).toLocaleString()}${linkable ? ` · <a href="${noteHref(id)}" data-jump-note="${esc(k)}">Xem câu này →</a>` : ""}</div></div>`;
    }).join("")}`).join("");
  }
  function notesPage() {
    const g = (S.notes._general && S.notes._general.text) || "";
    const n = Object.entries(S.notes).filter(([id, x]) => id.includes(":") && x.text).length;
    app.innerHTML = `<div class="kicker">Notebook</div><div class="page-head"><h1>Sổ ghi chú</h1><span class="en">my notes</span></div>
      <p class="muted">Ghi chú tại từng câu: khi xem lại bài đã nộp, bấm <b>📝 Ghi chú</b> dưới câu đó. Trước ngày thi, đọc lại trang này là ôn được hết lỗi sai.</p>
      <div class="notice resume">🎯 <b>Sổ lỗi sai</b>: web tự thống kê lỗi hay mắc và gợi ý phần nên ôn. <a class="btn small" href="#/errors">Mở Sổ lỗi sai →</a></div>
      <h2>Ghi chú chung <small>tự động lưu</small></h2>
      <textarea class="wtext" id="gnote" placeholder="Từ mới, cấu trúc hay, lỗi hay mắc, mẹo làm bài…">${esc(g)}</textarea><div class="muted small" id="gsaved"></div>
      <h2>Ghi chú theo câu <small>${n} ghi chú</small></h2>${notesList(S.notes, true)}`;
    let tm = null; const ta = $("#gnote");
    ta.oninput = () => { S.notes._general = { text: ta.value, t: Date.now() }; writeLocal(); clearTimeout(tm); tm = setTimeout(() => { save(); $("#gsaved").textContent = "Đã lưu ✓"; }, 1500); };
    $$("[data-jump-note]").forEach((a) => a.onclick = () => { jumpKey = a.dataset.jumpNote; });
  }
  function showReview(t, skill, part, items, rv) {
    const exam = $("#exam"), a = rv.attempt;
    $(".exam-bar .timer") && ($(".exam-bar .timer").textContent = "");
    restore(exam, a.ans); const got = gradeItems(exam, items); noteButtons(exam, t, rv.who ? rv.notes || {} : S.notes, !rv.who);
    if (jumpKey) { const jb = exam.querySelector(`[data-key="${jumpKey}"]`); jumpKey = ""; if (jb) setTimeout(() => jb.scrollIntoView({ block: "center" }), 50); }
    if (skill === "listening") $$("details.script").forEach((x) => x.classList.add("unlocked"));
    $("#submit").remove(); $("#answered").remove();
    exam.insertAdjacentHTML("beforebegin", `<div class="notice review-banner">👀 <b>Xem lại bài làm${rv.who ? " của " + esc(rv.who) : ""}</b> lúc ${new Date(a.t).toLocaleString()}: <b>${got}/${items.length}</b>. Câu sai tô đỏ, có đáp án đúng và giải thích.
      ${(a.wrong || []).length ? `<br>Câu sai: ${(a.wrong || []).map((k) => `<a href="#" data-jump="${k}">${qNum(k)}</a>`).join(", ")}` : "<br>Không sai câu nào 🎉"}</div>`);
    $$("[data-jump]").forEach((x) => x.onclick = (e) => { e.preventDefault(); exam.querySelector(`[data-key="${x.dataset.jump}"]`).scrollIntoView({ behavior: "smooth", block: "center" }); });
    $("#result").innerHTML = `<div class="row">${rv.who ? `<a class="btn ghost" href="#/admin">← Dashboard</a>` : `<a class="btn" href="#/test/${t.id}/${skill}${part ? "/" + part : ""}">Làm lại bài này</a><a class="btn ghost" href="#/test/${t.id}">← ${esc(t.title)}</a>`}</div>`;
  }
  let adminCache = null;
  async function reviewPage(t, skill, part, uid) {
    const key = examKey(t, skill, part);
    let attempt = S.attempts[key], who = "";
    if (uid) {
      if (!isAdmin()) { app.innerHTML = `<h1>Teachers only</h1><a class="btn" href="#/account">Log in</a>`; return; }
      if (!adminCache) { app.innerHTML = "<p class='muted'>Loading…</p>"; try { adminCache = await window.Cloud.listUsers(); } catch (e) { app.innerHTML = `<div class="notice">${esc(e.message || e)}</div>`; return; } }
      const u = adminCache.find((x) => x.uid === uid); attempt = u && (u.state.attempts || {})[key]; who = u ? u.email : uid; var notesOf = u ? u.state.notes || {} : {};
    }
    if (!attempt) { app.innerHTML = `<a class="back-link" href="#/test/${t.id}">← ${esc(t.title)}</a><h1>Chưa có bài làm</h1><p class="muted">Bài này chưa được nộp lần nào.</p>`; return; }
    const rv = { attempt, who, notes: uid ? notesOf : null };
    return skill === "reading" ? readingPage(t, part, rv) : listeningPage(t, part, rv);
  }
  function readingPage(t, part, review) {
    const parts = part ? [part] : [1, 2, 3, 4, 5, 6]; const starts = [0, 1, 6, 11, 16, 21, 27];
    app.innerHTML = examShell(t, "reading", part, parts.map((p) => readingPart(t, p, starts[p])).join(""));
    const EX = (window.EXPLAIN || {})[t.id] || {};
    const items = parts.flatMap((p) => readingAnswers(t, p).map((it, i) => Object.assign(it, { ex: (EX["r" + p] || [])[i] })));
    return review ? showReview(t, "reading", part, items, review) : runExam(t, "reading", part, items);
  }

  /* ---------- listening ---------- */
  const LIS_INFO = ["", "For each question, choose the correct answer. You will hear each recording twice.", "For each question, choose the correct answer. You will hear each conversation twice.", "For each question, write the missing information in the gap. You will hear the recording twice.", "For each question, choose the correct answer. You will hear the interview twice."];
  const player = (id) => `<div class="player"><button class="btn small" data-play="${id}">▶ Play</button><span class="pstat muted small" id="ps-${id}"></span><button class="btn small ghost" data-stop>■ Stop</button></div>`;
  function listeningPart(t, p, qn) {
    const Lz = t.listening; let h = `<section class="part"><h2>Part ${p} <small>Questions ${qn}-${qn + [0, 7, 6, 6, 6][p] - 1}</small></h2><p class="muted small">${LIS_INFO[p]}</p>`;
    if (p === 1 || p === 2) h += Lz["p" + p].map((q, i) => `<div class="qb" data-key="l${p}-${i}"><div class="qn">${qn + i}</div><div><div class="q">${esc(q.q)}</div>${player("l" + p + "-" + i)}${radio("l" + p + "-" + i, q.o)}<div class="fbk"></div><details class="script"><summary>Audio script</summary>${q.s.map((x) => `<div>${esc(x)}</div>`).join("")}</details></div></div>`).join("");
    if (p === 3) h += `<p>${esc(Lz.p3.intro)}</p>${player("l3")}<div class="notes-card">${Lz.p3.gaps.map((g, i) => `<div class="qb gaprow" data-key="l3-${i}"><div class="qn">${qn + i}</div><div>${esc(g.l).replace("________", `<input class="gapin wide" name="l3-${i}" autocomplete="off" autocapitalize="off" spellcheck="false">`)} <span class="fbk"></span></div></div>`).join("")}</div>
      <details class="script"><summary>Audio script</summary>${Lz.p3.s.map((x) => `<p>${esc(x)}</p>`).join("")}</details>`;
    if (p === 4) h += `<p>${esc(Lz.p4.intro)}</p>${player("l4")}` + Lz.p4.qs.map((q, i) => `<div class="qb" data-key="l4-${i}"><div class="qn">${qn + i}</div><div><div class="q">${esc(q.q)}</div>${radio("l4-" + i, q.o)}<div class="fbk"></div></div></div>`).join("") +
      `<details class="script"><summary>Audio script</summary>${Lz.p4.s.map((x) => `<div>${esc(x)}</div>`).join("")}</details>`;
    return h + "</section>";
  }
  function listeningPage(t, part, review) {
    const parts = part ? [part] : [1, 2, 3, 4]; const starts = [0, 1, 8, 14, 20]; const Lz = t.listening;
    app.innerHTML = examShell(t, "listening", part, `<div class="notice">Bài nghe được đọc bằng giọng đọc của trình duyệt (mỗi đoạn phát 2 lần như thi thật). Dùng Chrome hoặc Safari, đeo tai nghe. Đổi giọng/tốc độ ở nút bánh răng ⚙. Không mở "Audio script" trước khi nộp bài nhé!</div>` + parts.map((p) => listeningPart(t, p, starts[p])).join(""));
    const scripts = {};
    [1, 2].forEach((p) => Lz["p" + p].forEach((q, i) => scripts["l" + p + "-" + i] = q.s));
    scripts.l3 = Lz.p3.s.map((x) => "N: " + x); scripts.l4 = Lz.p4.s;
    const intro = { l3: Lz.p3.intro, l4: Lz.p4.intro };
    $$("[data-play]").forEach((b) => b.onclick = () => {
      const id = b.dataset.play; const st = $("#ps-" + id);
      $$(".pstat").forEach((x) => x !== st && (x.textContent = ""));
      const lines = (id.startsWith("l1") || id.startsWith("l2")) ? ["N: " + (Lz["p" + id[1]][+id.split("-")[1]].q.replace(/^You will hear /, "You will hear ")), ...scripts[id]] : ["N: " + intro[id], ...scripts[id]];
      playScript(lines, 2, (s) => { st.textContent = { play1: "🔊 Playing (1st time)…", pause: "…", play2: "🔊 Playing (2nd time)…", done: "✓ Finished" }[s]; });
    });
    $$("[data-stop]").forEach((b) => b.onclick = () => { stopAudio(); $$(".pstat").forEach((x) => x.textContent = ""); });
    const items = [];
    parts.forEach((p) => {
      if (p === 3) Lz.p3.gaps.forEach((g, i) => items.push({ k: "l3-" + i, text: g.a, show: g.a[0] }));
      else Lz["p" + p].qs ? Lz["p" + p].qs.forEach((q, i) => items.push({ k: `l${p}-${i}`, a: q.a, show: L[q.a] + ". " + q.o[q.a] }))
        : Lz["p" + p].forEach((q, i) => items.push({ k: `l${p}-${i}`, a: q.a, show: L[q.a] + ". " + q.o[q.a] }));
    });
    const EXL = (window.EXPLAIN || {})[t.id] || {};
    items.forEach((it) => { const [pp, ii] = it.k.split("-"); it.ex = (EXL[pp] || [])[+ii]; });
    return review ? showReview(t, "listening", part, items, review) : runExam(t, "listening", part, items);
  }

  /* ---------- writing ---------- */
  const wc = (s) => (String(s).trim().match(/[A-Za-zÀ-ỹ0-9']+/g) || []).length;
  /* ---------- notifications ---------- */
  const fbAll = () => Object.entries((window.Cloud && window.Cloud.feedback) || {}).filter(([, f]) => f && f.text);
  const fbUnread = () => fbAll().filter(([k, f]) => (f.t || 0) > ((S.fbSeen || {})[k] || 0));
  function markFbSeen(keys) { let ch = false; S.fbSeen = S.fbSeen || {}; keys.forEach((k) => { const f = window.Cloud && window.Cloud.feedback && window.Cloud.feedback[k]; if (f && (f.t || 0) > (S.fbSeen[k] || 0)) { S.fbSeen[k] = f.t || Date.now(); ch = true; } }); if (ch) { save(); updateBell(); } }
  let pendingReviews = null;
  function updateBell() {
    const bell = $("#bell"), n = $("#bellN"); if (!bell) return;
    const on = !!(window.Cloud && window.Cloud.user);
    bell.classList.toggle("on", on); if (!on) return;
    const c = isAdmin() ? (pendingReviews || 0) : fbUnread().length;
    bell.href = isAdmin() ? "#/admin" : "#/inbox";
    bell.title = isAdmin() ? `${c} bài Writing chưa nhận xét` : `${c} nhận xét mới`;
    n.textContent = c ? String(c) : ""; n.hidden = !c;
  }
  const needsReview = (wr, fb) => Object.entries(wr || {}).filter(([k, w]) => !(fb || {})[k] || ((fb[k].t || 0) < (w.t || 0)));
  async function refreshPending() { if (!isAdmin()) return; try { adminCache = await window.Cloud.listUsers(); pendingReviews = adminCache.filter((x) => !admins().includes((x.email || "").toLowerCase())).reduce((n, x) => n + needsReview(x.state.writing, x.feedback).length, 0); } catch (e) { /* ignore */ } updateBell(); }
  function fbBanner() {
    const u = fbUnread(); if (!u.length) return "";
    return `<div class="notice fbnew">💬 <b>Bạn có ${u.length} nhận xét mới từ giáo viên</b>${u.slice(0, 4).map(([k]) => `<div><a href="${writingHref(k)}">${esc(writingTitle(k))}</a></div>`).join("")}${u.length > 4 ? `<div><a href="#/inbox">Xem tất cả →</a></div>` : ""}</div>`;
  }
  const writingHref = (k) => `#/test/${k.split("-")[0]}/writing`;
  function inboxPage() {
    const all = fbAll().sort((a, b) => (b[1].t || 0) - (a[1].t || 0)), unread = new Set(fbUnread().map(([k]) => k));
    app.innerHTML = `<div class="kicker">Inbox</div><div class="page-head"><h1>Thông báo</h1><span class="en">teacher's feedback</span></div>
      ${!(window.Cloud && window.Cloud.user) ? '<div class="notice">Đăng nhập để xem nhận xét của giáo viên. <a href="#/account">Log in →</a></div>' : ""}
      ${all.length ? all.map(([k, f]) => `<div class="note-item ${unread.has(k) ? "unread" : ""}"><div class="note-head">${unread.has(k) ? '<span class="newtag">MỚI</span> ' : ""}<b>${esc(writingTitle(k))}</b> <span class="muted small">· ${f.t ? new Date(f.t).toLocaleString() : ""}</span></div>
        <div>${br(f.text)}</div><div class="small" style="margin-top:6px"><a href="${writingHref(k)}">Xem bài viết của bạn →</a></div></div>`).join("") : '<p class="muted">Chưa có nhận xét nào. Nộp bài Writing (bấm Save & submit) để giáo viên chấm nhé.</p>'}`;
    markFbSeen(all.map(([k]) => k));
  }
  function feedbackFor(k) {
    const f = window.Cloud && window.Cloud.feedback && window.Cloud.feedback[k]; if (!f || !f.text) return "";
    const isNew = (f.t || 0) > ((S.fbSeen || {})[k] || 0);
    return `<div class="teacher-fb">${isNew ? '<span class="newtag">MỚI</span> ' : ""}<b>Teacher's feedback</b>${f.t ? ` <span class="muted small">· ${new Date(f.t).toLocaleString()}</span>` : ""}<div>${br(f.text)}</div></div>`;
  }
  function writeBox(k, title, promptHtml, model, checklist) {
    const w = S.writing[k], d = (S.wdraft || {})[k];
    const useDraft = d && d.text && (!w || d.t > w.t) && d.text !== (w && w.text);
    const shown = useDraft ? d.text : w ? w.text : "";
    const bak = ((S.wbak || {})[k] || []).filter((b) => wc(b.text) >= wc(shown) + 8 && !shown.includes(b.text.trim())).sort((a, b) => wc(b.text) - wc(a.text) || b.t - a.t)[0];
    return `<section class="part wbox" data-k="${k}"><h2>${title}</h2><div class="prompt-card">${promptHtml}</div>
      ${feedbackFor(k)}
      ${useDraft ? `<div class="notice resume">▶ <b>Đang viết tiếp</b> bản nháp tự lưu lúc ${new Date(d.t).toLocaleString()}. Nhớ bấm <b>Save & submit</b> khi xong.</div>` : ""}
      ${bak ? `<div class="notice resume">⚠️ Có bản nháp dài hơn lúc ${new Date(bak.t).toLocaleString()} (${wc(bak.text)} từ). <button class="btn small" data-restore="${bak.t}">Khôi phục bản này</button><details class="small"><summary>Xem trước</summary><div class="student-text">${br(bak.text)}</div></details></div>` : ""}
      <textarea class="wtext" data-t="${useDraft ? d.t : w ? w.t : 0}" placeholder="Write your answer here (about 100 words)…">${esc(shown)}</textarea>
      <div class="row"><span class="wcount muted small">0 words</span><span class="spacer"></span><button class="btn small ghost" data-model>Show model answer</button><button class="btn small" data-save>Save & submit</button></div>
      <div class="saved muted small">${w ? "Last saved: " + new Date(w.t).toLocaleString() : ""}</div><div class="syncstate small muted"></div>
      <div class="autofb-host">${S.autoFb && S.autoFb[k] && window.WritingFeedback ? window.WritingFeedback.render(S.autoFb[k]) : ""}</div>
      ${window.WritingFeedback ? `<div class="row"><button class="btn small ghost" data-fbrun>🤖 ${S.autoFb && S.autoFb[k] ? "Nhận xét lại" : "Nhận xét tự động (không nộp)"}</button></div>` : ""}
      <div class="check"><b>Self-check</b>${checklist.map((c) => `<label><input type="checkbox"> ${esc(c)}</label>`).join("")}</div>
      <div class="model" hidden><b>Model answer</b><p>${br(model)}</p><p class="muted small">Bài mẫu chỉ để tham khảo cách triển khai ý. Đừng học thuộc nguyên văn.</p></div></section>`;
  }
  function paintSync(el) {
    if (!el) return; const C = window.Cloud;
    if (!C || !C.user) { el.textContent = "💾 Bản nháp tự lưu trên máy này. Đăng nhập để lưu lên tài khoản."; el.className = "syncstate small muted"; return; }
    if (C.pending) { el.textContent = "⏳ Đang lưu lên tài khoản…"; el.className = "syncstate small muted"; return; }
    if (C.lastErr) { el.textContent = "⚠️ Chưa lưu lên tài khoản được (" + C.lastErr + "). Bài vẫn được giữ trên máy này, đừng xoá dữ liệu trình duyệt."; el.className = "syncstate small lowtxt"; return; }
    el.textContent = C.lastOk ? "✓ Đã lưu lên tài khoản lúc " + new Date(C.lastOk).toLocaleTimeString() : "💾 Đã lưu trên máy."; el.className = "syncstate small goodtxt";
  }
  function bindWriting(root) {
    $$(".wbox", root).forEach((box) => {
      const ta = $(".wtext", box), cnt = $(".wcount", box);
      const upd = () => { const n = wc(ta.value); cnt.textContent = n + " words"; cnt.className = "wcount small " + (n >= 90 && n <= 130 ? "goodtxt" : n > 140 ? "lowtxt" : "muted"); };
      let tm = null;
      ta.oninput = () => { upd(); const k = box.dataset.k, now = Date.now(); S.wdraft = S.wdraft || {}; S.wdraft[k] = { text: ta.value, t: now }; ta.dataset.t = now;
        if (wc(ta.value) >= 10) { S.wbak = S.wbak || {}; const list = S.wbak[k] = S.wbak[k] || [], last = list[list.length - 1];
          if (last && now - last.t < 120000 && wc(ta.value) >= wc(last.text) - 3) { last.text = ta.value; last.t = now; } else if (!last || last.text !== ta.value) list.push({ text: ta.value, t: now });
          S.wbak[k] = list.slice(-6); }
        writeLocal();
        clearTimeout(tm); tm = setTimeout(save, 4000); };
      ta.addEventListener("refresh", upd);
      paintSync($(".syncstate", box));
      upd();
      const rb = $("[data-restore]", box); if (rb) rb.onclick = () => { const b = (S.wbak[box.dataset.k] || []).find((x) => String(x.t) === rb.dataset.restore);
        if (!b) return; if (ta.value.trim() && !confirm("Thay chữ đang có trong ô bằng bản nháp " + wc(b.text) + " từ?")) return;
        ta.value = b.text; ta.oninput(); rb.closest(".notice").remove(); ta.focus(); };
      $("[data-model]", box).onclick = (e) => { const m = $(".model", box); m.hidden = !m.hidden; e.target.textContent = m.hidden ? "Show model answer (bài mẫu)" : "Hide model answer"; };
      $("[data-save]", box).onclick = () => {
        if (wc(ta.value) < 20) { alertBox("Viết thêm chút nữa rồi hãy lưu nhé (khoảng 100 từ)."); return; }
        S.writing[box.dataset.k] = { text: ta.value, words: wc(ta.value), t: Date.now() }; if (S.wdraft) delete S.wdraft[box.dataset.k]; markToday(); save();
        $(".saved", box).textContent = "Saved ✓ " + new Date().toLocaleString() + (window.Cloud && window.Cloud.user ? " · your teacher can now see it" : " · log in so your teacher can see it");
        runAutoFb(box, ta.value);
      };
      const fr = $("[data-fbrun]", box); if (fr) fr.onclick = () => { if (wc(ta.value) < 20) { alertBox("Viết khoảng 100 từ rồi hãy nhờ nhận xét nhé."); return; } runAutoFb(box, ta.value); };
    });
  }
  function taskInfo(k) {
    const [tid, w] = k.split("-"), t = testById(tid); if (!t) return { type: "email", prompt: "" };
    if (w === "w1") return { type: "email", prompt: t.writing.p1.email + "\n" + t.writing.p1.task, notes: t.writing.p1.notes };
    const p = t.writing.p2[+w.slice(1) - 2], m = p.prompt.match(/sentence:\s*\n+\s*(.+?)\s*\n/);
    return { type: p.type.toLowerCase(), prompt: p.prompt, mustBegin: m ? m[1].trim() : "" };
  }
  function logWritingErrs(k, res) {
    const src = writingTitle(k);
    (res.checks || []).filter((c) => c.good === false).forEach((c) => {
      const cat = /^Từ nối/.test(c.msg) ? "wr:link" : "wr:task";
      logErr({ cat, src, q: c.msg, a: c.tip, n: 1 }, "wr|" + k + "|" + cat + "|" + c.msg.slice(0, 20));
    });
    const groups = {};
    (res.errors || []).forEach((e) => { const m = (e.msg || "") + " " + (e.type || "");
      const gm = /modal|base form/i.test(m) ? "gram:g7" : /past|tense/i.test(m) ? "gram:g2" : /article|\b(a|an)\b.*(vowel|consonant)/i.test(m) ? "gram:g14" : /preposition/i.test(m) ? "gram:g15" : /agreement|plural|singular|third.person|verb form/i.test(m) ? "gram:g1" : null;
      const cat = /misspell/i.test(e.type || "") || /spelling/i.test(m) ? "wr:spell" : gm || (/comma|punctuation/i.test(m) ? "wr:punct" : "wr:gram");
      (groups[cat] = groups[cat] || []).push(e); });
    Object.entries(groups).forEach(([cat, list]) => logErr({ cat, src, q: list.map((e) => e.wrong).slice(0, 5).join(", "), a: list.map((e) => (e.fix || [])[0]).filter(Boolean).slice(0, 5).join(", "), n: list.length }, "wr|" + k + "|" + cat));
  }
  async function runAutoFb(box, text) {
    if (!window.WritingFeedback) return;
    const k = box.dataset.k, host = $(".autofb-host", box), btn = $("[data-fbrun]", box);
    if (btn) btn.disabled = true;
    try {
      const res = await window.WritingFeedback.run(taskInfo(k), text, host);
      if (res.errors) res.errors = res.errors.slice(0, 15).map((e) => ({ wrong: e.wrong, fix: e.fix, msg: e.msg }));
      S.autoFb = S.autoFb || {}; S.autoFb[k] = res; logWritingErrs(k, res); save();
      host.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (e) { host.innerHTML = '<div class="notice">Chưa nhận xét được (' + esc(e.message || e) + '). Thử lại sau.</div>'; }
    if (btn) { btn.disabled = false; btn.textContent = "🤖 Nhận xét lại"; }
  }
  const EMAIL_CHECK = ["I answered all 4 notes", "I started and ended like an email (Hi... / See you soon)", "I used linking words (because, so, but, also)", "About 100 words", "I checked tenses, -s and spelling"];
  const P2_CHECK = ["I answered every question (article) / started with the given sentence (story)", "I used paragraphs", "I used a variety of tenses and vocabulary", "About 100 words", "I checked my spelling and punctuation"];
  function writingPage(t) {
    const W = t.writing;
    app.innerHTML = `<a class="back-link" href="#/test/${t.id}">← ${esc(t.title)}</a>
      <div class="exam-bar"><div><b>${esc(t.title)} · Writing</b><div class="muted small">${SKILL_VI.writing}. Làm Part 1 và chọn 1 câu trong Part 2.</div></div><div><button class="btn small ghost" id="tstart">Start 45-min timer</button><div class="timer" id="timer" hidden>45:00</div></div></div>
      <div id="exam">
      ${writeBox(t.id + "-w1", "Part 1 <small>Email · bắt buộc</small>", `<p class="muted small">Read this email from your English-speaking friend and the notes you have made.</p><div class="email">${br(W.p1.email)}</div><div class="notes-list">${W.p1.notes.map((n, i) => `<span class="note-tag">${i + 1}. ${esc(n)}</span>`).join("")}</div><p><b>${esc(W.p1.task)}</b></p>`, W.p1.model, EMAIL_CHECK)}
      <h2>Part 2 <small>Chọn 1 trong 2</small></h2>
      <div class="tabs" id="p2tabs">${W.p2.map((x, i) => `<button class="${i ? "" : "active"}" data-i="${i}">Question ${i + 2}: ${esc(x.type)}</button>`).join("")}</div>
      ${W.p2.map((x, i) => `<div class="p2opt" data-i="${i}" ${i ? "hidden" : ""}>${writeBox(t.id + "-w" + (i + 2), x.type, `<p>${br(x.prompt)}</p>`, x.model, P2_CHECK)}</div>`).join("")}
      </div>`;
    bindWriting(app); markFbSeen([1, 2, 3].map((n) => t.id + "-w" + n));
    $$("#p2tabs button").forEach((b) => b.onclick = () => { $$("#p2tabs button").forEach((x) => x.classList.toggle("active", x === b)); $$(".p2opt").forEach((d) => d.hidden = d.dataset.i !== b.dataset.i); });
    $("#tstart").onclick = () => { $("#tstart").hidden = true; $("#timer").hidden = false; startTimer($("#timer"), 45, () => alertBox("45 minutes are up! Finish your sentence and save.")); };
  }

  /* ---------- speaking ---------- */
  /* ---------- recordings: saved in this browser (IndexedDB) ---------- */
  const RecDB = (() => {
    let dbp = null;
    const open = () => dbp || (dbp = new Promise((res, rej) => {
      const r = indexedDB.open("pet-recordings", 1);
      r.onupgradeneeded = () => { const st = r.result.createObjectStore("recs", { keyPath: "id", autoIncrement: true }); st.createIndex("key", "key"); };
      r.onsuccess = () => res(r.result); r.onerror = () => { dbp = null; rej(r.error); };
    }));
    const run = async (mode, fn) => { const db = await open(); return new Promise((res, rej) => { const tx = db.transaction("recs", mode); const q = fn(tx.objectStore("recs")); tx.oncomplete = () => res(q && "result" in q ? q.result : undefined); tx.onerror = () => rej(tx.error); tx.onabort = () => rej(tx.error); }); };
    return { add: (r) => run("readwrite", (s) => s.add(r)), all: () => run("readonly", (s) => s.getAll()), byKey: (k) => run("readonly", (s) => s.index("key").getAll(k)), del: (id) => run("readwrite", (s) => s.delete(id)) };
  })();
  const MOBILE = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform));
  const fmtSec = (x) => `${Math.floor(x / 60)}:${String(Math.round(x) % 60).padStart(2, "0")}`;
  let stopActiveRec = null;
  function recorder(id, seconds, label) {
    return `<div class="recbox" data-rec="${esc(id)}" data-sec="${seconds}" data-label="${esc(label || "")}"><button class="btn small" data-go>🎤 Record (${seconds}s)</button><span class="rtime muted small"></span><div class="transcript"></div><div class="prevs"></div></div>`;
  }
  function recItem(r, withTitle) {
    const url = URL.createObjectURL(r.blob);
    const ext = /mp4|aac|m4a/.test(r.mime || "") ? "m4a" : /ogg/.test(r.mime || "") ? "ogg" : "webm";
    return `<div class="prev" data-id="${r.id}">${withTitle ? `<div class="prev-title">${esc(r.label || r.key)}</div>` : ""}
      <audio controls preload="metadata" src="${url}"></audio>
      <span class="muted small">${new Date(r.t).toLocaleString()} · ${fmtSec(r.dur || 0)}${r.words ? " · " + r.words + " words" : ""}</span>
      <a class="small" href="${url}" download="${esc((r.key || "recording").replace(/[^\w-]+/g, "-"))}-${new Date(r.t).toISOString().slice(0, 16).replace(/[:T]/g, "-")}.${ext}">⬇ Tải</a>
      <button class="note-btn" type="button" data-del="${r.id}">Xoá</button>
      ${r.text ? `<div class="muted small transcript-saved">“${esc(r.text)}”</div>` : ""}</div>`;
  }
  async function drawPrevs(box) {
    const host = $(".prevs", box); if (!host) return;
    let list = [];
    try { list = (await RecDB.byKey(box.dataset.rec)).sort((a, b) => b.t - a.t); } catch (e) { host.innerHTML = '<div class="muted small">Trình duyệt này không cho lưu bản ghi (có thể đang ở chế độ ẩn danh). Bạn vẫn nghe lại được ngay sau khi ghi.</div>'; return; }
    host.innerHTML = list.length ? `<div class="muted small">Đã lưu ${list.length} bản ghi trên máy này${list.length > 3 ? " (hiện 3 bản mới nhất, xem tất cả ở <a href='#/recordings'>Recordings</a>)" : ""}:</div>` + list.slice(0, 3).map((r) => recItem(r, false)).join("") : "";
    $$("[data-del]", host).forEach((b) => b.onclick = async () => { if (!confirm("Xoá bản ghi này?")) return; await RecDB.del(+b.dataset.del); drawPrevs(box); });
  }
  function bindRecorders(root) {
    $$(".recbox", root).forEach((box) => {
      const btn = $("[data-go]", box), sec = +box.dataset.sec, tr = $(".transcript", box), rt = $(".rtime", box);
      let stopFn = null;
      drawPrevs(box);
      btn.onclick = async () => {
        if (stopFn) { stopFn(); return; }
        if (stopActiveRec) stopActiveRec();
        if (!navigator.mediaDevices || !window.MediaRecorder) { alertBox("Trình duyệt này không ghi âm được. Hãy dùng Chrome, Edge hoặc Safari bản mới."); return; }
        let stream;
        try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
        catch (e) { alertBox(e && e.name === "NotAllowedError" ? "Bạn chưa cho phép dùng micro. Bấm biểu tượng ổ khoá cạnh thanh địa chỉ → cho phép Micro, rồi thử lại." : "Không mở được micro (" + (e && e.name || e) + ")."); return; }
        const chunks = []; let rec;
        try { rec = new MediaRecorder(stream); } catch (e) { stream.getTracks().forEach((x) => x.stop()); alertBox("Không ghi âm được trên trình duyệt này."); return; }
        rec.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
        rec.start(1000);
        // live transcript only on computers: on phones it fights the recorder for the microphone
        let sr = null, srText = "", srOn = !MOBILE && !!SR;
        const startSR = () => { if (!srOn) return; sr = listen((txt) => { tr.textContent = srText + txt; }, (fin) => { srText += fin; if (srOn) startSR(); }); if (!sr) srOn = false; };
        tr.textContent = srOn ? "Đang ghi… (lời bạn nói sẽ hiện ở đây)" : "Đang ghi…"; startSR();
        const t0 = Date.now(); btn.innerHTML = '<span class="rec-dot"></span> Stop'; box.classList.add("recording");
        const tick = setInterval(() => { const s2 = Math.floor((Date.now() - t0) / 1000); rt.textContent = `${s2}s / ${sec}s`; if (s2 >= sec) stopFn(); }, 250);
        stopFn = () => {
          clearInterval(tick); stopFn = null; stopActiveRec = null; srOn = false; box.classList.remove("recording");
          if (sr) try { sr.stop(); } catch (e) { /* ignore */ }
          btn.textContent = `🎤 Record again (${sec}s)`;
          const dur = (Date.now() - t0) / 1000;
          rec.onstop = async () => {
            stream.getTracks().forEach((x) => x.stop());
            const text = (tr.textContent.startsWith("Đang ghi") ? "" : tr.textContent).trim();
            tr.textContent = text ? "“" + text + "”" : "";
            if (!chunks.length) { rt.textContent = "Không thu được âm thanh. Kiểm tra micro rồi thử lại."; return; }
            const blob = new Blob(chunks, { type: rec.mimeType || chunks[0].type || "audio/webm" });
            rt.textContent = `${fmtSec(dur)}${text ? " · " + wc(text) + " words" : ""} · đang lưu…`;
            try { await RecDB.add({ key: box.dataset.rec, label: box.dataset.label, blob, mime: blob.type, dur, text, words: wc(text), t: Date.now() }); rt.textContent = rt.textContent.replace("đang lưu…", "đã lưu ✓"); }
            catch (e) { rt.textContent = rt.textContent.replace("đang lưu…", "chưa lưu được"); const h = $(".prevs", box); if (h) h.insertAdjacentHTML("afterbegin", recItem({ id: 0, key: box.dataset.rec, blob, mime: blob.type, dur, t: Date.now() }, false)); return; }
            S.recCount = (S.recCount || 0) + 1; markToday(); save(); drawPrevs(box);
          };
          if (rec.state !== "inactive") rec.stop(); else rec.onstop();
        };
        stopActiveRec = stopFn;
      };
    });
  }
  async function recordingsPage() {
    app.innerHTML = `<div class="kicker">Speaking</div><div class="page-head"><h1>Recordings</h1><span class="en">bản ghi âm của tôi</span></div>
      <p class="muted">Bản ghi được lưu <b>trong trình duyệt trên máy này</b> (không tải lên mạng, không đồng bộ sang máy khác). Muốn gửi cho giáo viên, bấm ⬇ Tải rồi gửi file qua Zalo/Messenger.</p><div id="rlist"><p class="muted">Loading…</p></div>`;
    let list;
    try { list = (await RecDB.all()).sort((a, b) => b.t - a.t); } catch (e) { $("#rlist").innerHTML = '<div class="notice">Trình duyệt này không cho lưu bản ghi (có thể đang ở chế độ ẩn danh).</div>'; return; }
    if (!list.length) { $("#rlist").innerHTML = '<p class="muted">Chưa có bản ghi nào. Vào một đề → Speaking, hoặc Tips → Speaking để luyện.</p>'; return; }
    const groups = {}; list.forEach((r) => { const g = r.key.startsWith("bank") ? "Speaking bank" : ((testById(r.key.split("-")[0]) || {}).title || "Other"); (groups[g] = groups[g] || []).push(r); });
    $("#rlist").innerHTML = `<p class="muted small">${list.length} bản ghi · khoảng ${(list.reduce((n, r) => n + (r.blob ? r.blob.size : 0), 0) / 1048576).toFixed(1)} MB</p>` +
      Object.entries(groups).map(([g, rs]) => `<h2>${esc(g)}</h2>${rs.map((r) => recItem(r, true)).join("")}`).join("");
    $$("[data-del]", $("#rlist")).forEach((b) => b.onclick = async () => { if (!confirm("Xoá bản ghi này?")) return; await RecDB.del(+b.dataset.del); recordingsPage(); });
  }
  function sample(part, i) {
    const s = ((window.SPEAKING_SAMPLES || {})[part] || [])[i]; if (!s) return "";
    const body = s.split("\n").map((ln) => `<p>${esc(ln)}</p>`).join("");
    return `<details class="sample"><summary>💬 Sample answer (câu trả lời mẫu)</summary>${body}<div class="row">${speakBtn(s.replace(/^[AB]: /gm, ""))}<span class="muted small">Nghe bài mẫu. Học cách triển khai ý, đừng học thuộc nguyên văn.</span></div></details>`;
  }
  function speakingTest(t) {
    const B = window.SPEAKING_BANK, sp = t.speaking;
    app.innerHTML = `<a class="back-link" href="#/test/${t.id}">← ${esc(t.title)}</a>
      <div class="exam-bar"><div><b>${esc(t.title)} · Speaking</b><div class="muted small">${SKILL_VI.speaking}. Nên luyện cùng 1 người bạn đóng vai thí sinh B.</div></div></div>
      <div class="notice">Bấm 🔊 để nghe câu hỏi, bấm 🎤 để ghi âm. Bản ghi tự lưu trên máy này (không tải lên mạng), mở lại vẫn nghe được. Xem tất cả ở <a href="#/recordings">Recordings</a>.</div>
      <section class="part"><h2>Part 1 <small>Interview · 2-3 phút</small></h2><p class="muted small">Trả lời 2-3 câu cho mỗi câu hỏi, có lý do hoặc ví dụ.</p>
        ${sp.p1.map((i, n) => `<div class="prompt">${speakBtn(B.p1[i])}<div class="q">${esc(B.p1[i])}</div>${recorder(t.id + "-s1-" + i, 30, "Part 1: " + B.p1[i])}${sample("p1", i)}</div>`).join("")}</section>
      <section class="part"><h2>Part 2 <small>Describe a photo · 1 phút mỗi ảnh</small></h2><p class="muted small">Trong đề thật bạn sẽ nhìn ảnh. Ở đây hãy đọc mô tả, tưởng tượng bức ảnh, rồi tự mô tả lại bằng lời của mình trong 1 phút (người, nơi chốn, hành động, đoán cảm xúc).</p>
        ${sp.p2.map((i, n) => `<div class="photo"><div class="ph-title">Photo ${n ? "B" : "A"}: ${esc(B.p2[i].title)}</div><details><summary>Show the photo description</summary><p>${esc(B.p2[i].desc)}</p></details>${recorder(t.id + "-s2-" + i, 60, "Part 2 photo: " + B.p2[i].title)}${sample("p2", i)}</div>`).join("")}</section>
      <section class="part"><h2>Part 3 <small>Collaborative task · 2-3 phút</small></h2><div class="prompt-card"><p>${speakBtn(B.p3[sp.p3].situation)} ${esc(B.p3[sp.p3].situation)}</p><div class="opt-cloud">${B.p3[sp.p3].options.map((o) => `<span>${esc(o)}</span>`).join("")}</div></div>
        <p class="muted small">Nói về từng lựa chọn (ưu/nhược), hỏi ý kiến bạn cặp, rồi cùng chọn phương án tốt nhất.</p>${recorder(t.id + "-s3-" + sp.p3, 150, "Part 3: " + B.p3[sp.p3].situation.slice(0, 60) + "…")}${sample("p3", sp.p3)}</section>
      <section class="part"><h2>Part 4 <small>Discussion · 3 phút</small></h2>${sp.p4.map((i, n) => `<div class="prompt">${speakBtn(B.p4[i])}<div class="q">${esc(B.p4[i])}</div>${recorder(t.id + "-s4-" + i, 45, "Part 4: " + B.p4[i])}${sample("p4", i)}</div>`).join("")}</section>
      <div class="check"><b>Self-check</b>${["I answered with full sentences and gave reasons", "I described the photo for about 1 minute without long pauses", "I asked my partner's opinion in Part 3", "I used a range of vocabulary, not just 'good' and 'nice'", "I spoke clearly and not too fast"].map((c) => `<label><input type="checkbox"> ${esc(c)}</label>`).join("")}</div>
      <div class="row" style="margin-top:16px"><button class="btn" id="spDone">${S.speak[t.id] ? "✓ Practised" : "Mark as practised"}</button></div>`;
    bindRecorders(app);
    $("#spDone").onclick = () => { S.speak[t.id] = Date.now(); markToday(); save(); $("#spDone").textContent = "✓ Practised"; };
  }

  /* ---------- skills (writing tips, speaking bank, resources) ---------- */
  function skillsPage(tab) {
    app.innerHTML = `<div class="kicker">Tips</div><div class="page-head"><h1>Skills & resources</h1><span class="en">mẹo và tài liệu</span></div>
      ${tabs("#/skills", tab, [["strategies", "Mẹo làm bài"], ["writing", "Writing"], ["speaking", "Speaking"], ["resources", "Official tests"]])}<div id="pane"></div>`;
    const pane = $("#pane");
    if (tab === "speaking") {
      const B = window.SPEAKING_BANK;
      notes(pane, window.SPEAKING_GUIDE);
      pane.insertAdjacentHTML("beforeend", `<h2>Speaking bank <small>luyện thêm</small></h2>
        <p class="muted small">Bản ghi tự lưu trên máy này. <a href="#/recordings">Xem tất cả bản ghi →</a></p><div class="row"><button class="btn small" id="rp1">Random Part 1 question</button><button class="btn small" id="rp2">Random photo</button><button class="btn small" id="rp3">Random Part 3 task</button><button class="btn small" id="rp4">Random Part 4 question</button></div>
        <div id="bank" style="margin-top:14px"></div>`);
      const bank = $("#bank");
      const pick = (a) => a[Math.floor(Math.random() * a.length)];
      $("#rp1").onclick = () => { if (stopActiveRec) stopActiveRec(); const q = pick(B.p1); bank.innerHTML = `<div class="prompt">${speakBtn(q)}<div class="q">${esc(q)}</div>${recorder("bank-p1-" + B.p1.indexOf(q), 30, "Part 1: " + q)}${sample("p1", B.p1.indexOf(q))}</div>`; bindRecorders(bank); say(q); };
      $("#rp2").onclick = () => { if (stopActiveRec) stopActiveRec(); const p = pick(B.p2); bank.innerHTML = `<div class="photo"><div class="ph-title">${esc(p.title)}</div><p>${esc(p.desc)}</p>${recorder("bank-p2-" + B.p2.indexOf(p), 60, "Part 2 photo: " + p.title)}${sample("p2", B.p2.indexOf(p))}</div>`; bindRecorders(bank); };
      $("#rp3").onclick = () => { if (stopActiveRec) stopActiveRec(); const p = pick(B.p3); bank.innerHTML = `<div class="prompt-card"><p>${esc(p.situation)}</p><div class="opt-cloud">${p.options.map((o) => `<span>${esc(o)}</span>`).join("")}</div></div>${recorder("bank-p3-" + B.p3.indexOf(p), 150, "Part 3: " + p.situation.slice(0, 60) + "…")}${sample("p3", B.p3.indexOf(p))}`; bindRecorders(bank); };
      $("#rp4").onclick = () => { if (stopActiveRec) stopActiveRec(); const q = pick(B.p4); bank.innerHTML = `<div class="prompt">${speakBtn(q)}<div class="q">${esc(q)}</div>${recorder("bank-p4-" + B.p4.indexOf(q), 45, "Part 4: " + q)}${sample("p4", B.p4.indexOf(q))}</div>`; bindRecorders(bank); say(q); };
      return;
    }
    if (tab === "strategies") { pane.innerHTML = `<p class="muted">Mẹo cho từng Part của đề thi. Đọc trước khi làm đề, và đọc lại trước ngày thi.</p>`; const box = document.createElement("div"); pane.appendChild(box); notes(box, window.STRATEGIES); return; }
    if (tab === "resources") {
      pane.innerHTML = `<p class="muted">Đề mẫu chính thức của Cambridge, miễn phí. Nên làm ở tuần 3-4 sau khi đã làm xong ${T.length} đề trên web để kiểm tra trình độ thật.</p>
        ${window.LINKS.map((l) => `<div class="note"><h3><a href="${esc(l.u)}" target="_blank" rel="noopener">${esc(l.t)} ↗</a></h3><p style="margin:0">${esc(l.d)}</p></div>`).join("")}`;
      return;
    }
    notes(pane, window.WRITING_GUIDE);
    pane.insertAdjacentHTML("beforeend", `<h2>Writing tasks <small>tất cả đề viết</small></h2>
      <table class="ptable"><thead><tr><th>Test</th><th>Part 1 Email</th><th>Part 2 Article</th><th>Part 2 Story</th></tr></thead><tbody>
      ${T.map((t) => `<tr><td><a href="#/test/${t.id}/writing">${esc(t.title)}</a></td>${[1, 2, 3].map((n) => `<td>${S.writing[t.id + "-w" + n] ? "✓ " + S.writing[t.id + "-w" + n].words + " words" : "-"}${window.Cloud && window.Cloud.feedback && window.Cloud.feedback[t.id + "-w" + n] ? " 💬" : ""}</td>`).join("")}</tr>`).join("")}
      </tbody></table><p class="muted small">💬 = giáo viên đã nhận xét.</p>`);
  }

  /* ---------- progress ---------- */
  function progressPage() {
    app.innerHTML = `<a class="back-link" href="#/tests">← Tests</a><div class="page-head"><h1>My scores</h1><span class="en">điểm của tôi</span></div>
      <table class="ptable"><thead><tr><th></th>${T.map((t) => `<th>${esc(t.title.replace("Practice ", ""))}</th>`).join("")}</tr></thead><tbody>
      <tr><td><b>Reading (full)</b></td>${T.map((t) => `<td>${scoreTag(t.id + "-reading", 32)}</td>`).join("")}</tr>
      <tr><td><b>Listening (full)</b></td>${T.map((t) => `<td>${scoreTag(t.id + "-listening", 25)}</td>`).join("")}</tr>
      <tr><td><b>Writing</b></td>${T.map((t) => `<td>${[1, 2, 3].filter((n) => S.writing[t.id + "-w" + n]).length ? "✓" : "-"}</td>`).join("")}</tr>
      <tr><td><b>Speaking</b></td>${T.map((t) => `<td>${S.speak[t.id] ? "✓" : "-"}</td>`).join("")}</tr>
      </tbody></table>
      <h2>Grammar</h2>${G.map((g) => `<div class="arow"><span>${esc(g.title)}</span><b class="${S.best["gram-" + g.id] >= 80 ? "good" : S.best["gram-" + g.id] < 50 ? "low" : ""}">${S.best["gram-" + g.id] != null ? S.best["gram-" + g.id] + "%" : "-"}</b></div>`).join("")}
      <h2>Recent activity</h2>${S.log.slice(-15).reverse().map((r) => `<div class="arow small"><span>${esc(labelFor(r.k))}</span><span class="muted">${r.pct}% · ${new Date(r.t).toLocaleDateString()}</span></div>`).join("") || '<p class="muted">Nothing yet.</p>'}`;
  }
  /* ---------- error log: track frequent mistakes, suggest what to review ---------- */
  function logErr(e, id) {
    S.errs = S.errs || {};
    id = id || Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const prev = S.errs[id];
    S.errs[id] = Object.assign({}, e, { t: Date.now(), n: prev && e.n == null ? (prev.n || 1) + 1 : e.n || 1 });
    const ks = Object.keys(S.errs);
    if (ks.length > 500) ks.sort((a, b) => S.errs[a].t - S.errs[b].t).slice(0, ks.length - 500).forEach((k) => delete S.errs[k]);
  }
  const R_NAME = { 1: "Thông báo ngắn (notices)", 2: "Ghép người với mô tả", 3: "Bài đọc dài, chọn đáp án", 4: "Điền câu vào bài", 5: "Chọn từ điền vào chỗ trống (từ vựng)", 6: "Điền 1 từ (ngữ pháp)" };
  const L_NAME = { 1: "Đoạn ngắn, chọn tranh", 2: "Hội thoại ngắn, ý kiến và cảm xúc", 3: "Nghe điền thông tin", 4: "Phỏng vấn dài" };
  const WR_NAME = { "wr:link": "Writing: từ nối", "wr:len": "Writing: độ dài bài", "wr:para": "Writing: chia đoạn", "wr:task": "Writing: bố cục và yêu cầu đề (đủ ý, độ dài, chia đoạn)", "wr:spell": "Writing: chính tả", "wr:gram": "Writing: ngữ pháp trong bài viết", "wr:punct": "Writing: dấu câu" };
  // nearest practice page of a part the student has not done well yet
  function partPractice(sk, p) {
    const pre = sk === "reading" ? "r" : "l";
    const t = T.find((x) => S.best[x.id + "-" + pre + p] == null && !S.attempts[x.id + "-" + pre + p]) || T.find((x) => (S.best[x.id + "-" + pre + p] || 0) < 80) || T[0];
    return { label: "Luyện " + (sk === "reading" ? "Reading" : "Listening") + " Part " + p + " · " + t.title, href: `#/test/${t.id}/${sk}/${p}` };
  }
  function catInfo(cat) {
    let m;
    if ((m = cat.match(/^gram:(g\d+)$/))) { const g = G.find((x) => x.id === m[1]) || { title: m[1] };
      return { skill: "Grammar", title: "Ngữ pháp: " + g.title, keys: ["gram-" + m[1], "gramadv-" + m[1]], go: [{ label: "Đọc ghi chú", href: `#/grammar/${m[1]}` }, { label: "Làm quiz", href: `#/grammar/${m[1]}/quiz` }, { label: "Ứng dụng 🔥", href: `#/grammar/${m[1]}/apply` }] }; }
    if ((m = cat.match(/^vocab:(v\d+)$/))) { const v = V.find((x) => x.id === m[1]) || { title: m[1] };
      return { skill: "Vocab", title: "Từ vựng: " + v.title, keys: ["vocab-" + m[1], "vctx-" + m[1], "vtype-" + m[1]], go: [{ label: "Flashcards", href: `#/vocab/${m[1]}/flash` }, { label: "Điền từ", href: `#/vocab/${m[1]}/context` }, { label: "Gõ từ", href: `#/vocab/${m[1]}/type` }] }; }
    if ((m = cat.match(/^r(\d)$/))) { const p = +m[1], go = [partPractice("reading", p), { label: "Mẹo làm Part " + p, href: "#/skills/strategies" }];
      if (p === 5) go.push({ label: "Thử thách từ vựng", href: "#/vocab-challenge" }); if (p === 6) go.push({ label: "Quick test ngữ pháp", href: "#/quick" });
      return { skill: "Reading", title: `Reading Part ${p}: ${R_NAME[p]}`, keys: T.flatMap((t) => [t.id + "-r" + p, t.id + "-reading"]), go }; }
    if ((m = cat.match(/^l(\d)$/))) { const p = +m[1], go = [partPractice("listening", p), { label: "Mẹo làm Part " + p, href: "#/skills/strategies" }];
      if (p === 3 || p === 1) go.splice(1, 0, { label: "Nghe & điền từ", href: "#/dictation" });
      return { skill: "Listening", title: `Listening Part ${p}: ${L_NAME[p]}`, keys: T.flatMap((t) => [t.id + "-l" + p, t.id + "-listening"]), go }; }
    if (cat === "dict") return { skill: "Listening", title: "Nghe chính tả: từ hay nghe sót", keys: ["dict-easy", "dict-mid", "dict-hard", "dict-full"], go: [{ label: "Ôn câu nghe sai", href: "#/dictation/miss" }, { label: "Nghe & điền từ", href: "#/dictation" }] };
    if (cat.startsWith("wr:")) {
      const go = cat === "wr:link" ? [{ label: "Ngữ pháp: Linking words", href: "#/grammar/g16" }, { label: "Mẫu câu Writing", href: "#/skills/writing" }]
        : cat === "wr:spell" ? [{ label: "Gõ từ (luyện chính tả)", href: "#/vocab-challenge" }, { label: "Nghe & chép cả câu", href: "#/dictation" }]
        : cat === "wr:gram" ? [{ label: "Quick test ngữ pháp", href: "#/quick" }, { label: "Mẹo Writing", href: "#/skills/writing" }]
        : [{ label: "Cách làm bài Writing", href: "#/skills/writing" }, { label: "Viết thêm 1 bài", href: "#/tests" }];
      return { skill: "Writing", title: WR_NAME[cat] || "Writing", keys: [], go };
    }
    return { skill: "Khác", title: cat, keys: [], go: [] };
  }
  // all mistakes: logged errors + wrong answers in the latest attempt of every test part
  function allErrors(st) {
    st = st || S; const out = [];
    Object.entries(st.errs || {}).forEach(([id, e]) => out.push(Object.assign({ id }, e)));
    Object.entries(st.attempts || {}).forEach(([key, a]) => {
      const t = testById(key.split("-")[0]); if (!t || !a.wrong) return;
      const answered = Object.keys(a.ans || {}).length; if (answered < Math.max(2, a.total * 0.3)) return; // skip empty submissions
      a.wrong.forEach((k) => out.push({ id: key + ":" + k, cat: k.split("-")[0], src: examLabel(key), q: qText(t, k), g: (a.ans || {})[k] == null ? "(bỏ trống)" : "", t: a.t, n: 1, href: `#/review/${t.id}/${key.includes("reading") || /-r\d/.test(key) ? "reading" : "listening"}/${/-[rl]\d$/.test(key) ? key.slice(-1) : 0}` }));
    });
    return out.sort((a, b) => b.t - a.t);
  }
  function weakSpots(st, limit) {
    st = st || S; const now = Date.now(), by = {};
    allErrors(st).forEach((e) => { if (!e.cat) return; const w = Math.pow(0.5, (now - e.t) / (7 * 864e5)) * (e.n || 1);
      const b = by[e.cat] = by[e.cat] || { cat: e.cat, score: 0, count: 0, last: 0, ex: null }; b.score += w; b.count += e.n || 1; if (e.t > b.last) { b.last = e.t; b.ex = e; } });
    // grammar topics with a low best score count too, even without detailed mistakes
    G.forEach((g) => { const B = st.best || {}, best = Math.min(B["gram-" + g.id] ?? 101, B["gramadv-" + g.id] ?? 101); if (best < 75 && !by["gram:" + g.id]) by["gram:" + g.id] = { cat: "gram:" + g.id, score: (100 - best) / 30, count: 0, last: 0, low: best }; });
    const res = Object.values(by).map((b) => {
      const info = catInfo(b.cat);
      // practised well after the last mistake: lower the priority
      const fixed = (st.log || []).some((l) => info.keys.includes(l.k) && l.t > b.last && l.pct >= 80);
      return Object.assign(b, info, { fixed, score: b.score * (fixed ? 0.3 : 1) });
    }).filter((b) => b.score > 0.05).sort((a, b) => b.score - a.score);
    return limit ? res.slice(0, limit) : res;
  }
  function spotCard(s, compact) {
    const ex = s.ex, why = s.count ? `${s.count} lỗi${s.last ? " · gần nhất " + new Date(s.last).toLocaleDateString() : ""}` : `điểm quiz ${s.low}%`;
    return `<div class="spot"><div class="row"><b>${esc(s.title)}</b><span class="spacer"></span><span class="tag">${esc(s.skill)}</span></div>
      <div class="muted small">${why}${s.fixed ? " · đã ôn lại tốt, nhớ làm thêm 1 lần nữa" : ""}</div>
      ${!compact && ex && ex.q ? `<div class="small spot-ex">❌ ${esc(String(ex.q).slice(0, 140))}${ex.g ? ` · bạn trả lời: <b class="lowtxt">${esc(ex.g)}</b>` : ""}${ex.a ? (String(ex.cat).startsWith("wr:") ? `<br>💡 ${esc(String(ex.a).slice(0, 160))}` : ` · đúng: <b class="goodtxt">${esc(ex.a)}</b>`) : ""}</div>` : ""}
      <div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap">${s.go.slice(0, compact ? 2 : 3).map((g, i) => `<a class="btn small ${i ? "ghost" : ""}" href="${g.href}">${esc(g.label)} →</a>`).join("")}</div></div>`;
  }
  function errorsPage() {
    const spots = weakSpots(S), errs = allErrors(S), since = Date.now() - 14 * 864e5;
    const skills = ["Reading", "Listening", "Grammar", "Vocab", "Writing"].map((sk) => [sk, errs.filter((e) => e.t > since && catInfo(e.cat || "").skill === sk).reduce((n, e) => n + (e.n || 1), 0)]);
    const max = Math.max(1, ...skills.map((x) => x[1]));
    app.innerHTML = `<div class="kicker">Error log</div><div class="page-head"><h1>Sổ lỗi sai</h1><span class="en">my mistakes</span></div>
      <p class="muted">Web tự ghi lại câu sai ở đề thi, quiz ngữ pháp, từ vựng, nghe điền từ và lỗi trong bài viết, rồi gợi ý phần nên ôn trước. Bấm nút để đi thẳng tới phần đó.</p>
      <h2>🎯 Nên ôn trước <small>ưu tiên lỗi lặp lại và lỗi gần đây</small></h2>
      ${spots.length ? `<div class="spots">${spots.slice(0, 6).map((s) => spotCard(s)).join("")}</div>` : '<p class="muted">Chưa có lỗi nào được ghi lại. Làm vài bài quiz hoặc đề thi rồi quay lại đây nhé.</p>'}
      <h2>Lỗi theo kỹ năng <small>14 ngày qua</small></h2>
      <div class="errbars">${skills.map(([sk, n]) => `<div class="errbar"><span>${sk}</span><div class="bar"><span style="width:${Math.round(n / max * 100)}%"></span></div><b>${n}</b></div>`).join("")}</div>
      <h2>Lỗi gần đây <small>${Math.min(errs.length, 40)} lỗi mới nhất</small></h2>
      ${errs.length ? errs.slice(0, 40).map((e) => { const info = catInfo(e.cat || ""); return `<div class="arow small errrow"><span><span class="tag">${esc(info.skill)}</span> ${esc(e.src || info.title)}<br><span class="muted">${esc(String(e.q || "").slice(0, 160))}</span>${e.g ? ` · <b class="lowtxt">${esc(e.g)}</b>` : ""}${e.a ? ` → <b class="goodtxt">${esc(e.a)}</b>` : ""}</span><span class="muted">${new Date(e.t).toLocaleDateString()}${e.href ? ` · <a href="${e.href}">xem</a>` : ""}</span></div>`; }).join("") : '<p class="muted">Chưa có.</p>'}`;
  }
  /* ---------- listening dictation: nghe rồi điền từ ---------- */
  const STOP = new Set("the a an and or but so to of in on at for with from by about as is are was were be been being am do does did have has had i you he she it we they me him her us them my your his its our their this that these those there here what which who when where why how not no yes very really just also too then than if because will would can could should shall may might must let's i'm i've i'll i'd you're it's that's don't didn't doesn't isn't wasn't can't won't okay oh well".split(" "));
  let DICT = null;
  function dictBank() {
    if (DICT) return DICT;
    DICT = [];
    T.forEach((t) => {
      const Lz = t.listening || {}; let n = 0;
      const add = (line, part) => {
        const text = String(line).replace(/^[A-Z][A-Za-z]{0,6}:\s*/, "");
        text.split(/(?<=[.!?])\s+/).forEach((sen) => {
          const w = (sen.match(/[A-Za-z0-9'’-]+/g) || []).length;
          if (w >= 6 && w <= 26) DICT.push({ id: t.id + "-" + part + "-" + (n++), test: t.id, part, text: sen.trim() });
        });
      };
      (Lz.p1 || []).forEach((q) => q.s.forEach((x) => add(x, 1)));
      (Lz.p2 || []).forEach((q) => q.s.forEach((x) => add(x, 2)));
      ((Lz.p3 || {}).s || []).forEach((x) => add(x, 3));
      ((Lz.p4 || {}).s || []).forEach((x) => add(x, 4));
    });
    return DICT;
  }
  const dnorm = (s) => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9']/g, "");
  const NUMW = { "1": "one", "2": "two", "3": "three", "4": "four", "5": "five", "6": "six", "7": "seven", "8": "eight", "9": "nine", "10": "ten", "12": "twelve", "15": "fifteen", "20": "twenty", "30": "thirty", "40": "forty", "50": "fifty", "100": "hundred" };
  function dsame(a, b) { a = dnorm(a); b = dnorm(b); return a === b || NUMW[a] === b || NUMW[b] === a; }
  function lev(a, b) { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; }
  // choose which words to hide: content words, numbers and names first
  function dictMake(item, level) {
    const toks = item.text.split(/(\s+)/);
    const cand = [];
    toks.forEach((tk, i) => { const core = tk.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9']+$/g, ""); const low = core.toLowerCase();
      if (!core || STOP.has(low) || core.length < 3) return;
      const score = (/\d/.test(core) ? 3 : 0) + (core.length >= 6 ? 2 : 1) + (/^[A-Z]/.test(core) && i > 0 ? 1 : 0) + Math.random();
      cand.push({ i, core, score }); });
    if (level === "full") return { toks, gaps: toks.map((tk, i) => ({ i, core: tk.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9']+$/g, "") })).filter((g) => g.core) };
    const n = level === "easy" ? 1 : level === "mid" ? Math.min(3, Math.max(2, Math.round(cand.length / 3))) : Math.min(6, Math.max(4, Math.round(cand.length / 2)));
    const gaps = cand.sort((a, b) => b.score - a.score).slice(0, n).sort((a, b) => a.i - b.i);
    return { toks, gaps };
  }
  function dictPage(pre) {
    const lv = S.dictLevel || "mid", src = pre === "miss" ? "miss" : S.dictSrc || "all";
    const miss = Object.keys(S.dictMiss || {}).filter((k) => !S.dictMiss[k].ok);
    app.innerHTML = `<a class="back-link" href="#/tests">← Tests</a><div class="page-head"><h1>Nghe & điền từ</h1><span class="en">listening dictation</span></div>
      <p class="lead">Nghe từng câu trong bài nghe của 8 đề rồi gõ từ còn thiếu. Luyện nghe chính tả, số, tên riêng như Listening Part 3.</p>
      <div class="row wrap" style="gap:12px;margin:10px 0">
        <label class="field" style="margin:0">Mức độ <select id="dlv"><option value="easy">Dễ: 1 từ/câu</option><option value="mid">Vừa: 2-3 từ/câu</option><option value="hard">Khó: 4-6 từ/câu</option><option value="full">Chép cả câu</option></select></label>
        <label class="field" style="margin:0">Nguồn <select id="dsrc"><option value="all">Tất cả 8 đề</option>${T.map((t) => `<option value="${t.id}">${esc(t.title)}</option>`).join("")}<option value="miss">Ôn câu sai (${miss.length})</option></select></label>
        <label class="field" style="margin:0">Số câu <select id="dlen"><option>5</option><option selected>10</option><option>15</option><option>20</option></select></label>
        <button class="btn" id="dgo">Bắt đầu</button></div>
      <p class="muted small">Mẹo: nghe 1 lần lấy ý, lần 2 gõ, lần 3 kiểm tra. Bấm <b>🐢</b> để nghe chậm. Phím tắt: <b>Ctrl + Space</b> nghe lại, <b>Enter</b> kiểm tra / câu tiếp.</p>
      <div id="dpane"></div>`;
    $("#dlv").value = lv; $("#dsrc").value = src === "miss" && !miss.length ? "all" : src;
    $("#dgo").onclick = () => { S.dictLevel = $("#dlv").value; S.dictSrc = $("#dsrc").value; save();
      let pool = dictBank(); if (S.dictSrc === "miss") pool = pool.filter((x) => miss.includes(x.id)); else if (S.dictSrc !== "all") pool = pool.filter((x) => x.test === S.dictSrc);
      if (!pool.length) { $("#dpane").innerHTML = '<p class="muted">Chưa có câu nào ở mục này.</p>'; return; }
      dictRun($("#dpane"), shuffle(pool).slice(0, +$("#dlen").value), S.dictLevel); };
  }
  function dictRun(pane, items, level) {
    let i = 0, right = 0, total = 0, done = false, plays = 0;
    const draw = () => {
      if (i >= items.length) return finish();
      const it = items[i], m = dictMake(it, level); done = false; plays = 0;
      const gi = new Set(m.gaps.map((g) => g.i));
      const body = level === "full" ? `<textarea class="wtext dfull" rows="3" placeholder="Gõ lại cả câu bạn nghe được…" autocapitalize="off" spellcheck="false"></textarea>`
        : `<div class="dsent">${m.toks.map((tk, k) => { if (!gi.has(k)) return esc(tk); const core = m.gaps.find((g) => g.i === k).core, pre = tk.slice(0, tk.indexOf(core)), post = tk.slice(tk.indexOf(core) + core.length);
            return `${esc(pre)}<input class="gapin din" data-i="${k}" size="${Math.max(4, core.length + 1)}" autocomplete="off" autocapitalize="off" spellcheck="false">${esc(post)}`; }).join("")}</div>`;
      pane.innerHTML = `<div class="dcard"><div class="row"><b>Câu ${i + 1}/${items.length}</b><span class="spacer"></span><span class="muted small">${esc((testById(it.test) || {}).title || "")} · Listening Part ${it.part}</span></div>
        <div class="row" style="gap:8px;margin:10px 0"><button class="btn" id="dplay">▶ Nghe</button><button class="btn ghost" id="dslow" title="Nghe chậm">🐢 Chậm</button><span class="muted small" id="dplays"></span></div>
        ${body}<div class="dfb small"></div>
        <div class="row" style="gap:8px;margin-top:10px"><button class="btn" id="dcheck">Kiểm tra</button><button class="btn ghost" id="dshow">Hiện đáp án</button><span class="spacer"></span><span class="muted small dscore">Đúng ${right}/${total} từ</span></div></div>`;
      const play = (slow) => { plays++; $("#dplays").textContent = "Đã nghe " + plays + " lần"; say(it.text, slow ? 0.65 : (S.rate || 0.9)); const f = $(".din, .dfull", pane); if (f) f.focus(); };
      $("#dplay").onclick = () => play(false); $("#dslow").onclick = () => play(true);
      setTimeout(() => play(false), 300);
      const check = (reveal) => {
        if (done) { i++; return draw(); }
        done = true; let ok = 0, n = 0; const wrongs = [];
        if (level === "full") {
          const want = m.gaps.map((g) => g.core), got = ($(".dfull", pane).value.match(/[A-Za-z0-9'’-]+/g) || []);
          // align word by word (simple LCS)
          const A = want.map(dnorm), B = got.map(dnorm), L2 = Array.from({ length: A.length + 1 }, () => Array(B.length + 1).fill(0));
          for (let x = A.length - 1; x >= 0; x--) for (let y = B.length - 1; y >= 0; y--) L2[x][y] = A[x] === B[y] || dsame(A[x], B[y]) ? L2[x + 1][y + 1] + 1 : Math.max(L2[x + 1][y], L2[x][y + 1]);
          const hit = new Set(); let x = 0, y = 0; while (x < A.length && y < B.length) { if (A[x] === B[y] || dsame(A[x], B[y])) { hit.add(x); x++; y++; } else if (L2[x + 1][y] >= L2[x][y + 1]) x++; else y++; }
          n = want.length; ok = hit.size;
          $(".dfb", pane).innerHTML = `<div class="dsent">${want.map((w, k) => hit.has(k) ? `<span class="goodtxt">${esc(w)}</span>` : `<b class="lowtxt"><u>${esc(w)}</u></b>`).join(" ")}</div><div class="muted">${ok}/${n} từ đúng. Từ gạch chân là chỗ bạn nghe sót hoặc viết sai.</div>`;
          want.forEach((w, k) => { if (!hit.has(k)) wrongs.push(w); });
        } else {
          $$(".din", pane).forEach((inp) => { const g = m.gaps.find((z) => z.i === +inp.dataset.i); n++;
            const v = inp.value.trim(); if (reveal) inp.value = g.core;
            if (!reveal && dsame(v, g.core)) { ok++; inp.classList.add("ok"); }
            else { inp.classList.add("bad"); wrongs.push(g.core);
              const near = v && lev(dnorm(v), dnorm(g.core)) <= (g.core.length >= 6 ? 2 : 1);
              inp.insertAdjacentHTML("afterend", ` <span class="lowtxt small">→ <b>${esc(g.core)}</b>${near ? " (gần đúng, sai chính tả)" : ""}</span>`); }
            inp.disabled = true; });
          $(".dfb", pane).innerHTML = `<div class="muted" style="margin-top:8px">Câu đầy đủ: ${esc(it.text)}</div>`;
        }
        right += ok; total += n; $(".dscore", pane).textContent = "Đúng " + right + "/" + total + " từ";
        S.dictMiss = S.dictMiss || {}; S.dictMiss[it.id] = { ok: ok === n, t: Date.now(), w: wrongs.slice(0, 6) };
        if (wrongs.length) logErr({ cat: "dict", src: "Nghe & điền từ", q: it.text, a: wrongs.slice(0, 6).join(", ") });
        writeLocal();
        $("#dcheck").textContent = i + 1 < items.length ? "Câu tiếp →" : "Xem kết quả"; $("#dshow").disabled = true; $("#dcheck").focus();
      };
      $("#dcheck").onclick = () => check(false); $("#dshow").onclick = () => check(true);
      pane.onkeydown = (e) => {
        if (e.key === " " && e.ctrlKey) { e.preventDefault(); play(false); }
        else if (e.key === "Enter" && !(e.target.classList.contains("dfull") && e.shiftKey)) { e.preventDefault(); check(false); }
      };
    };
    const finish = () => {
      stopAudio();
      const pct = total ? setScore("dict-" + level, right, total) : 0;
      const words = Object.values(S.dictMiss || {}).filter((x) => !x.ok && x.t > Date.now() - 3600e3).flatMap((x) => x.w || []);
      pane.innerHTML = `<div class="result"><h2>${right}/${total} từ đúng · ${pct}%</h2>
        <p>${pct >= 85 ? "Rất tốt! Thử mức khó hơn nhé." : pct >= 60 ? "Khá ổn. Nghe lại câu sai ở mục <b>Ôn câu sai</b>." : "Cố lên! Hãy dùng nút 🐢 nghe chậm và chọn mức Dễ trước."}</p>
        ${words.length ? `<p class="small">Từ hay nghe sót: ${[...new Set(words)].slice(0, 20).map((w) => `<span class="tag">${esc(w)}</span>`).join(" ")}</p>` : ""}
        <div class="row"><button class="btn" id="dagain">Làm lượt mới</button><a class="btn ghost" href="#/tests">Về Tests</a></div></div>`;
      $("#dagain").onclick = () => dictPage();
    };
    draw();
  }
  function labelFor(k) {
    let m;
    if ((m = k.match(/^(t\d)-(reading|listening)$/))) return `${(testById(m[1]) || {}).title || m[1]}: ${SKILLS[m[2]]}`;
    if ((m = k.match(/^(t\d)-([rl])(\d)$/))) return `${(testById(m[1]) || {}).title || m[1]}: ${m[2] === "r" ? "Reading" : "Listening"} Part ${m[3]}`;
    if ((m = k.match(/^gram-(.+)$/))) { const g = G.find((x) => x.id === m[1]); return g ? "Grammar: " + g.title : k; }
    if ((m = k.match(/^vocab-(.+)$/))) { const v = V.find((x) => x.id === m[1]); return v ? "Vocab: " + v.title : k; }
    if (k === "quick") return "Quick grammar test";
    if ((m = k.match(/^dict-(.+)$/))) return "Nghe & điền từ (" + ({ easy: "dễ", mid: "vừa", hard: "khó", full: "chép cả câu" }[m[1]] || m[1]) + ")";
    if (k === "quick-adv") return "Quick test ngữ pháp (ứng dụng)";
    if (k === "quick-mix") return "Quick test ngữ pháp (trộn)";
    if ((m = k.match(/^gramadv-(.+)$/))) { const g = G.find((x) => x.id === m[1]); return g ? "Ngữ pháp ứng dụng: " + g.title : k; }
    if ((m = k.match(/^v(ctx|type)-(.+)$/))) { const v = V.find((x) => x.id === m[2]); return (m[1] === "ctx" ? "Điền từ: " : "Gõ từ: ") + (v ? v.title : m[2]); }
    if ((m = k.match(/^vchal-(.+)$/))) return "Thử thách từ vựng (" + (m[1] === "type" ? "gõ từ" : "điền từ") + ")";
    return k;
  }

  /* ---------- account & admin ---------- */
  const cloudOn = () => !!(window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.apiKey);
  const admins = () => (window.ADMIN_EMAILS || []).map((e) => e.toLowerCase());
  const isAdmin = () => !!(window.Cloud && window.Cloud.user && admins().includes((window.Cloud.user.email || "").toLowerCase()));
  function updateAccountNav() {
    const a = $("#acctLink"), ad = $("#adminLink"); if (!a) return;
    a.style.display = cloudOn() ? "" : "none";
    a.textContent = window.Cloud && window.Cloud.user ? "Account" : "Log in";
    if (ad) ad.style.display = isAdmin() ? "" : "none";
    updateBell();
  }
  function accountPage() {
    if (!cloudOn()) { app.innerHTML = `<div class="kicker">Account</div><h1>Log in</h1><div class="notice">Login is not set up yet. Progress is saved on this device only.</div>`; return; }
    if (!window.Cloud) { app.innerHTML = `<div class="kicker">Account</div><h1>Loading…</h1>`; return; }
    const u = window.Cloud.user;
    if (!u) {
      app.innerHTML = `<div class="kicker">Account</div><div class="page-head"><h1>Log in</h1><span class="en">đăng nhập</span></div>
        <p class="muted">Đăng nhập để lưu tiến độ, bài viết và dùng trên mọi thiết bị. Tài khoản do giáo viên cấp.</p>
        <form id="lf" class="login" autocomplete="on">
          <label class="field">Email<input type="email" id="em" required autocomplete="username" class="fill"></label>
          <label class="field">Password<input type="password" id="pw" required autocomplete="current-password" class="fill"></label>
          <div id="lerr" class="feedback bad" style="display:none"></div>
          <div class="row" style="margin-top:18px"><button class="btn" id="lbtn">Log in</button></div>
        </form>`;
      $("#lf").onsubmit = async (e) => {
        e.preventDefault(); const btn = $("#lbtn"); btn.disabled = true; btn.textContent = "Logging in…";
        try { await window.Cloud.signIn($("#em").value.trim(), $("#pw").value); location.hash = "#/"; }
        catch (err) {
          const m = String(err && err.code || err);
          $("#lerr").style.display = ""; $("#lerr").textContent = /invalid|wrong|not-found|credential/.test(m) ? "Sai email hoặc mật khẩu." : /too-many/.test(m) ? "Thử quá nhiều lần. Đợi 1 phút rồi thử lại." : /network/.test(m) ? "Không có kết nối mạng." : "Could not log in (" + m + ").";
          btn.disabled = false; btn.textContent = "Log in";
        }
      };
      return;
    }
    app.innerHTML = `<div class="kicker">Account</div><div class="page-head"><h1>Account</h1><span class="en">tài khoản</span></div>
      <div class="out-card"><p style="margin:0 0 6px">Logged in as <b>${esc(u.email)}</b></p><p class="muted small" style="margin:0">${esc(window.Cloud.status || "Progress syncs automatically across your devices.")}</p></div>
      <div class="row" style="margin-top:18px">${isAdmin() ? '<a class="btn" href="#/admin">Open dashboard</a>' : ""}<button class="btn ghost" id="lo">Log out</button></div>`;
    $("#lo").onclick = async () => { await window.Cloud.signOut(); location.hash = "#/"; };
  }
  function writingTitle(k) {
    const [tid, w] = k.split("-"); const t = testById(tid); if (!t) return k;
    return `${t.title}: ${w === "w1" ? "Email" : t.writing.p2[+w.slice(1) - 2].type}`;
  }
  function writingPrompt(k) {
    const [tid, w] = k.split("-"); const t = testById(tid); if (!t) return "";
    return w === "w1" ? t.writing.p1.email + "\n\nNotes: " + t.writing.p1.notes.join(" / ") : t.writing.p2[+w.slice(1) - 2].prompt;
  }
  async function adminPage() {
    if (!isAdmin()) { app.innerHTML = `<div class="kicker">Dashboard</div><h1>Teachers only</h1><p class="muted">Please log in with the teacher account.</p><a class="btn" href="#/account">Log in</a>`; return; }
    app.innerHTML = `<div class="kicker">Dashboard</div><div class="page-head"><h1>Students</h1><span class="en">học viên</span></div><p class="muted">Loading…</p>`;
    let users;
    try { users = await window.Cloud.listUsers(); adminCache = users; pendingReviews = users.filter((x) => !admins().includes((x.email || "").toLowerCase())).reduce((n, x) => n + needsReview(x.state.writing, x.feedback).length, 0); updateBell(); } catch (e) { app.innerHTML += `<div class="notice">Could not load students: ${esc(e.code || e.message || e)}. Check firestore.rules.</div>`; return; }
    const rows = users.filter((x) => !admins().includes((x.email || "").toLowerCase()));
    const totalDays = allPlanDays().length, totalW = V.reduce((n, v) => n + v.words.length, 0);
    app.innerHTML = `<div class="kicker">Dashboard</div><div class="page-head"><h1>Students</h1><span class="en">học viên</span></div>
      <p class="muted">${rows.length} student${rows.length === 1 ? "" : "s"}. Data updates when a student uses the site while logged in.</p>
      ${rows.length ? "" : '<div class="notice">No student data yet. Ask your student to log in once.</div>'}
      ${rows.map((x) => {
        const st = x.state || {}, best = st.best || {}, raw = st.raw || {}, wr = st.writing || {};
        const last = x.updatedAt ? new Date(x.updatedAt) : null; const planDone = Object.values(st.plan || {}).filter(Boolean).length;
        const dl = st.examDate ? Math.ceil((new Date(st.examDate) - new Date(today())) / 864e5) : null;
        const att = st.attempts || {}, dr = st.drafts || {};
        const cell = (k) => { const a = att[k]; const inner = best[k] != null ? `<b class="${best[k] >= 70 ? "good" : best[k] < 50 ? "low" : ""}">${esc(raw[k] || best[k] + "%")}</b>` : '<span class="muted">-</span>';
          return (a && !k.startsWith("gram") ? `<a href="${examHref(k, true)}/${esc(x.uid)}" title="Xem bài làm gần nhất: ${a.got}/${a.total}">${inner} 👀</a>` : inner) + (dr[k] ? ' <span title="đang làm dở">⏳</span>' : ""); };
        const wrongs = Object.entries(att).sort((a, b) => b[1].t - a[1].t).slice(0, 12);
        const drafts = Object.entries(dr).filter(([, d]) => d.ans && Object.keys(d.ans).length);
        return `<section class="student" data-uid="${esc(x.uid)}">
          <div class="student-head"><h2 style="margin:0">${esc(x.email || x.uid)}</h2><span class="muted small">Last active: ${last ? last.toLocaleString() : "never"}</span></div>
          <div class="stats">
            <div class="stat"><b>${planDone}/${totalDays}</b><span>plan days done</span></div>
            <div class="stat"><b>${streak(st.days || [])}</b><span>day streak</span></div>
            <div class="stat"><b>${Object.keys(st.known || {}).length}/${totalW}</b><span>words known</span></div>
            <div class="stat"><b>${dl == null ? "?" : dl}</b><span>days to exam</span></div>
          </div>
          <h3>Mock tests</h3>
          <table class="ptable"><thead><tr><th></th>${T.map((t) => `<th>${esc(t.title.replace("Practice ", ""))}</th>`).join("")}</tr></thead><tbody>
            <tr><td>Reading /32</td>${T.map((t) => `<td>${cell(t.id + "-reading")}</td>`).join("")}</tr>
            <tr><td>Listening /25</td>${T.map((t) => `<td>${cell(t.id + "-listening")}</td>`).join("")}</tr>
            ${[1, 2, 3, 4, 5, 6].map((p) => `<tr class="muted small"><td>Reading P${p}</td>${T.map((t) => `<td>${cell(t.id + "-r" + p)}</td>`).join("")}</tr>`).join("")}
            ${[1, 2, 3, 4].map((p) => `<tr class="muted small"><td>Listening P${p}</td>${T.map((t) => `<td>${cell(t.id + "-l" + p)}</td>`).join("")}</tr>`).join("")}
            <tr><td>Speaking</td>${T.map((t) => `<td>${(st.speak || {})[t.id] ? "✓" : "-"}</td>`).join("")}</tr>
          </tbody></table>
          <p class="muted small">👀 = bấm để xem bài làm gần nhất (câu sai, đáp án học sinh chọn, giải thích) · ⏳ = đang làm dở</p>
          <h3>Câu sai gần đây</h3>
          ${wrongs.length ? wrongs.map(([k, a]) => `<div class="arow small"><span><a href="${examHref(k, true)}/${esc(x.uid)}">${esc(examLabel(k))}</a> · ${a.got}/${a.total} · ${new Date(a.t).toLocaleDateString()}</span><span>${(a.wrong || []).length ? "Sai câu " + (a.wrong || []).map(qNum).join(", ") : "Không sai câu nào 🎉"}</span></div>`).join("") : '<p class="muted small">Chưa nộp bài Reading/Listening nào.</p>'}
          ${drafts.length ? `<h3>Đang làm dở</h3>${drafts.map(([k, d]) => `<div class="arow small"><span>${esc(examLabel(k))}</span><span class="muted">${Object.keys(d.ans).length} câu · ${new Date(d.t).toLocaleString()}</span></div>`).join("")}` : ""}
          <div class="admin-grid">
            <div><h3>Grammar</h3>${G.map((g) => `<div class="arow small"><span>${esc(g.title)}</span>${cell("gram-" + g.id)}</div>`).join("")}</div>
            <div><h3>🎯 Lỗi hay mắc</h3>${weakSpots(st, 5).map((w) => `<div class="arow small"><span>${esc(w.title)}</span><span class="muted">${w.count ? w.count + " lỗi" : "quiz " + w.low + "%"}${w.fixed ? " · đã ôn" : ""}</span></div>`).join("") || '<p class="muted small">Chưa có dữ liệu.</p>'}</div>
            <div><h3>Ghi chú của học sinh</h3>${(st.notes || {})._general && st.notes._general.text ? `<div class="note-item"><b>Ghi chú chung</b><div>${br(st.notes._general.text)}</div></div>` : ""}${notesList(st.notes, false)}</div>
            <div><h3>Recent activity</h3>${(st.log || []).slice(-14).reverse().map((r) => `<div class="arow small"><span>${esc(labelFor(r.k))}</span><span class="muted">${r.pct}% · ${new Date(r.t).toLocaleDateString()}</span></div>`).join("") || '<p class="muted small">No activity yet.</p>'}</div>
          </div>
          ${(() => { const wd = Object.entries(st.wdraft || {}).filter(([k, d]) => d.text && wc(d.text) >= 5 && (!wr[k] || d.t > wr[k].t));
            const bk = Object.entries(st.wbak || {}).map(([k, l]) => [k, (l || []).slice().sort((a, b) => wc(b.text) - wc(a.text))[0]]).filter(([k, b]) => b && (!wr[k] || b.t > wr[k].t) && !wd.some(([k2, d]) => k2 === k && d.text === b.text) && (!(st.wdraft || {})[k] || wc(b.text) > wc(st.wdraft[k].text) + 8));
            return wd.length || bk.length ? `<h3>✍️ Writing đang viết (chưa nộp)</h3>${wd.map(([k, d]) => `<details class="wsub"><summary><b>${esc(writingTitle(k))}</b> · nháp ${wc(d.text)} từ · ${new Date(d.t).toLocaleString()}</summary><div class="student-text">${br(d.text)}</div></details>`).join("")}${bk.map(([k, b]) => `<details class="wsub"><summary><b>${esc(writingTitle(k))}</b> · bản lưu dự phòng ${wc(b.text)} từ · ${new Date(b.t).toLocaleString()}</summary><div class="student-text">${br(b.text)}</div></details>`).join("")}` : ""; })()}
          <h3>Writing submissions (${Object.keys(wr).length})${needsReview(wr, x.feedback).length ? ` · <span class="newtag">${needsReview(wr, x.feedback).length} chưa nhận xét</span>` : ""}</h3>
          ${Object.entries(wr).sort((a, b) => b[1].t - a[1].t).map(([k, w]) => `<details class="wsub"><summary><b>${esc(writingTitle(k))}</b> · ${w.words} words · ${new Date(w.t).toLocaleString()} ${needsReview({ [k]: w }, x.feedback).length ? '· <span class="newtag">CHƯA NHẬN XÉT</span>' : "· 💬 feedback sent"}</summary>
            <details class="muted small"><summary>Task</summary><p>${br(writingPrompt(k))}</p></details>
            <div class="student-text">${br(w.text)}</div>
            ${(st.autoFb || {})[k] && window.WritingFeedback ? `<details class="small"><summary>🤖 Xem nhận xét tự động học sinh đã nhận</summary>${window.WritingFeedback.render(st.autoFb[k])}</details>` : ""}
            <label class="field">Feedback for the student<textarea class="wtext fbtext" data-k="${esc(k)}" placeholder="Content / Communicative achievement / Organisation / Language. Mistakes to fix...">${esc((x.feedback[k] || {}).text || "")}</textarea></label>
            <div class="row"><button class="btn small" data-fb="${esc(k)}">Send feedback</button><span class="muted small fbst"></span></div></details>`).join("") || '<p class="muted small">No writing yet.</p>'}
          </section>`;
      }).join("")}`;
    $$("[data-fb]").forEach((b) => b.onclick = async () => {
      const sec = b.closest(".student"), k = b.dataset.fb, ta = sec.querySelector(`textarea[data-k="${k}"]`), st = b.parentElement.querySelector(".fbst");
      b.disabled = true; st.textContent = "Saving…";
      try { await window.Cloud.saveFeedback(sec.dataset.uid, k, ta.value); st.textContent = "Sent ✓"; const u = users.find((y) => y.uid === sec.dataset.uid); if (u) { u.feedback[k] = { text: ta.value, t: Date.now() }; pendingReviews = rows.reduce((n, y) => n + needsReview(y.state.writing, y.feedback).length, 0); updateBell(); const tag = b.closest("details").querySelector("summary .newtag"); if (tag) tag.outerHTML = "💬 feedback sent"; } }
      catch (e) { st.textContent = "Chưa gửi được (" + (e.code || e.message) + "). Cần cập nhật Firestore Rules theo file firestore.rules (xem README)."; }
      b.disabled = false;
    });
  }

  window.App = {
    onFeedback: () => { updateBell(); const r = location.hash.replace(/^#\/?/, "").split("/")[0]; if (!r || r === "inbox") router(); },
    onLogin: () => { if (isAdmin()) refreshPending(); },
    getState: () => S,
    applyRemote: (remote) => { merge(remote); writeLocal(); },
    // Before each cloud save: keep newer work saved from other devices.
    mergeCloud: (remote) => { mergeTimed(remote); for (const [k, v] of Object.entries((remote || {}).best || {})) if (v > (S.best[k] || 0)) { S.best[k] = v; if (remote.raw && remote.raw[k]) S.raw[k] = remote.raw[k]; } writeLocal(); syncBoxes(); },
    owner: () => S.owner || "",
    setOwner: (uid) => { S.owner = uid; writeLocal(); },
    // Another account logs in on this device: keep the old data aside, start clean for the new account.
    switchAccount: (uid) => {
      try { localStorage.setItem(KEY + "-backup-" + (S.owner || "guest"), JSON.stringify(S)); } catch (e) { /* ignore */ }
      S = fresh(); S.owner = uid; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ }
    },
    onSync: () => { $$(".syncstate").forEach(paintSync); },
    rerender: () => { updateAccountNav(); const ae = document.activeElement; if (ae && ae.closest && ae.closest(".wbox")) { syncBoxes(); return; } const r = location.hash.replace(/^#\/?/, "").split("/")[0]; if (["account", "admin", "", "test", "skills", "writing"].includes(r)) router(); },
  };
  updateAccountNav();

  /* ---------- settings ---------- */
  const dlg = $("#settings");
  function openSettings() { loadVoices(); $("#rateRange").value = S.rate; $("#rateVal").textContent = S.rate; $("#examDate").value = S.examDate || ""; if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", ""); }
  $("#settingsBtn").onclick = openSettings;
  $("#examDate").onchange = (e) => { S.examDate = e.target.value; save(); };
  dlg.addEventListener("close", () => { const r = location.hash.replace(/^#\/?/, ""); if (!r) home(); });
  $("#voiceSel").onchange = (e) => { S.voice = e.target.value; save(); };
  $("#rateRange").oninput = (e) => { S.rate = +e.target.value; $("#rateVal").textContent = S.rate; save(); };
  $("#testVoice").onclick = () => say("Good morning. You will hear a woman talking about a summer art camp.");
  $("#resetBtn").onclick = () => {
    if (confirm("Xoá toàn bộ tiến độ trên máy này? (Nếu đang đăng nhập, dữ liệu trên tài khoản vẫn còn và sẽ tự tải lại.)")) { const keep = { examDate: S.examDate, voice: S.voice, rate: S.rate, owner: S.owner }; S = Object.assign(fresh(), keep); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } save(); dlg.close && dlg.close(); router(); }
  };

  save();
  router();
})();
