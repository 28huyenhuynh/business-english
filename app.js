(function () {
  "use strict";
  const D = window.DATA;
  const $ = (s, el = document) => el.querySelector(s);
  const app = $("#app");

  /* ---------- storage (safe) ---------- */
  const KEY = "br-practice-v1";
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  let S = Object.assign({ known: {}, best: {}, days: [], log: [], voice: "", rate: 0.9 }, load());
  if (!Array.isArray(S.log)) S.log = [];
  if (!Array.isArray(S.att)) S.att = [];
  if (!S.cur || typeof S.cur !== "object") S.cur = {};
  if (!Array.isArray(S.notes)) S.notes = [];
  if (!S.watched || typeof S.watched !== "object") S.watched = {};
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ }
    if (window.Cloud && window.Cloud.user) window.Cloud.queueSave(S);
  }
  function logResult(k, pct) { S.log.push({ k, pct, t: Date.now() }); S.log = S.log.slice(-300); }
  /* merge progress from another device: keep the best of both */
  function merge(remote) {
    if (!remote || typeof remote !== "object") return;
    Object.assign(S.known, remote.known || {});
    for (const [k, v] of Object.entries(remote.best || {})) S.best[k] = Math.max(S.best[k] || 0, v);
    S.days = [...new Set([...(S.days || []), ...(remote.days || [])])].sort().slice(-400);
    const seen = new Set(S.log.map((x) => x.k + x.t));
    (remote.log || []).forEach((x) => { if (!seen.has(x.k + x.t)) S.log.push(x); });
    S.log.sort((a, b) => a.t - b.t); S.log = S.log.slice(-300);
    const ids = new Set(S.att.map((x) => x.id));
    (remote.att || []).forEach((x) => { if (!ids.has(x.id)) { S.att.push(x); ids.add(x.id); } });
    S.att.sort((a, b) => a.t - b.t); S.att = S.att.slice(-80);
    for (const [k, c] of Object.entries(remote.cur || {})) {
      if (!S.cur[k] || (c.upd || 0) > (S.cur[k].upd || 0)) S.cur[k] = c;
    }
    for (const k of Object.keys(S.cur)) if (ids.has(S.cur[k].id)) delete S.cur[k];
    const byId = new Map(S.notes.map((x) => [x.id, x]));
    (remote.notes || []).forEach((x) => { const l = byId.get(x.id); if (!l || (x.upd || 0) > (l.upd || 0)) byId.set(x.id, x); });
    S.notes = [...byId.values()].sort((a, b) => a.t - b.t);
    Object.assign(S.watched, remote.watched || {});
  }
  function markToday() {
    const d = new Date().toISOString().slice(0, 10);
    if (!S.days.includes(d)) { S.days.push(d); S.days = S.days.slice(-400); save(); }
  }
  function streak() {
    const set = new Set(S.days); let n = 0; const d = new Date();
    if (!set.has(d.toISOString().slice(0, 10))) d.setDate(d.getDate() - 1);
    while (set.has(d.toISOString().slice(0, 10))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  /* ---------- helpers ---------- */
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const norm = (s) => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' -]/g, " ").replace(/\s+/g, " ").trim();
  const SPK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>';
  const speakBtn = (text) => `<button class="speak" data-say="${esc(text)}" aria-label="Nghe" title="Nghe">${SPK}</button>`;
  const unitById = (id) => D.units.find((u) => u.id === id);
  const knownCount = (u) => u.vocab.filter((v) => S.known[u.id + "|" + v.w]).length;

  /* ---------- text to speech ---------- */
  let voices = [];
  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    voices = speechSynthesis.getVoices().filter((v) => /^en(-|_|$)/i.test(v.lang));
    const sel = $("#voiceSel");
    if (sel) {
      sel.innerHTML = voices.length
        ? voices.map((v) => `<option value="${esc(v.name)}" ${v.name === S.voice ? "selected" : ""}>${esc(v.name)} (${esc(v.lang)})</option>`).join("")
        : '<option value="">Default voice</option>';
    }
  }
  function pickVoice() {
    if (S.voice) { const v = voices.find((x) => x.name === S.voice); if (v) return v; }
    return voices.find((v) => /en-US/i.test(v.lang) && /Google|Samantha|Natural/i.test(v.name)) ||
      voices.find((v) => /en-US/i.test(v.lang)) || voices.find((v) => /en-GB/i.test(v.lang)) || voices[0] || null;
  }
  function say(text, rate) {
    if (!("speechSynthesis" in window)) { alertBox("This browser cannot read text aloud. Please use Chrome or Safari."); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const v = pickVoice(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-US";
    u.rate = rate || S.rate || 0.9;
    speechSynthesis.speak(u);
  }
  if ("speechSynthesis" in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-say]");
    if (b) { e.preventDefault(); e.stopPropagation(); say(b.getAttribute("data-say")); }
  });
  function alertBox(msg) { const n = document.createElement("div"); n.className = "notice"; n.textContent = msg; app.prepend(n); setTimeout(() => n.remove(), 5000); }

  /* ---------- speech recognition ---------- */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  /* One recording session: records audio (MediaRecorder) and transcribes (SpeechRecognition) at the same time.
     Recognition restarts after each pause, so long answers are not cut off. */
  const MAX_SECS = 120;
  function startSession(onText, onDone) {
    let stopped = false, finalText = "", interim = "", r = null, mr = null, stream = null, chunks = [], srErr = "", t0 = Date.now(), timer = null, finished = false;
    const pending = { mr: false, sr: false };
    function finish() {
      if (finished || pending.mr || pending.sr) return;
      finished = true; clearTimeout(timer);
      if (stream) stream.getTracks().forEach((t) => t.stop());
      const secs = Math.round((Date.now() - t0) / 1000);
      const blob = chunks.length ? new Blob(chunks, { type: (mr && mr.mimeType) || chunks[0].type || "audio/webm" }) : null;
      onDone((finalText + " " + interim).trim(), blob, secs, srErr);
    }
    function startSR() {
      if (!SR || stopped) return;
      r = new SR(); r.lang = "en-US"; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
      r.onresult = (ev) => {
        interim = "";
        for (let i = ev.resultIndex; i < ev.results.length; i++) {
          if (ev.results[i].isFinal) finalText += ev.results[i][0].transcript.trim() + " ";
          else interim += ev.results[i][0].transcript;
        }
        onText((finalText + interim).trim());
      };
      r.onerror = (ev) => {
        if (ev.error === "no-speech" || ev.error === "aborted") return;
        srErr = ev.error === "not-allowed" || ev.error === "service-not-allowed" ? "not-allowed" : ev.error;
        if (srErr === "not-allowed" && !mr) stopped = true;
      };
      r.onend = () => {
        if (interim) { finalText += interim + " "; interim = ""; }
        if (!stopped && (!srErr || srErr === "no-speech")) { try { r.start(); return; } catch (e) { /* fall through */ } }
        pending.sr = false; if (stopped) finish();
      };
      try { r.start(); pending.sr = true; } catch (e) { srErr = "start"; }
    }
    const api = {
      stop() {
        if (stopped) return; stopped = true;
        if (r && pending.sr) { try { r.stop(); } catch (e) { pending.sr = false; } }
        if (mr && mr.state !== "inactive") mr.stop(); else pending.mr = false;
        finish();
      },
    };
    (async () => {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder) {
        try {
          stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
          const types = ["audio/webm;codecs=opus", "audio/mp4", "audio/webm", "audio/ogg;codecs=opus"];
          const mimeType = types.find((t) => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t));
          mr = new MediaRecorder(stream, Object.assign({ audioBitsPerSecond: 32000 }, mimeType ? { mimeType } : {}));
          mr.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
          mr.onstop = () => { pending.mr = false; finish(); };
          mr.start(1000); pending.mr = true;
        } catch (e) {
          if (e && (e.name === "NotAllowedError" || e.name === "SecurityError")) { srErr = "not-allowed"; stopped = true; finish(); return; }
        }
      }
      if (stopped) { finish(); return; }
      startSR();
      if (!pending.mr && !pending.sr) { srErr = srErr || "unsupported"; stopped = true; finish(); return; }
      t0 = Date.now();
      timer = setTimeout(() => api.stop(), MAX_SECS * 1000);
    })();
    return api;
  }
  const micError = (err) => ({
    "not-allowed": "The microphone is blocked. Tap the lock icon next to the web address, allow Microphone, then reload the page.",
    "unsupported": "This browser cannot use the microphone. Please open the site in Google Chrome or Safari.",
  }[err] || "");
  const srWarn = (err, hasAudio) => !err || err === "not-allowed" || err === "unsupported" ? "" :
    `<p class="small muted">${hasAudio ? "Your recording is fine, but " : ""}${err === "network" ? "speech-to-text needs a good internet connection and works in Chrome, Edge or Safari (not Brave or Firefox)." : err === "audio-capture" ? "speech-to-text could not use the microphone on this device." : "speech-to-text had a problem (" + esc(err) + ")."}</p>`;
  function blobToB64(blob) { return new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(String(fr.result).split(",")[1]); fr.onerror = rej; fr.readAsDataURL(blob); }); }
  /* Save a recording to the account (if logged in) and show the status in el */
  async function keepRecording(el, blob, meta) {
    if (!blob) return;
    if (!(window.Cloud && window.Cloud.user)) { el.innerHTML = '<span class="muted small">Log in to save your recordings and let your teacher listen.</span>'; return; }
    el.innerHTML = '<span class="muted small">Saving recording…</span>';
    try {
      const b64 = await blobToB64(blob);
      if (b64.length > 950000) { el.innerHTML = '<span class="muted small">This recording is too long to save (max about 2 minutes).</span>'; return; }
      await window.Cloud.saveRecording(meta, b64, blob.type);
      el.innerHTML = '<span class="small good">✓ Saved. Your teacher can listen to it.</span>';
      if (meta.onSaved) meta.onSaved();
    } catch (e) { el.innerHTML = `<span class="small low">Could not save the recording (${esc(e.code || e.message || e)}).</span>`; }
  }
  async function playCloud(btn, uid, id) {
    if (btn._audio) { btn._audio.paused ? btn._audio.play() : btn._audio.pause(); return; }
    btn.disabled = true; const label = btn.textContent; btn.textContent = "Loading…";
    try {
      const a = await window.Cloud.getAudio(uid, id);
      const audio = new Audio(`data:${a.mime};base64,${a.data}`); btn._audio = audio;
      audio.onplay = () => { btn.textContent = "⏸ Pause"; }; audio.onpause = audio.onended = () => { btn.textContent = "▶ Play"; };
      btn.disabled = false; audio.play();
    } catch (e) { btn.disabled = false; btn.textContent = label; alertBox("Could not load the recording."); }
  }
  /* list of the student's own saved recordings, filtered */
  async function myRecordings(el, filterFn) {
    if (!(window.Cloud && window.Cloud.user)) { el.innerHTML = ""; return; }
    let list;
    try { list = (await window.Cloud.listRecordings()).filter(filterFn).slice(0, 8); } catch (e) { el.innerHTML = ""; return; }
    if (!list.length) { el.innerHTML = ""; return; }
    const uid = window.Cloud.user.uid;
    el.innerHTML = `<h3 style="margin:26px 0 8px">My saved recordings</h3>${list.map((x) => `<div class="rec-row" data-id="${x.id}"><button class="btn ghost small" data-play>▶ Play</button>
      <div class="rec-info"><div class="small">${esc(x.prompt || "")}</div><div class="muted small">${new Date(x.t).toLocaleString([], { dateStyle: "short", timeStyle: "short" })} · ${x.secs || 0}s${x.score != null ? " · " + x.score + "%" : ""}</div></div>
      <button class="linkbtn" data-del>Delete</button></div>`).join("")}`;
    el.querySelectorAll(".rec-row").forEach((row) => {
      row.querySelector("[data-play]").onclick = (e) => playCloud(e.currentTarget, uid, row.dataset.id);
      const del = row.querySelector("[data-del]");
      del.onclick = async () => {
        if (!del.dataset.sure) { del.dataset.sure = 1; del.textContent = "Tap again to delete"; del.classList.add("danger"); return; }
        try { await window.Cloud.deleteRecording(row.dataset.id); row.remove(); } catch (e) { alertBox("Could not delete the recording."); }
      };
    });
  }
  const srNotice = SR ? "" : '<div class="notice">Speech-to-text works best in <b>Google Chrome</b> (computer or Android) or Safari on iPhone. In this browser you can still record and listen to yourself.</div>';

  /* ---------- router ---------- */
  function setActive(route) {
    document.querySelectorAll("#nav a").forEach((a) => a.classList.toggle("active", a.dataset.route === route));
  }
  function router() {
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    const h = location.hash.replace(/^#\/?/, "").split("/");
    const [r, a, b] = h;
    window.scrollTo(0, 0);
    if (!r) { setActive("home"); return home(); }
    if (r === "units" && !a) { setActive("units"); return unitsPage(); }
    if (r === "unit" && unitById(a)) { setActive("units"); return unitPage(unitById(a), b || "vocab"); }
    if (r === "grammar") { setActive("grammar"); return grammarPage(a || "notes"); }
    if (r === "pron") { setActive("pron"); return pronPage(a || "pairs"); }
    if (r === "test") { setActive("test"); return testPage(); }
    if (r === "videos") { setActive("units"); return videosPage(); }
    if (r === "notes") { setActive("notes"); return notesPage(a || "all"); }
    if (r === "account") { setActive("account"); return accountPage(); }
    if (r === "admin") { setActive("admin"); return adminPage(); }
    location.hash = "#/";
  }
  window.addEventListener("hashchange", router);

  /* ---------- pages ---------- */
  function home() {
    const totalW = D.units.reduce((n, u) => n + u.vocab.length, 0);
    const knownW = D.units.reduce((n, u) => n + knownCount(u), 0);
    const tests = Object.keys(S.best).length;
    const su = suggestUnit();
    app.innerHTML = `
      <section class="hero">
        <div>
          <div class="kicker">Business Result · Pre-intermediate</div>
          <h1>Business<br>English<span>.</span></h1>
          <p>15 minutes a day: review vocabulary, practise pronunciation and take quick tests on the lessons from class.</p>
          <a class="btn" href="#/unit/${esc(su.id)}/flash">Start today's practice →</a>
        </div>
        <div class="hero-side">
          <div class="hero-years">UNIT 01 / 0${D.units.length}</div>
          <div class="stats" style="border:0;margin:0">
            <div class="stat"><b>${knownW}</b><span>/ ${totalW} words learned</span></div>
            <div class="stat"><b>${streak()}</b><span>day streak</span></div>
            <div class="stat"><b>${tests}</b><span>tests taken</span></div>
          </div>
        </div>
      </section>
      ${cloudOn() && window.Cloud && !window.Cloud.user ? '<div class="notice" style="margin-top:22px"><b>Log in</b> to save your progress and use it on any device. <a href="#/account">Log in →</a></div>' : ""}
      <h2>Daily practice <small>15 minutes</small></h2>
      <div class="grid steps">
        <a class="card" href="#/unit/${esc(su.id)}/flash"><span class="num">01</span><h3>Flashcards</h3><span class="sub">5 minutes</span><div class="muted small">Flip the cards, listen, and mark the words you know.</div></a>
        <a class="card" href="#/pron/read"><span class="num">02</span><h3>Read aloud</h3><span class="sub">5 minutes</span><div class="muted small">Listen to the model, read it back, and get each word checked.</div></a>
        <a class="card" href="#/test"><span class="num">03</span><h3>Quick test</h3><span class="sub">5 minutes</span><div class="muted small">10 mixed questions from all lessons.</div></a>
      </div>
      <h2>Contents <small>all units</small></h2>
      ${unitCards()}`;
  }
  function suggestUnit() {
    return D.units.find((u) => knownCount(u) < u.vocab.length) || D.units[D.units.length - 1];
  }
  function unitCards() {
    return `<div class="grid">${D.units.map((u) => {
      const k = knownCount(u), pct = Math.round((k / u.vocab.length) * 100);
      const best = S.best["quiz-" + u.id];
      return `<a class="card" href="#/unit/${u.id}">
        <span class="num">0${u.num}</span>
        <h3>${esc(u.title)}</h3>
        <span class="sub">${esc(u.vi)}</span>
        <div class="muted small">${esc(u.lessons)}</div>
        <div class="bar"><span style="width:${pct}%"></span></div>
        <div class="muted small" style="margin-top:6px">${k}/${u.vocab.length} words${best != null ? ` · best test ${best}%` : ""}</div>
      </a>`;
    }).join("")}
      <a class="card" href="#/grammar"><span class="num">0${D.units.length + 1}</span><h3>Grammar</h3><span class="sub">${esc(D.grammar.vi)}</span><div class="muted small">${esc(D.grammar.title)}</div></a>
      <a class="card" href="#/pron"><span class="num">0${D.units.length + 2}</span><h3>Pronunciation</h3><span class="sub">phát âm</span><div class="muted small">Minimal pairs, word stress, read aloud</div></a>
      ${D.videos ? `<a class="card" href="#/videos"><span class="num">${String(D.units.length + 3).padStart(2, "0")}</span><h3>Speaking videos</h3><span class="sub">video luyện nói A2 → B1</span><div class="muted small">${Object.keys(S.watched).length} of ${D.videos.steps.reduce((n, s) => n + s.items.length, 0)} done</div></a>` : ""}
    </div>`;
  }
  function unitsPage() {
    app.innerHTML = `<div class="kicker">Contents</div><div class="page-head"><h1>Units</h1><span class="en">choose a unit</span></div><p class="muted">Each unit has vocabulary, grammar and key phrases, a quiz and speaking practice.</p>${unitCards()}`;
  }

  function tabs(base, cur, list) {
    return `<div class="tabs" role="tablist">${list.map(([k, l]) => `<button role="tab" class="${k === cur ? "active" : ""}" onclick="location.hash='${base}/${k}'">${l}</button>`).join("")}</div>`;
  }

  function unitPage(u, tab) {
    markToday();
    const head = `<a class="back-link" href="#/units">← All units</a>
      <div class="kicker" style="margin-top:18px">Unit 0${u.num} · ${esc(u.lessons)}</div>
      <div class="page-head"><h1>${esc(u.title)}</h1><span class="en">${esc(u.vi)}</span></div>
      ${tabs("#/unit/" + u.id, tab, [["vocab", "Vocabulary"], ["flash", "Flashcards"], ["notes", "Grammar & phrases"], ["quiz", "Quiz"], ["speak", "Speaking"], ["mynotes", "My notes"]])}`;
    app.innerHTML = head + '<div id="pane"></div>';
    const pane = $("#pane");
    if (tab === "vocab") vocabList(pane, u);
    else if (tab === "flash") flashcards(pane, u);
    else if (tab === "notes") notes(pane, u.notes);
    else if (tab === "quiz") quiz(pane, u.quiz, "quiz-" + u.id, 12);
    else if (tab === "speak") speaking(pane, u);
    else if (tab === "mynotes") notesView(pane, u.id);
    else vocabList(pane, u);
  }

  function vocabList(pane, u) {
    pane.innerHTML = `<p class="muted small">Tap the speaker to listen. Tap a word to mark it as learned.</p>
      <div class="vlist">${u.vocab.map((v, i) => {
        const k = S.known[u.id + "|" + v.w];
        return `<div class="vitem ${k ? "known" : ""}" data-i="${i}">
          ${speakBtn(v.w + ". " + v.ex)}
          <div style="flex:1;min-width:0;cursor:pointer" data-toggle="${i}">
            <div class="w">${esc(v.w)} <span class="vi">· ${esc(v.vi)}</span></div>
            <div class="ex">${esc(v.ex)}</div>
          </div>
          ${k ? '<span class="tick">✓ Learned</span>' : ""}
        </div>`;
      }).join("")}</div>`;
    pane.querySelectorAll("[data-toggle]").forEach((el) => el.addEventListener("click", () => {
      const v = u.vocab[+el.dataset.toggle], key = u.id + "|" + v.w;
      if (S.known[key]) delete S.known[key]; else S.known[key] = 1;
      save(); vocabList(pane, u);
    }));
  }

  function flashcards(pane, u) {
    let deck = shuffle(u.vocab.filter((v) => !S.known[u.id + "|" + v.w]));
    const onlyNew = deck.length > 0;
    if (!onlyNew) deck = shuffle(u.vocab);
    let i = 0;
    function draw() {
      if (i >= deck.length) {
        pane.innerHTML = `<div class="qcard result"><div class="score">✓</div><h2 style="justify-content:center">Round complete!</h2>
          <p class="muted">${knownCount(u)}/${u.vocab.length} words learned in this unit.</p>
          <div class="row" style="justify-content:center"><button class="btn" id="again">Study again</button><a class="btn ghost" href="#/unit/${u.id}/quiz">Take the quiz</a></div></div>`;
        $("#again").onclick = () => flashcards(pane, u);
        return;
      }
      const v = deck[i];
      pane.innerHTML = `<div class="fc-wrap">
        <div class="progress-line">${onlyNew ? "New words" : "Review all"} · ${i + 1}/${deck.length}</div>
        <div class="flash" id="card"><div class="flash-inner">
          <div class="face"><div class="big">${esc(v.w)}</div><div class="hint">Tap to flip</div></div>
          <div class="face back"><div class="big" style="font-size:24px">${esc(v.vi)}</div><p style="font-style:italic;margin:12px 0 0">${esc(v.ex)}</p><div class="hint">Tap to flip back</div></div>
        </div></div>
        <div class="row" style="justify-content:center">
          ${speakBtn(v.w)}
          <button class="btn ghost" id="no">Not yet</button>
          <button class="btn ok" id="yes">Got it ✓</button>
        </div></div>`;
      const card = $("#card");
      card.onclick = () => { card.classList.toggle("flipped"); if (card.classList.contains("flipped")) say(v.ex); };
      say(v.w);
      $("#yes").onclick = () => { S.known[u.id + "|" + v.w] = 1; save(); i++; draw(); };
      $("#no").onclick = () => { delete S.known[u.id + "|" + v.w]; save(); deck.push(v); i++; if (deck.length > u.vocab.length * 2) deck.length = u.vocab.length * 2; draw(); };
    }
    draw();
  }

  function notes(pane, list) {
    pane.innerHTML = `<p class="muted small">Tap an example in italics to hear it.</p>` +
      list.map((n) => `<div class="note"><h3>${esc(n.h)}</h3><ul>${n.b.map((x) => `<li>${x}</li>`).join("")}</ul></div>`).join("");
    pane.querySelectorAll(".note i").forEach((el) => el.addEventListener("click", () => say(el.textContent.replace(/\(.*?\)/g, ""))));
  }

  /* ---------- quiz engine ---------- */
  function quiz(pane, pool, key, n, resume) {
    const saved = key && S.cur[key];
    if (saved && !resume && saved.i < saved.qs.length) {
      pane.innerHTML = `<div class="quiz"><div class="qcard result">
        <h3 style="margin-top:0">Unfinished quiz</h3>
        <p>You stopped at question ${saved.i + 1}/${saved.qs.length} (${saved.score} correct so far).</p>
        <div class="row" style="justify-content:center"><button class="btn" id="cont">Continue</button><button class="btn ghost" id="fresh">Start over</button></div></div></div>`;
      $("#cont").onclick = () => quiz(pane, pool, key, n, saved);
      $("#fresh").onclick = () => { delete S.cur[key]; save(); quiz(pane, pool, key, n); };
      return;
    }
    const qs = resume ? resume.qs : shuffle(pool).slice(0, Math.min(n || pool.length, pool.length)).map((q) => {
      if (q.t !== "mc") return q;
      const idx = shuffle(q.o.map((_, j) => j));
      return Object.assign({}, q, { o: idx.map((j) => q.o[j]), a: idx.indexOf(q.a) });
    });
    let i = resume ? resume.i : 0, score = resume ? resume.score : 0;
    const answers = resume ? resume.answers.slice() : [];
    const id = resume ? resume.id : Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const start = resume ? resume.start : Date.now();
    const wrong = answers.filter((x) => !x.ok).map((x) => ({ q: x.q, a: x.a, e: x.e }));
    function show() {
      if (i >= qs.length) return finish();
      const q = qs[i];
      const qText = esc(q.q).replace(/_{2,}/g, "<b>______</b>");
      pane.innerHTML = `<div class="quiz"><div class="qcard">
        <div class="qhead"><span>Question ${i + 1}/${qs.length}</span><span>Score: ${score}</span></div>
        <div class="bar" style="margin-bottom:12px"><span style="width:${(i / qs.length) * 100}%"></span></div>
        <div class="qtext">${qText}</div>
        ${q.t === "mc"
          ? `<div class="opts">${q.o.map((o, j) => `<button class="opt" data-j="${j}">${esc(o)}</button>`).join("")}</div>`
          : `<form id="ff" autocomplete="off"><input class="fill" id="fin" placeholder="Type your answer…" autocapitalize="off" spellcheck="false"><div class="row" style="margin-top:10px"><button class="btn">Check</button></div></form>`}
        <div id="fb"></div></div></div>`;
      if (q.t === "mc") {
        pane.querySelectorAll(".opt").forEach((b) => b.onclick = () => {
          const j = +b.dataset.j, ok = j === q.a;
          pane.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.j === q.a) x.classList.add("correct"); });
          if (!ok) b.classList.add("wrong");
          done(ok, q.o[q.a], q.o[j]);
        });
      } else {
        const f = $("#ff"), inp = $("#fin"); inp.focus();
        f.onsubmit = (e) => {
          e.preventDefault(); if (!inp.value.trim()) return;
          const ok = q.a.some((a) => norm(a) === norm(inp.value));
          inp.disabled = true; f.querySelector("button").remove();
          inp.style.borderColor = ok ? "var(--ok)" : "var(--bad)";
          done(ok, q.a[0], inp.value.trim());
        };
      }
      function done(ok, ans, given) {
        if (ok) score++; else wrong.push({ q: q.q, a: ans, e: q.e });
        answers.push({ q: q.q, a: ans, g: given, ok, e: q.e || "" });
        if (key) { S.cur[key] = { id, qs, i: i + 1, score, answers, start, upd: Date.now() }; save(); }
        $("#fb").innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}"><b>${ok ? "Correct!" : "Not quite."}</b> ${ok ? "" : "Answer: <b>" + esc(ans) + "</b>. "}${esc(q.e || "")}</div>
          <div class="row" style="margin-top:12px">${speakBtn(q.q.replace(/_{2,}/g, ans).replace(/\(.*?\)/g, ""))}<span class="spacer"></span><button class="btn" id="next">${i + 1 < qs.length ? "Next →" : "See results"}</button></div>`;
        const nx = $("#next"); nx.focus(); nx.onclick = () => { i++; show(); };
      }
    }
    function finish() {
      const pct = Math.round((score / qs.length) * 100);
      if (key) {
        S.best[key] = Math.max(S.best[key] || 0, pct); logResult(key, pct);
        delete S.cur[key];
        S.att.push({ id, k: key, pct, score, n: qs.length, t: Date.now(), dur: Math.round((Date.now() - start) / 1000),
          wrong: answers.filter((x) => !x.ok).map((x) => ({ q: x.q, g: x.g, a: x.a })) });
        S.att = S.att.slice(-80);
      }
      markToday(); save();
      pane.innerHTML = `<div class="quiz"><div class="qcard result">
        <div class="score">${pct}%</div><p>${score}/${qs.length} correct${key && S.best[key] ? ` · best ${S.best[key]}%` : ""}</p>
        <p class="muted">${pct >= 80 ? "Excellent! 👏" : pct >= 50 ? "Good job. Review the questions you missed." : "Review the vocabulary and try again."}</p>
        <div class="row" style="justify-content:center"><button class="btn" id="redo">New quiz</button></div>
        ${wrong.length ? `<h3 style="margin-top:20px;text-align:left">Review these</h3>${wrong.map((w) => `<div class="review-item">${esc(w.q)}<br><b style="color:var(--ok)">${esc(w.a)}</b> <span class="muted">${esc(w.e || "")}</span></div>`).join("")}` : ""}
      </div></div>`;
      $("#redo").onclick = () => quiz(pane, pool, key, n);
    }
    show();
  }

  /* ---------- speaking ---------- */
  function speaking(pane, u) {
    pane.innerHTML = srNotice + `<p class="muted">Choose a question, tap <b>Speak</b> and answer for about 45-60 seconds. Tap <b>Stop</b> when you finish. Try to use the vocabulary from this unit.</p>
      <div class="prompts">${u.speak.map((q, i) => `<div class="prompt">${speakBtn(q)}<div class="q">${esc(q)}</div><button class="btn small" data-rec="${i}">🎤 Speak</button></div>`).join("")}</div>
      <div id="out"></div><div id="mine"></div>`;
    const out = $("#out"), mine = $("#mine"); let sess = null, active = null;
    const refreshMine = () => myRecordings(mine, (x) => x.kind === "speak" && x.unit === u.id);
    refreshMine();
    pane.querySelectorAll("[data-rec]").forEach((b) => b.onclick = () => {
      if (sess) { if (active === b) sess.stop(); return; }
      if ("speechSynthesis" in window) speechSynthesis.cancel();
      const q = u.speak[+b.dataset.rec];
      active = b; b.innerHTML = '<span class="rec-dot"></span> Stop';
      pane.querySelectorAll("[data-rec]").forEach((x) => { if (x !== b) x.disabled = true; });
      out.innerHTML = `<div class="out-card"><b>Recording…</b> <span class="muted small" id="clock">0:00</span><div class="small muted" style="margin-top:4px">${esc(q)}</div><div class="transcript" id="tr"></div></div>`;
      const t0 = Date.now(); const clock = setInterval(() => { const c = $("#clock"); if (c) { const s2 = Math.round((Date.now() - t0) / 1000); c.textContent = Math.floor(s2 / 60) + ":" + String(s2 % 60).padStart(2, "0"); } }, 500);
      sess = startSession((txt) => { const tr = $("#tr"); if (tr) tr.textContent = txt; }, (finalText, blob, secs, err) => {
        clearInterval(clock); sess = null; active = null; b.innerHTML = "🎤 Speak";
        pane.querySelectorAll("[data-rec]").forEach((x) => { x.disabled = false; });
        if (micError(err)) { out.innerHTML = `<div class="notice">${micError(err)}</div>`; return; }
        markToday(); save();
        const words = norm(finalText).split(" ").filter(Boolean);
        const used = u.vocab.filter((v) => {
          const key = norm(v.w.split("/")[0]).replace(/\b(be|a|an|the)\b/g, "").trim().split(" ")[0];
          return key && words.some((w) => w.startsWith(key.slice(0, Math.max(4, key.length - 2))));
        });
        out.innerHTML = `<div class="out-card"><h3>Your answer</h3>
          <p class="small muted" style="margin:0 0 8px">${esc(q)}</p>
          ${blob ? `<audio controls src="${URL.createObjectURL(blob)}" class="player"></audio><div id="savest"></div>` : ""}
          ${finalText ? `<p class="transcript" style="color:var(--ink)">${esc(finalText)}</p>` : `<p class="small muted">${SR && !err ? "Couldn't hear you clearly. Please speak a bit louder and try again." : "No transcript."}</p>`}
          ${srWarn(err, !!blob)}
          <p class="small muted">${secs} seconds${words.length ? ` · ${words.length} words${secs ? ` · about ${Math.round(words.length / secs * 60)} words/minute` : ""}` : ""}</p>
          ${words.length ? `<div>${used.length ? "Unit vocabulary you used: " + used.map((v) => `<span class="used">${esc(v.w)}</span>`).join("") : '<span class="muted small">No unit vocabulary yet. Try to use 2-3 words!</span>'}</div>` : ""}</div>`;
        if (blob) keepRecording($("#savest"), blob, { kind: "speak", unit: u.id, prompt: q, transcript: finalText, secs, onSaved: refreshMine });
      });
    });
  }

  /* ---------- grammar ---------- */
  function grammarPage(tab) {
    markToday();
    const g = D.grammar;
    app.innerHTML = `<div class="kicker">Grammar</div><div class="page-head"><h1>${esc(g.title)}</h1><span class="en">${esc(g.vi)}</span></div>
      ${tabs("#/grammar", tab, [["notes", "Notes"], ["quiz", "Quiz"]])}<div id="pane"></div>`;
    const pane = $("#pane");
    if (tab === "quiz") quiz(pane, g.quiz, "quiz-grammar", 12); else notes(pane, g.notes);
  }

  /* ---------- pronunciation ---------- */
  function pronPage(tab) {
    markToday();
    app.innerHTML = `<div class="kicker">Pronunciation</div><div class="page-head"><h1>Pronunciation</h1><span class="en">phát âm</span></div>
      ${tabs("#/pron", tab, [["pairs", "Minimal pairs"], ["stress", "Word stress"], ["read", "Read aloud"]])}<div id="pane"></div>`;
    const pane = $("#pane");
    if (tab === "stress") stressGame(pane); else if (tab === "read") readAloud(pane); else pairsGame(pane);
  }

  function pairsGame(pane) {
    const groups = D.pron.pairs;
    pane.innerHTML = `<label class="small muted">Sound group: <select class="inline" id="grp">${groups.map((g, i) => `<option value="${i}">${esc(g.focus)}</option>`).join("")}<option value="all">All</option></select></label><div id="game"></div>`;
    const sel = $("#grp");
    sel.onchange = () => run(sel.value);
    run("0");
    function run(gv) {
      const items = gv === "all" ? groups.flatMap((g) => g.items) : groups[+gv].items;
      const rounds = shuffle(items.concat(items)).slice(0, 10);
      let i = 0, score = 0;
      const game = $("#game");
      function next() {
        if (i >= rounds.length) {
          game.innerHTML = `<div class="qcard result"><div class="score">${score}/${rounds.length}</div><p class="muted">You heard ${score} words correctly.</p><button class="btn" id="re">Play again</button></div>`;
          $("#re").onclick = () => run(gv); return;
        }
        const pair = shuffle(rounds[i]); const target = pair[Math.floor(Math.random() * 2)];
        game.innerHTML = `<div class="qcard" style="margin-top:14px;text-align:center">
          <div class="qhead"><span>${i + 1}/${rounds.length}</span><span>Score: ${score}</span></div>
          <p>Listen, then choose the word you hear.</p>
          <button class="btn" id="play">🔊 Listen</button> <button class="btn ghost" id="slow">🐢 Slow</button>
          <div class="pair-btns">${pair.map((w) => `<button class="opt" data-w="${esc(w)}">${esc(w)}</button>`).join("")}</div>
          <div id="fb"></div></div>`;
        $("#play").onclick = () => say(target); $("#slow").onclick = () => say(target, 0.6);
        setTimeout(() => say(target), 250);
        game.querySelectorAll(".opt").forEach((b) => b.onclick = () => {
          const ok = b.dataset.w === target; if (ok) score++;
          game.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (x.dataset.w === target) x.classList.add("correct"); });
          if (!ok) b.classList.add("wrong");
          $("#fb").innerHTML = `<div class="row" style="justify-content:center;margin-top:8px">${pair.map((w) => `<button class="btn ghost small" data-say="${esc(w)}">🔊 ${esc(w)}</button>`).join("")}<button class="btn small" id="nx">Next →</button></div>`;
          $("#nx").onclick = () => { i++; next(); };
        });
      }
      next();
    }
  }

  function stressGame(pane) {
    const list = shuffle(D.pron.stress); let i = 0, score = 0;
    function next() {
      if (i >= list.length) {
        pane.innerHTML = `<div class="qcard result"><div class="score">${score}/${list.length}</div><p class="muted">You found the stress in ${score} words.</p><button class="btn" id="re">Try again</button></div>`;
        $("#re").onclick = () => stressGame(pane); return;
      }
      const [word, k] = list[i], syl = D.pron.stressSyl[word];
      pane.innerHTML = `<div class="qcard" style="text-align:center">
        <div class="qhead"><span>${i + 1}/${list.length}</span><span>Score: ${score}</span></div>
        <p>Which syllable is stressed in <b>${esc(word)}</b>?</p>
        <div class="syls">${syl.map((s, j) => `<button class="syl" data-j="${j}">${esc(s)}</button>`).join("")}</div>
        <div id="fb"></div></div>`;
      pane.querySelectorAll(".syl").forEach((b) => b.onclick = () => {
        const ok = +b.dataset.j === k; if (ok) score++;
        pane.querySelectorAll(".syl").forEach((x) => { x.disabled = true; if (+x.dataset.j === k) x.classList.add("correct"); });
        if (!ok) b.classList.add("wrong");
        const shown = syl.map((s, j) => (j === k ? s.toUpperCase() : s)).join("-");
        $("#fb").innerHTML = `<p><b>${esc(shown)}</b></p><div class="row" style="justify-content:center">${speakBtn(word)}<button class="btn small" id="nx">Next →</button></div>`;
        say(word);
        $("#nx").onclick = () => { i++; next(); };
      });
    }
    next();
  }

  function readAloud(pane) {
    const ps = D.pron.passages;
    pane.innerHTML = srNotice + `<label class="small muted">Passage: <select class="inline" id="psel">${ps.map((p, i) => `<option value="${i}">${esc(p.title)} · ${esc(p.focus)}</option>`).join("")}</select></label><div id="rd"></div>`;
    const sel = $("#psel"); sel.onchange = () => draw(+sel.value); draw(0);
    function draw(pi) {
      const p = ps[pi]; const toks = p.text.split(/\s+/);
      const rd = $("#rd");
      rd.innerHTML = `<p class="muted small" style="margin-top:12px">1) Listen to the model · 2) Tap <b>Read</b> and read the whole passage aloud · 3) <span style="background:var(--ok-soft)">Green</span> words were heard correctly, <span style="background:var(--red);color:#fff">red</span> words need more practice.</p>
        <div class="passage" id="pass">${toks.map((t, i) => `<span class="wd" data-i="${i}">${esc(t)}</span>`).join(" ")}</div>
        <div class="row" style="margin-top:12px"><button class="btn ghost" id="lis">🔊 Listen</button><button class="btn ghost" id="slw">🐢 Slow</button><span class="spacer"></span><button class="btn" id="rec">🎤 Read</button></div>
        <div id="res"></div><div id="mine"></div>`;
      const refreshMine = () => myRecordings($("#mine"), (x) => x.kind === "read" && x.passage === pi);
      refreshMine();
      $("#lis").onclick = () => say(p.text); $("#slw").onclick = () => say(p.text, 0.65);
      rd.querySelectorAll(".wd").forEach((w) => w.onclick = () => say(w.textContent.replace(/[^\w'-]/g, "")));
      let rec = null;
      $("#rec").onclick = () => {
        const btn = $("#rec");
        if (rec) { rec.stop(); return; }
        if ("speechSynthesis" in window) speechSynthesis.cancel();
        btn.innerHTML = '<span class="rec-dot"></span> Stop';
        $("#res").innerHTML = '<div class="transcript" id="tr">Recording… read the passage, then tap Stop.</div>';
        rec = startSession((txt) => { const tr = $("#tr"); if (tr) tr.textContent = txt; mark(txt, false); }, (finalText, blob, secs, err) => {
          rec = null; btn.innerHTML = "🎤 Read again";
          if (micError(err)) { $("#res").innerHTML = `<div class="notice">${micError(err)}</div>`; return; }
          markToday();
          const player = blob ? `<audio controls src="${URL.createObjectURL(blob)}" class="player"></audio><div id="savest"></div>` : "";
          if (!finalText) {
            $("#res").innerHTML = `<div class="out-card"><h3>Your recording</h3>${player}<p class="small muted">${SR && !err ? "The app couldn't hear the words clearly. Try again a bit louder." : "No score: speech-to-text is not available here, but you can listen to yourself."}</p>${srWarn(err, !!blob)}</div>`;
            if (blob) keepRecording($("#savest"), blob, { kind: "read", passage: pi, prompt: p.title, transcript: "", secs, score: null, onSaved: refreshMine });
            save(); return;
          }
          const pct = mark(finalText, true);
          S.best["read-" + pi] = Math.max(S.best["read-" + pi] || 0, pct); logResult("read-" + pi, pct); save();
          const missed = [...rd.querySelectorAll(".wd.miss")].map((w) => w.textContent.replace(/[^\w'-]/g, ""));
          $("#res").innerHTML = `<div class="out-card"><h3>${pct}% of words recognised</h3>${player}
            <p class="small muted">The app heard: “${esc(finalText || "…")}”</p>
            ${missed.length ? `<p class="small">Words to practise (tap to listen):</p><div>${[...new Set(missed)].map((w) => `<button class="btn ghost small" data-say="${esc(w)}" style="margin:3px">${esc(w)}</button>`).join("")}</div>` : "<p>Excellent! Every word was recognised. 🎉</p>"}
            ${srWarn(err, !!blob)}
            <p class="small muted">Note: the score comes from speech recognition, so use it as a guide only. Listen to your recording and pay attention to the final sounds of the red words.</p></div>`;
          if (blob) keepRecording($("#savest"), blob, { kind: "read", passage: pi, prompt: p.title, transcript: finalText, secs, score: pct, onSaved: refreshMine });
        });
      };
      function mark(said, final) {
        const heard = norm(said).split(" ").filter(Boolean);
        const bag = {}; heard.forEach((w) => bag[w] = (bag[w] || 0) + 1);
        let hit = 0;
        rd.querySelectorAll(".wd").forEach((el) => {
          const w = norm(el.textContent);
          el.classList.remove("hit", "miss");
          if (!w) return;
          if (bag[w] > 0) { bag[w]--; el.classList.add("hit"); hit++; }
          else if (final) el.classList.add("miss");
        });
        return Math.round((hit / toks.length) * 100);
      }
    }
  }

  /* ---------- mixed test ---------- */
  function testPage() {
    const sources = [["all", "All units"], ...D.units.map((u) => [u.id, `Unit ${u.num}: ${u.title}`]), ["grammar", "Gerunds & to-infinitives"], ["vocab", "Vocabulary review"]];
    app.innerHTML = `<div class="kicker">Test</div><div class="page-head"><h1>Test</h1><span class="en">kiểm tra tổng hợp</span></div>
      <p class="muted">Random mixed questions with an explanation after each one. Your best score is saved.</p>
      <div class="row" style="margin:14px 0">
        <select class="inline" id="src">${sources.map(([k, l]) => `<option value="${k}">${esc(l)}</option>`).join("")}</select>
        <select class="inline" id="len"><option value="10">10 questions</option><option value="20">20 questions</option><option value="40">40 questions</option></select>
        <button class="btn" id="go">Start</button>
      </div>
      <div id="pane"></div>
      <div id="bests" style="margin-top:20px"></div>`;
    function pool(k) {
      if (k === "grammar") return D.grammar.quiz;
      if (k === "vocab") return D.mixed;
      const u = unitById(k); if (u) return u.quiz;
      return D.units.flatMap((u) => u.quiz).concat(D.grammar.quiz, D.mixed);
    }
    $("#go").onclick = () => { const k = $("#src").value; quiz($("#pane"), pool(k), "test-" + k, +$("#len").value); };
    const b = Object.entries(S.best).filter(([k]) => k.startsWith("test-"));
    if (b.length) $("#bests").innerHTML = `<h3>Best scores</h3>${b.map(([k, v]) => `<div class="small">${esc((sources.find((s) => "test-" + s[0] === k) || [0, k])[1])}: <b>${v}%</b></div>`).join("")}`;
  }



  /* ---------- speaking videos ---------- */
  function videosPage() {
    const V = D.videos; markToday();
    const total = V.steps.reduce((n, s) => n + s.items.length, 0);
    app.innerHTML = `<a class="back-link" href="#/units">← All units</a>
      <div class="kicker" style="margin-top:18px">Speaking videos</div><div class="page-head"><h1>From A2 to B1</h1><span class="en">video luyện nói</span></div>
      <p class="muted">${esc(V.intro)}</p>
      <div class="out-card"><h3 style="margin-top:0">How to practise with a video</h3><ol class="vid-method">${V.method.map((m) => `<li>${esc(m)}</li>`).join("")}</ol></div>
      <p class="small muted" id="vidcount" style="margin-top:18px">${Object.keys(S.watched).length} of ${total} done</p>
      ${V.steps.map((st) => `<h2>${esc(st.h)} <small>${esc(st.vi)}</small></h2>
        <div class="vid-list">${st.items.map((it) => `<div class="vid${S.watched[it.id] ? " done" : ""}" data-id="${it.id}">
          <div class="vid-meta"><span class="tag">${esc(it.level)}</span><span class="muted small">${esc(it.kind)} · ${esc(it.who)}</span></div>
          <h3><a href="${esc(it.url)}" target="_blank" rel="noopener">${esc(it.title)} ↗</a></h3>
          <p class="small" style="margin:4px 0 6px">${esc(it.desc)}</p>
          <p class="small muted" style="margin:0"><b>How:</b> ${esc(it.how)}</p>
          <label class="vid-check small"><input type="checkbox" ${S.watched[it.id] ? "checked" : ""}> I practised with this</label>
        </div>`).join("")}</div>`).join("")}`;
    app.querySelectorAll(".vid").forEach((card) => {
      const cb = card.querySelector("input"), id = card.dataset.id;
      cb.onchange = () => {
        if (cb.checked) S.watched[id] = Date.now(); else delete S.watched[id];
        card.classList.toggle("done", cb.checked); save();
        $("#vidcount").textContent = `${Object.keys(S.watched).length} of ${total} done`;
      };
      card.querySelector("h3 a").addEventListener("click", () => { markToday(); save(); });
    });
  }

  /* ---------- my notes ---------- */
  const unitLabel = (id) => { const u = unitById(id); return u ? `Unit ${u.num}` : "General"; };
  function notesPage(filter) {
    app.innerHTML = `<div class="kicker">Notes</div><div class="page-head"><h1>My notes</h1><span class="en">ghi chú của tôi</span></div>
      <p class="muted">Write down new words, useful sentences or anything you want to remember.${window.Cloud && window.Cloud.user ? " Your notes sync to all your devices." : ""}</p>
      ${tabs("#/notes", filter, [["all", "All"], ["general", "General"], ...D.units.map((u) => [u.id, "Unit " + u.num])])}<div id="pane"></div>`;
    notesView($("#pane"), filter === "all" ? null : filter === "general" ? "" : filter);
  }
  function notesView(pane, unit) {
    // unit: null = all, "" = general, otherwise a unit id
    let editing = null, q = "";
    const fixed = unit !== null;
    function render() {
      const list = S.notes.filter((n) => !n.del && (unit === null || (n.u || "") === unit) && (!q || n.text.toLowerCase().includes(q))).slice().reverse();
      const ed = editing && S.notes.find((n) => n.id === editing);
      pane.innerHTML = `<form class="note-form" id="nf">
          <textarea id="nt" class="note-input" rows="3" placeholder="e.g. headquarters = trụ sở chính. Our headquarters is in Ho Chi Minh City.">${ed ? esc(ed.text) : ""}</textarea>
          <div class="row" style="align-items:center">
            ${fixed ? "" : `<select id="nu" class="note-sel"><option value="">General</option>${D.units.map((u) => `<option value="${u.id}">Unit ${u.num}: ${esc(u.title)}</option>`).join("")}</select>`}
            <span class="spacer"></span>
            ${ed ? '<button type="button" class="btn ghost" id="ncancel">Cancel</button>' : ""}
            <button class="btn">${ed ? "Save changes" : "+ Add note"}</button>
          </div>
        </form>
        <div class="row" style="margin:22px 0 6px;align-items:center"><b>${list.length} note${list.length === 1 ? "" : "s"}</b><span class="spacer"></span>
          <input id="nq" class="note-search" placeholder="Search…" value="${esc(q)}"></div>
        <div class="note-list">${list.length ? list.map((n) => `<div class="note-card${n.id === editing ? " editing" : ""}" data-id="${n.id}">
            <div class="note-meta"><span class="tag">${unitLabel(n.u)}</span><span class="muted small">${new Date(n.upd || n.t).toLocaleDateString()}</span><span class="spacer"></span>
              <button class="linkbtn" data-act="edit">Edit</button><button class="linkbtn" data-act="del">Delete</button></div>
            <div class="note-text">${esc(n.text)}</div></div>`).join("")
          : `<p class="muted">${q ? "No notes match your search." : "No notes yet. Write your first note above."}</p>`}</div>`;
      const nt = $("#nt"), nu = $("#nu");
      if (nu) nu.value = ed ? (ed.u || "") : (unit || "");
      if (ed) { nt.focus(); nt.setSelectionRange(nt.value.length, nt.value.length); }
      nt.addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) $("#nf").requestSubmit(); });
      $("#nf").onsubmit = (e) => {
        e.preventDefault();
        const text = nt.value.trim(); if (!text) { nt.focus(); return; }
        const u = fixed ? unit : nu.value, now = Date.now();
        if (ed) Object.assign(ed, { text, u, upd: now });
        else S.notes.push({ id: now.toString(36) + Math.random().toString(36).slice(2, 6), u, text, t: now, upd: now });
        editing = null; markToday(); save(); render();
      };
      if (ed) $("#ncancel").onclick = () => { editing = null; render(); };
      const nq = $("#nq");
      nq.oninput = () => { q = nq.value.trim().toLowerCase(); const pos = nq.selectionStart; render(); const n2 = $("#nq"); n2.focus(); n2.setSelectionRange(pos, pos); };
      pane.querySelectorAll(".note-card").forEach((card) => {
        const n = S.notes.find((x) => x.id === card.dataset.id);
        card.querySelector('[data-act="edit"]').onclick = () => { editing = n.id; render(); window.scrollTo(0, pane.offsetTop - 80); };
        const del = card.querySelector('[data-act="del"]');
        del.onclick = () => {
          if (del.dataset.sure) { Object.assign(n, { del: true, text: "", upd: Date.now() }); if (editing === n.id) editing = null; save(); render(); }
          else { del.dataset.sure = 1; del.textContent = "Tap again to delete"; del.classList.add("danger"); setTimeout(() => { if (del.isConnected) { delete del.dataset.sure; del.textContent = "Delete"; del.classList.remove("danger"); } }, 3000); }
        };
      });
    }
    render();
  }

  /* ---------- account & admin ---------- */
  const cloudOn = () => !!(window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.apiKey);
  const isAdmin = () => !!(window.Cloud && window.Cloud.user && (window.ADMIN_EMAILS || []).map((e) => e.toLowerCase()).includes((window.Cloud.user.email || "").toLowerCase()));
  function updateAccountNav() {
    const a = $("#acctLink"), ad = $("#adminLink");
    if (!a) return;
    a.style.display = cloudOn() ? "" : "none";
    const u = window.Cloud && window.Cloud.user;
    a.textContent = u ? "Account" : "Log in";
    if (ad) ad.style.display = isAdmin() ? "" : "none";
  }
  const labelFor = (k) => {
    if (k.startsWith("quiz-")) { const u = unitById(k.slice(5)); return u ? `Unit ${u.num} quiz` : k === "quiz-grammar" ? "Grammar quiz" : k; }
    if (k.startsWith("test-")) { const id = k.slice(5); const u = unitById(id); return id === "all" ? "Test: all units" : id === "vocab" ? "Test: vocabulary review" : id === "grammar" ? "Test: grammar" : u ? `Test: unit ${u.num}` : k; }
    if (k.startsWith("read-")) { const p = D.pron.passages[+k.slice(5)]; return p ? `Read aloud: ${p.title}` : k; }
    return k;
  };
  function accountPage() {
    if (!cloudOn()) { app.innerHTML = `<div class="kicker">Account</div><h1>Log in</h1><div class="notice">Login is not set up yet. Progress is saved on this device only.</div>`; return; }
    if (!window.Cloud) { app.innerHTML = `<div class="kicker">Account</div><h1>Loading…</h1>`; return; }
    const u = window.Cloud.user;
    if (!u) {
      app.innerHTML = `<div class="kicker">Account</div><div class="page-head"><h1>Log in</h1><span class="en">đăng nhập</span></div>
        <p class="muted">Log in to save your progress and use it on any device.</p>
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
          $("#lerr").style.display = ""; $("#lerr").textContent = /invalid|wrong|not-found|credential/.test(m) ? "Wrong email or password." : /too-many/.test(m) ? "Too many attempts. Please wait a minute and try again." : /network/.test(m) ? "No internet connection." : "Could not log in (" + m + ").";
          btn.disabled = false; btn.textContent = "Log in";
        }
      };
      return;
    }
    app.innerHTML = `<div class="kicker">Account</div><div class="page-head"><h1>Account</h1><span class="en">tài khoản</span></div>
      <div class="out-card"><p style="margin:0 0 6px">Logged in as <b>${esc(u.email)}</b></p>
      <p class="muted small" style="margin:0">${window.Cloud.status || "Progress syncs automatically across your devices."}</p></div>
      <div class="row" style="margin-top:18px">${isAdmin() ? '<a class="btn" href="#/admin">Open dashboard</a>' : ""}<button class="btn ghost" id="lo">Log out</button></div>`;
    $("#lo").onclick = async () => { await window.Cloud.signOut(); location.hash = "#/"; };
  }
  async function adminPage() {
    if (!isAdmin()) { app.innerHTML = `<div class="kicker">Dashboard</div><h1>Teachers only</h1><p class="muted">Please log in with the teacher account.</p><a class="btn" href="#/account">Log in</a>`; return; }
    app.innerHTML = `<div class="kicker">Dashboard</div><div class="page-head"><h1>Students</h1><span class="en">học viên</span></div><p class="muted">Loading…</p>`;
    let users;
    try { users = await window.Cloud.listUsers(); }
    catch (e) { app.innerHTML += `<div class="notice">Could not load students: ${esc(e.code || e.message || e)}</div>`; return; }
    const totalW = D.units.reduce((n, u) => n + u.vocab.length, 0);
    const now = Date.now(), day = 864e5;
    const rows = users.filter((x) => !(window.ADMIN_EMAILS || []).map((e) => e.toLowerCase()).includes((x.email || "").toLowerCase()));
    const stat = (st) => {
      const known = st.known || {}, days = st.days || [], log = st.log || [];
      const kw = Object.keys(known).length;
      const set = new Set(days); let streakN = 0; const d = new Date();
      if (!set.has(d.toISOString().slice(0, 10))) d.setDate(d.getDate() - 1);
      while (set.has(d.toISOString().slice(0, 10))) { streakN++; d.setDate(d.getDate() - 1); }
      const week = days.filter((x) => now - new Date(x).getTime() < 7 * day).length;
      return { kw, streakN, week, log };
    };
    app.innerHTML = `<div class="kicker">Dashboard</div><div class="page-head"><h1>Students</h1><span class="en">học viên</span></div>
      <div class="row" style="align-items:center"><p class="muted" style="margin:0">${rows.length} student${rows.length === 1 ? "" : "s"}. Updated ${new Date().toLocaleTimeString()}.</p><span class="spacer"></span><button class="btn small" id="reload">↻ Refresh</button></div>
      ${rows.length ? "" : '<div class="notice">No student data yet. Ask your student to log in once.</div>'}
      ${rows.map((x) => {
        const st = x.state || {}, s2 = stat(st);
        const last = x.updatedAt ? new Date(x.updatedAt) : null;
        const units = D.units.map((u) => {
          const k = u.vocab.filter((v) => (st.known || {})[u.id + "|" + v.w]).length;
          const missing = u.vocab.filter((v) => !(st.known || {})[u.id + "|" + v.w]).map((v) => v.w);
          return { u, k, missing };
        });
        const bests = Object.entries(st.best || {}).sort((a, b) => a[0].localeCompare(b[0]));
        const recent = s2.log.slice(-12).reverse();
        const att = (st.att || []).slice().reverse();
        const cur = Object.entries(st.cur || {}).filter(([, c]) => c && c.qs && c.i < c.qs.length);
        const ago = (t) => { const m = Math.round((now - t) / 60000); return m < 1 ? "just now" : m < 60 ? m + " min ago" : m < 1440 ? Math.round(m / 60) + " h ago" : new Date(t).toLocaleDateString(); };
        const mmss = (sec) => sec ? Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0") : "";
        const missCount = {};
        (st.att || []).forEach((a) => (a.wrong || []).forEach((w) => { const m = missCount[w.q] || (missCount[w.q] = { q: w.q, a: w.a, n: 0 }); m.n++; }));
        const most = Object.values(missCount).filter((m) => m.n >= 2).sort((a, b) => b.n - a.n).slice(0, 8);
        return `<section class="student">
          <div class="student-head"><h2 style="margin:0">${esc(x.email || x.uid)}</h2>
            <span class="muted small">Last active: ${last ? last.toLocaleString() : "never"}</span></div>
          <div class="stats">
            <div class="stat"><b>${s2.kw}</b><span>/ ${totalW} words learned</span></div>
            <div class="stat"><b>${s2.streakN}</b><span>day streak</span></div>
            <div class="stat"><b>${s2.week}</b><span>days active this week</span></div>
          </div>
          ${cur.length ? `<div class="live"><h3 style="margin:0 0 8px">In progress</h3>${cur.map(([k, c]) => {
            const last = c.answers[c.answers.length - 1];
            return `<div class="arow"><span><b>${esc(labelFor(k))}</b>: question ${c.i + 1}/${c.qs.length}, ${c.score} correct so far</span><span class="muted">${ago(c.upd)}</span></div>${last ? `<div class="muted small" style="padding:4px 0 8px">Last answer: ${esc(last.q)} → <span class="${last.ok ? "good" : "low"}">${esc(last.g)}</span></div>` : ""}`; }).join("")}</div>` : ""}
          <div class="admin-grid">
            <div><h3>Vocabulary by unit</h3>${units.map(({ u, k, missing }) => `<div class="arow"><span>Unit ${u.num}: ${esc(u.title)}</span><b>${k}/${u.vocab.length}</b></div><div class="bar"><span style="width:${Math.round(k / u.vocab.length * 100)}%"></span></div>${missing.length && missing.length < u.vocab.length ? `<div class="muted small" style="margin:6px 0 12px">Not learned: ${missing.map(esc).join(", ")}</div>` : '<div style="height:12px"></div>'}`).join("")}</div>
            <div><h3>Best scores</h3>${bests.length ? bests.map(([k, v]) => `<div class="arow"><span>${esc(labelFor(k))}</span><b class="${v >= 80 ? "good" : v < 50 ? "low" : ""}">${v}%</b></div>`).join("") : '<p class="muted small">No tests yet.</p>'}
              ${(st.notes || []).some((n) => !n.del) ? `<h3 style="margin-top:20px">Student notes</h3>${(st.notes || []).filter((n) => !n.del).slice().reverse().slice(0, 30).map((n) => `<div class="note-card small"><div class="note-meta"><span class="tag">${unitLabel(n.u)}</span><span class="muted small">${new Date(n.upd || n.t).toLocaleString([], { dateStyle: "short", timeStyle: "short" })}</span></div><div class="note-text">${esc(n.text)}</div></div>`).join("")}` : ""}
              ${D.videos ? `<h3 style="margin-top:20px">Speaking videos</h3>${(() => { const w = st.watched || {}; const all = D.videos.steps.flatMap((x) => x.items); const done = all.filter((it) => w[it.id]); return `<div class="arow small"><span>Practised</span><b>${done.length}/${all.length}</b></div>${done.map((it) => `<div class="arow small"><span>${esc(it.title)}</span><span class="muted">${new Date(w[it.id]).toLocaleDateString()}</span></div>`).join("")}`; })()}` : ""}
              <h3 style="margin-top:20px">Recordings</h3><div class="recs" data-uid="${x.uid}"><button class="btn ghost small" data-loadrec>Load recordings</button></div>
              ${most.length ? `<h3 style="margin-top:20px">Most missed</h3>${most.map((m) => `<div class="arow small"><span>${esc(m.q)} <span class="good">(${esc(m.a)})</span></span><b class="low">${m.n}×</b></div>`).join("")}` : ""}
              <h3 style="margin-top:20px">Test history</h3>${att.length ? att.slice(0, 30).map((a) => `<details class="att"><summary><span>${esc(labelFor(a.k))}</span><span><b class="${a.pct >= 80 ? "good" : a.pct < 50 ? "low" : ""}">${a.pct}%</b> <span class="muted small">${a.score}/${a.n}${a.dur ? " · " + mmss(a.dur) : ""} · ${new Date(a.t).toLocaleString([], { dateStyle: "short", timeStyle: "short" })}</span></span></summary>
                ${a.wrong && a.wrong.length ? a.wrong.map((w) => `<div class="wq"><div>${esc(w.q)}</div><div class="small">Answered: <span class="low">${esc(w.g || "")}</span> · Correct: <span class="good">${esc(w.a)}</span></div></div>`).join("") : '<p class="small good" style="margin:8px 0">All correct.</p>'}</details>`).join("")
                : recent.length ? recent.map((r) => `<div class="arow small"><span>${esc(labelFor(r.k))}</span><span class="muted">${r.pct}% · ${new Date(r.t).toLocaleDateString()}</span></div>`).join("") : '<p class="muted small">No tests yet.</p>'}</div>
          </div></section>`;
      }).join("")}`;
    $("#reload").onclick = () => adminPage();
    app.querySelectorAll(".recs").forEach((box) => box.querySelector("[data-loadrec]").onclick = async () => {
      const uid = box.dataset.uid; box.innerHTML = '<p class="muted small">Loading…</p>';
      let list; try { list = await window.Cloud.listRecordings(uid); } catch (e) { box.innerHTML = `<p class="small low">Could not load recordings (${esc(e.code || e.message)}).</p>`; return; }
      if (!list.length) { box.innerHTML = '<p class="muted small">No recordings yet.</p>'; return; }
      box.innerHTML = list.map((r) => `<div class="rec-row" data-id="${r.id}"><button class="btn ghost small" data-play>▶ Play</button>
        <div class="rec-info"><div class="small"><span class="tag">${r.kind === "read" ? "Read aloud" : r.unit ? unitLabel(r.unit) : "Speaking"}</span> ${esc(r.prompt || "")}</div>
        <div class="muted small">${new Date(r.t).toLocaleString([], { dateStyle: "short", timeStyle: "short" })} · ${r.secs || 0}s${r.score != null ? " · " + r.score + "%" : ""}</div>
        ${r.transcript ? `<details><summary class="small">Transcript</summary><div class="small">${esc(r.transcript)}</div></details>` : ""}</div></div>`).join("");
      box.querySelectorAll(".rec-row").forEach((row) => row.querySelector("[data-play]").onclick = (e) => playCloud(e.currentTarget, uid, row.dataset.id));
    });
  }
  window.App = {
    getState: () => S,
    applyRemote: (remote) => { merge(remote); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } },
    rerender: () => { updateAccountNav(); const r = location.hash.replace(/^#\/?/, "").split("/")[0]; if (["account", "admin", ""].includes(r)) router(); },
  };
  updateAccountNav();

  /* ---------- settings ---------- */
  const dlg = $("#settings");
  $("#settingsBtn").onclick = () => { loadVoices(); $("#rateRange").value = S.rate; $("#rateVal").textContent = S.rate; if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", ""); };
  $("#voiceSel").onchange = (e) => { S.voice = e.target.value; save(); };
  $("#rateRange").oninput = (e) => { S.rate = +e.target.value; $("#rateVal").textContent = S.rate; save(); };
  $("#testVoice").onclick = () => say("Hello! Welcome to our office. Did you have a good trip?");
  $("#resetBtn").onclick = () => {
    if (confirm("Delete all progress saved on this device?")) { S = { known: {}, best: {}, days: [], log: [], att: [], cur: {}, notes: S.notes, watched: S.watched, voice: S.voice, rate: S.rate }; save(); dlg.close && dlg.close(); router(); }
  };

  router();
})();
