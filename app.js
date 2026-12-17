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
  let S = Object.assign({ known: {}, best: {}, days: [], voice: "", rate: 0.9 }, load());
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } }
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
        : '<option value="">Giọng mặc định</option>';
    }
  }
  function pickVoice() {
    if (S.voice) { const v = voices.find((x) => x.name === S.voice); if (v) return v; }
    return voices.find((v) => /en-US/i.test(v.lang) && /Google|Samantha|Natural/i.test(v.name)) ||
      voices.find((v) => /en-US/i.test(v.lang)) || voices.find((v) => /en-GB/i.test(v.lang)) || voices[0] || null;
  }
  function say(text, rate) {
    if (!("speechSynthesis" in window)) { alertBox("Trình duyệt này chưa hỗ trợ đọc to. Hãy dùng Chrome hoặc Safari."); return; }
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
  function listen(onResult, onEnd) {
    if (!SR) return null;
    const r = new SR(); r.lang = "en-US"; r.interimResults = true; r.continuous = true; r.maxAlternatives = 1;
    let finalText = "";
    r.onresult = (ev) => {
      let interim = "";
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        if (ev.results[i].isFinal) finalText += ev.results[i][0].transcript + " ";
        else interim += ev.results[i][0].transcript;
      }
      onResult(finalText + interim);
    };
    r.onerror = (ev) => { if (ev.error === "not-allowed") alertBox("Cần cho phép dùng micro để luyện nói."); };
    r.onend = () => onEnd(finalText);
    try { r.start(); } catch (e) { return null; }
    return r;
  }
  const srNotice = SR ? "" : '<div class="notice">Phần ghi âm và chấm phát âm chạy tốt nhất trên <b>Google Chrome</b> (máy tính hoặc Android). Trên iPhone hãy dùng Safari bản mới; nếu không được, cô vẫn có thể nghe mẫu và tự đọc theo.</div>';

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
          <p>Mỗi ngày 15 phút: ôn từ vựng, luyện phát âm và làm bài kiểm tra theo các bài đã học trên lớp.</p>
          <a class="btn" href="#/unit/${esc(su.id)}/flash">Bắt đầu luyện hôm nay →</a>
        </div>
        <div class="hero-side">
          <div class="hero-years">UNIT 01 / 0${D.units.length}</div>
          <div class="stats" style="border:0;margin:0">
            <div class="stat"><b>${knownW}</b><span>/ ${totalW} từ đã thuộc</span></div>
            <div class="stat"><b>${streak()}</b><span>ngày liên tiếp</span></div>
            <div class="stat"><b>${tests}</b><span>bài test</span></div>
          </div>
        </div>
      </section>
      <h2>Luyện mỗi ngày <small>daily practice</small></h2>
      <div class="grid steps">
        <a class="card" href="#/unit/${esc(su.id)}/flash"><span class="num">01</span><h3>Flashcard</h3><span class="sub">5 phút</span><div class="muted small">Lật thẻ, nghe phát âm, đánh dấu từ đã thuộc.</div></a>
        <a class="card" href="#/pron/read"><span class="num">02</span><h3>Đọc to</h3><span class="sub">5 phút</span><div class="muted small">Nghe mẫu rồi đọc theo, máy chấm từng từ.</div></a>
        <a class="card" href="#/test"><span class="num">03</span><h3>Bài test nhanh</h3><span class="sub">5 phút</span><div class="muted small">10 câu trộn từ các bài đã học.</div></a>
      </div>
      <h2>Bài học <small>contents</small></h2>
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
        <h3>${esc(u.vi)}</h3>
        <span class="sub">${esc(u.title)}</span>
        <div class="muted small">${esc(u.lessons)}</div>
        <div class="bar"><span style="width:${pct}%"></span></div>
        <div class="muted small" style="margin-top:6px">${k}/${u.vocab.length} từ${best != null ? ` · test tốt nhất ${best}%` : ""}</div>
      </a>`;
    }).join("")}
      <a class="card" href="#/grammar"><span class="num">0${D.units.length + 1}</span><h3>Ngữ pháp</h3><span class="sub">${esc(D.grammar.title)}</span><div class="muted small">${esc(D.grammar.vi)}</div></a>
      <a class="card" href="#/pron"><span class="num">0${D.units.length + 2}</span><h3>Phát âm</h3><span class="sub">pronunciation</span><div class="muted small">Cặp từ, trọng âm, đọc to</div></a>
    </div>`;
  }
  function unitsPage() {
    app.innerHTML = `<div class="kicker">Contents</div><div class="page-head"><h1>Bài học</h1><span class="en">chọn một unit</span></div><p class="muted">Mỗi unit có từ vựng, ghi chú ngữ pháp và mẫu câu, bài test và luyện nói.</p>${unitCards()}`;
  }

  function tabs(base, cur, list) {
    return `<div class="tabs" role="tablist">${list.map(([k, l]) => `<button role="tab" class="${k === cur ? "active" : ""}" onclick="location.hash='${base}/${k}'">${l}</button>`).join("")}</div>`;
  }

  function unitPage(u, tab) {
    markToday();
    const head = `<a class="back-link" href="#/units">← Tất cả bài học</a>
      <div class="kicker" style="margin-top:18px">Unit 0${u.num} · ${esc(u.lessons)}</div>
      <div class="page-head"><h1>${esc(u.vi)}</h1><span class="en">${esc(u.title)}</span></div>
      ${tabs("#/unit/" + u.id, tab, [["vocab", "Từ vựng"], ["flash", "Flashcard"], ["notes", "Ngữ pháp & mẫu câu"], ["quiz", "Bài test"], ["speak", "Luyện nói"]])}`;
    app.innerHTML = head + '<div id="pane"></div>';
    const pane = $("#pane");
    if (tab === "vocab") vocabList(pane, u);
    else if (tab === "flash") flashcards(pane, u);
    else if (tab === "notes") notes(pane, u.notes);
    else if (tab === "quiz") quiz(pane, u.quiz, "quiz-" + u.id, 12);
    else if (tab === "speak") speaking(pane, u);
    else vocabList(pane, u);
  }

  function vocabList(pane, u) {
    pane.innerHTML = `<p class="muted small">Bấm loa để nghe. Bấm vào từ để đánh dấu đã thuộc.</p>
      <div class="vlist">${u.vocab.map((v, i) => {
        const k = S.known[u.id + "|" + v.w];
        return `<div class="vitem ${k ? "known" : ""}" data-i="${i}">
          ${speakBtn(v.w + ". " + v.ex)}
          <div style="flex:1;min-width:0;cursor:pointer" data-toggle="${i}">
            <div class="w">${esc(v.w)} <span class="vi">· ${esc(v.vi)}</span></div>
            <div class="ex">${esc(v.ex)}</div>
          </div>
          ${k ? '<span class="tick">✓ Đã thuộc</span>' : ""}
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
        pane.innerHTML = `<div class="qcard result"><div class="score">✓</div><h2 style="justify-content:center">Xong một lượt!</h2>
          <p class="muted">Đã thuộc ${knownCount(u)}/${u.vocab.length} từ của unit này.</p>
          <div class="row" style="justify-content:center"><button class="btn" id="again">Học lại</button><a class="btn ghost" href="#/unit/${u.id}/quiz">Làm bài test</a></div></div>`;
        $("#again").onclick = () => flashcards(pane, u);
        return;
      }
      const v = deck[i];
      pane.innerHTML = `<div class="fc-wrap">
        <div class="progress-line">${onlyNew ? "Từ chưa thuộc" : "Ôn tất cả"} · ${i + 1}/${deck.length}</div>
        <div class="flash" id="card"><div class="flash-inner">
          <div class="face"><div class="big">${esc(v.w)}</div><div class="hint">Chạm để lật thẻ</div></div>
          <div class="face back"><div class="big" style="font-size:24px">${esc(v.vi)}</div><p style="font-style:italic;margin:12px 0 0">${esc(v.ex)}</p><div class="hint">Chạm để lật lại</div></div>
        </div></div>
        <div class="row" style="justify-content:center">
          ${speakBtn(v.w)}
          <button class="btn ghost" id="no">Chưa nhớ</button>
          <button class="btn ok" id="yes">Đã nhớ ✓</button>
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
    pane.innerHTML = `<p class="muted small">Bấm vào câu in nghiêng để nghe đọc mẫu.</p>` +
      list.map((n) => `<div class="note"><h3>${esc(n.h)}</h3><ul>${n.b.map((x) => `<li>${x}</li>`).join("")}</ul></div>`).join("");
    pane.querySelectorAll(".note i").forEach((el) => el.addEventListener("click", () => say(el.textContent.replace(/\(.*?\)/g, ""))));
  }

  /* ---------- quiz engine ---------- */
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
      const qText = esc(q.q).replace(/_{2,}/g, "<b>______</b>");
      pane.innerHTML = `<div class="quiz"><div class="qcard">
        <div class="qhead"><span>Câu ${i + 1}/${qs.length}</span><span>Điểm: ${score}</span></div>
        <div class="bar" style="margin-bottom:12px"><span style="width:${(i / qs.length) * 100}%"></span></div>
        <div class="qtext">${qText}</div>
        ${q.t === "mc"
          ? `<div class="opts">${q.o.map((o, j) => `<button class="opt" data-j="${j}">${esc(o)}</button>`).join("")}</div>`
          : `<form id="ff" autocomplete="off"><input class="fill" id="fin" placeholder="Gõ đáp án…" autocapitalize="off" spellcheck="false"><div class="row" style="margin-top:10px"><button class="btn">Kiểm tra</button></div></form>`}
        <div id="fb"></div></div></div>`;
      if (q.t === "mc") {
        pane.querySelectorAll(".opt").forEach((b) => b.onclick = () => {
          const j = +b.dataset.j, ok = j === q.a;
          pane.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.j === q.a) x.classList.add("correct"); });
          if (!ok) b.classList.add("wrong");
          done(ok, q.o[q.a]);
        });
      } else {
        const f = $("#ff"), inp = $("#fin"); inp.focus();
        f.onsubmit = (e) => {
          e.preventDefault(); if (!inp.value.trim()) return;
          const ok = q.a.some((a) => norm(a) === norm(inp.value));
          inp.disabled = true; f.querySelector("button").remove();
          inp.style.borderColor = ok ? "var(--ok)" : "var(--bad)";
          done(ok, q.a[0]);
        };
      }
      function done(ok, ans) {
        if (ok) score++; else wrong.push({ q: q.q, a: ans, e: q.e });
        $("#fb").innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}"><b>${ok ? "Đúng rồi!" : "Chưa đúng."}</b> ${ok ? "" : "Đáp án: <b>" + esc(ans) + "</b>. "}${esc(q.e || "")}</div>
          <div class="row" style="margin-top:12px">${speakBtn(q.q.replace(/_{2,}/g, ans).replace(/\(.*?\)/g, ""))}<span class="spacer"></span><button class="btn" id="next">${i + 1 < qs.length ? "Câu tiếp →" : "Xem kết quả"}</button></div>`;
        const nx = $("#next"); nx.focus(); nx.onclick = () => { i++; show(); };
      }
    }
    function finish() {
      const pct = Math.round((score / qs.length) * 100);
      if (key) { S.best[key] = Math.max(S.best[key] || 0, pct); }
      markToday(); save();
      pane.innerHTML = `<div class="quiz"><div class="qcard result">
        <div class="score">${pct}%</div><p>${score}/${qs.length} câu đúng${key && S.best[key] ? ` · tốt nhất ${S.best[key]}%` : ""}</p>
        <p class="muted">${pct >= 80 ? "Rất tốt! 👏" : pct >= 50 ? "Khá ổn, ôn lại các câu sai nhé." : "Ôn lại từ vựng rồi làm lại nhé."}</p>
        <div class="row" style="justify-content:center"><button class="btn" id="redo">Làm bài mới</button></div>
        ${wrong.length ? `<h3 style="margin-top:20px;text-align:left">Câu cần ôn lại</h3>${wrong.map((w) => `<div class="review-item">${esc(w.q)}<br><b style="color:var(--ok)">${esc(w.a)}</b> <span class="muted">${esc(w.e || "")}</span></div>`).join("")}` : ""}
      </div></div>`;
      $("#redo").onclick = () => quiz(pane, pool, key, n);
    }
    show();
  }

  /* ---------- speaking ---------- */
  function speaking(pane, u) {
    pane.innerHTML = srNotice + `<p class="muted">Chọn một câu hỏi, bấm <b>Nói</b> và trả lời khoảng 45-60 giây. Cố gắng dùng từ vựng của unit này.</p>
      <div class="prompts">${u.speak.map((q, i) => `<div class="prompt">${speakBtn(q)}<div class="q">${esc(q)}</div><button class="btn small" data-rec="${i}">🎤 Nói</button></div>`).join("")}</div>
      <div id="out"></div>`;
    const out = $("#out"); let rec = null, t0 = 0;
    pane.querySelectorAll("[data-rec]").forEach((b) => b.onclick = () => {
      if (rec) { rec.stop(); return; }
      if (!SR) { alertBox("Trình duyệt này chưa hỗ trợ nhận diện giọng nói. Hãy dùng Chrome."); return; }
      t0 = Date.now(); b.innerHTML = '<span class="rec-dot"></span> Dừng';
      out.innerHTML = `<div class="out-card"><b>Đang nghe…</b><div class="transcript" id="tr"></div></div>`;
      rec = listen((txt) => { const tr = $("#tr"); if (tr) tr.textContent = txt; }, (finalText) => {
        rec = null; b.innerHTML = "🎤 Nói"; markToday();
        const secs = Math.round((Date.now() - t0) / 1000);
        const words = norm(finalText).split(" ").filter(Boolean);
        const used = u.vocab.filter((v) => {
          const key = norm(v.w.split("/")[0]).replace(/\b(be|a|an|the)\b/g, "").trim().split(" ")[0];
          return key && words.some((w) => w.startsWith(key.slice(0, Math.max(4, key.length - 2))));
        });
        out.innerHTML = `<div class="out-card"><h3>Kết quả</h3>
          <p class="transcript" style="color:var(--ink)">${esc(finalText || "(Không nghe rõ, thử lại nhé)")}</p>
          <p class="small muted">${secs} giây · ${words.length} từ${secs ? ` · khoảng ${Math.round(words.length / secs * 60)} từ/phút` : ""}</p>
          <div>${used.length ? "Từ vựng của unit đã dùng: " + used.map((v) => `<span class="used">${esc(v.w)}</span>`).join("") : '<span class="muted small">Chưa dùng từ vựng nào của unit. Thử thêm 2-3 từ nhé!</span>'}</div></div>`;
      });
      if (!rec) { b.innerHTML = "🎤 Nói"; alertBox("Không bật được micro."); }
    });
  }

  /* ---------- grammar ---------- */
  function grammarPage(tab) {
    markToday();
    const g = D.grammar;
    app.innerHTML = `<div class="kicker">Grammar</div><div class="page-head"><h1>${esc(g.title)}</h1><span class="en">${esc(g.vi)}</span></div>
      ${tabs("#/grammar", tab, [["notes", "Ghi chú"], ["quiz", "Bài test"]])}<div id="pane"></div>`;
    const pane = $("#pane");
    if (tab === "quiz") quiz(pane, g.quiz, "quiz-grammar", 12); else notes(pane, g.notes);
  }

  /* ---------- pronunciation ---------- */
  function pronPage(tab) {
    markToday();
    app.innerHTML = `<div class="kicker">Pronunciation</div><div class="page-head"><h1>Phát âm</h1><span class="en">nghe phân biệt, trọng âm, đọc to</span></div>
      ${tabs("#/pron", tab, [["pairs", "Nghe phân biệt"], ["stress", "Trọng âm"], ["read", "Đọc to"]])}<div id="pane"></div>`;
    const pane = $("#pane");
    if (tab === "stress") stressGame(pane); else if (tab === "read") readAloud(pane); else pairsGame(pane);
  }

  function pairsGame(pane) {
    const groups = D.pron.pairs;
    pane.innerHTML = `<label class="small muted">Chọn nhóm âm: <select class="inline" id="grp">${groups.map((g, i) => `<option value="${i}">${esc(g.focus)}</option>`).join("")}<option value="all">Tất cả</option></select></label><div id="game"></div>`;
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
          game.innerHTML = `<div class="qcard result"><div class="score">${score}/${rounds.length}</div><p class="muted">Nghe đúng ${score} lần.</p><button class="btn" id="re">Chơi lại</button></div>`;
          $("#re").onclick = () => run(gv); return;
        }
        const pair = shuffle(rounds[i]); const target = pair[Math.floor(Math.random() * 2)];
        game.innerHTML = `<div class="qcard" style="margin-top:14px;text-align:center">
          <div class="qhead"><span>${i + 1}/${rounds.length}</span><span>Điểm: ${score}</span></div>
          <p>Bấm nghe, rồi chọn từ bạn nghe được.</p>
          <button class="btn" id="play">🔊 Nghe</button> <button class="btn ghost" id="slow">🐢 Nghe chậm</button>
          <div class="pair-btns">${pair.map((w) => `<button class="opt" data-w="${esc(w)}">${esc(w)}</button>`).join("")}</div>
          <div id="fb"></div></div>`;
        $("#play").onclick = () => say(target); $("#slow").onclick = () => say(target, 0.6);
        setTimeout(() => say(target), 250);
        game.querySelectorAll(".opt").forEach((b) => b.onclick = () => {
          const ok = b.dataset.w === target; if (ok) score++;
          game.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (x.dataset.w === target) x.classList.add("correct"); });
          if (!ok) b.classList.add("wrong");
          $("#fb").innerHTML = `<div class="row" style="justify-content:center;margin-top:8px">${pair.map((w) => `<button class="btn ghost small" data-say="${esc(w)}">🔊 ${esc(w)}</button>`).join("")}<button class="btn small" id="nx">Tiếp →</button></div>`;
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
        pane.innerHTML = `<div class="qcard result"><div class="score">${score}/${list.length}</div><p class="muted">Chọn đúng trọng âm ${score} từ.</p><button class="btn" id="re">Làm lại</button></div>`;
        $("#re").onclick = () => stressGame(pane); return;
      }
      const [word, k] = list[i], syl = D.pron.stressSyl[word];
      pane.innerHTML = `<div class="qcard" style="text-align:center">
        <div class="qhead"><span>${i + 1}/${list.length}</span><span>Điểm: ${score}</span></div>
        <p>Âm tiết nào được nhấn trong từ <b>${esc(word)}</b>?</p>
        <div class="syls">${syl.map((s, j) => `<button class="syl" data-j="${j}">${esc(s)}</button>`).join("")}</div>
        <div id="fb"></div></div>`;
      pane.querySelectorAll(".syl").forEach((b) => b.onclick = () => {
        const ok = +b.dataset.j === k; if (ok) score++;
        pane.querySelectorAll(".syl").forEach((x) => { x.disabled = true; if (+x.dataset.j === k) x.classList.add("correct"); });
        if (!ok) b.classList.add("wrong");
        const shown = syl.map((s, j) => (j === k ? s.toUpperCase() : s)).join("-");
        $("#fb").innerHTML = `<p><b>${esc(shown)}</b></p><div class="row" style="justify-content:center">${speakBtn(word)}<button class="btn small" id="nx">Tiếp →</button></div>`;
        say(word);
        $("#nx").onclick = () => { i++; next(); };
      });
    }
    next();
  }

  function readAloud(pane) {
    const ps = D.pron.passages;
    pane.innerHTML = srNotice + `<label class="small muted">Chọn đoạn văn: <select class="inline" id="psel">${ps.map((p, i) => `<option value="${i}">${esc(p.title)} · ${esc(p.focus)}</option>`).join("")}</select></label><div id="rd"></div>`;
    const sel = $("#psel"); sel.onchange = () => draw(+sel.value); draw(0);
    function draw(pi) {
      const p = ps[pi]; const toks = p.text.split(/\s+/);
      const rd = $("#rd");
      rd.innerHTML = `<p class="muted small" style="margin-top:12px">1) Nghe mẫu · 2) Bấm <b>Đọc</b> và đọc to cả đoạn · 3) Từ <span style="background:var(--ok-soft)">xanh</span> là máy nghe đúng, từ <span style="background:var(--bad-soft)">đỏ</span> cần luyện lại.</p>
        <div class="passage" id="pass">${toks.map((t, i) => `<span class="wd" data-i="${i}">${esc(t)}</span>`).join(" ")}</div>
        <div class="row" style="margin-top:12px"><button class="btn ghost" id="lis">🔊 Nghe mẫu</button><button class="btn ghost" id="slw">🐢 Chậm</button><span class="spacer"></span><button class="btn" id="rec">🎤 Đọc</button></div>
        <div id="res"></div>`;
      $("#lis").onclick = () => say(p.text); $("#slw").onclick = () => say(p.text, 0.65);
      rd.querySelectorAll(".wd").forEach((w) => w.onclick = () => say(w.textContent.replace(/[^\w'-]/g, "")));
      let rec = null;
      $("#rec").onclick = () => {
        const btn = $("#rec");
        if (rec) { rec.stop(); return; }
        if (!SR) { alertBox("Trình duyệt này chưa hỗ trợ nhận diện giọng nói. Hãy dùng Chrome."); return; }
        if ("speechSynthesis" in window) speechSynthesis.cancel();
        btn.innerHTML = '<span class="rec-dot"></span> Dừng';
        $("#res").innerHTML = '<div class="transcript" id="tr">Đang nghe…</div>';
        rec = listen((txt) => { const tr = $("#tr"); if (tr) tr.textContent = txt; mark(txt, false); }, (finalText) => {
          rec = null; btn.innerHTML = "🎤 Đọc lại"; markToday();
          const pct = mark(finalText, true);
          S.best["read-" + pi] = Math.max(S.best["read-" + pi] || 0, pct); save();
          const missed = [...rd.querySelectorAll(".wd.miss")].map((w) => w.textContent.replace(/[^\w'-]/g, ""));
          $("#res").innerHTML = `<div class="out-card"><h3>${pct}% từ được nhận đúng</h3>
            <p class="small muted">Máy nghe được: “${esc(finalText || "…")}”</p>
            ${missed.length ? `<p class="small">Từ cần luyện lại (bấm để nghe):</p><div>${[...new Set(missed)].map((w) => `<button class="btn ghost small" data-say="${esc(w)}" style="margin:3px">${esc(w)}</button>`).join("")}</div>` : "<p>Tuyệt vời, máy nghe đúng tất cả các từ! 🎉</p>"}
            <p class="small muted">Lưu ý: máy chấm theo nhận diện giọng nói nên chỉ để tham khảo. Hãy chú ý âm cuối của các từ màu đỏ.</p></div>`;
        });
        if (!rec) { btn.innerHTML = "🎤 Đọc"; alertBox("Không bật được micro."); }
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
    const sources = [["all", "Tất cả các bài"], ...D.units.map((u) => [u.id, `Unit ${u.num}: ${u.title}`]), ["grammar", "Gerunds & to-infinitives"], ["vocab", "Ôn từ vựng tổng hợp"]];
    app.innerHTML = `<div class="kicker">Test</div><div class="page-head"><h1>Kiểm tra</h1><span class="en">bài test tổng hợp</span></div>
      <p class="muted">Câu hỏi trộn ngẫu nhiên, có giải thích sau mỗi câu. Điểm cao nhất được lưu lại.</p>
      <div class="row" style="margin:14px 0">
        <select class="inline" id="src">${sources.map(([k, l]) => `<option value="${k}">${esc(l)}</option>`).join("")}</select>
        <select class="inline" id="len"><option value="10">10 câu</option><option value="20">20 câu</option><option value="40">40 câu</option></select>
        <button class="btn" id="go">Bắt đầu</button>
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
    if (b.length) $("#bests").innerHTML = `<h3>Điểm cao nhất</h3>${b.map(([k, v]) => `<div class="small">${esc((sources.find((s) => "test-" + s[0] === k) || [0, k])[1])}: <b>${v}%</b></div>`).join("")}`;
  }

  /* ---------- settings ---------- */
  const dlg = $("#settings");
  $("#settingsBtn").onclick = () => { loadVoices(); $("#rateRange").value = S.rate; $("#rateVal").textContent = S.rate; if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", ""); };
  $("#voiceSel").onchange = (e) => { S.voice = e.target.value; save(); };
  $("#rateRange").oninput = (e) => { S.rate = +e.target.value; $("#rateVal").textContent = S.rate; save(); };
  $("#testVoice").onclick = () => say("Hello! Welcome to our office. Did you have a good trip?");
  $("#resetBtn").onclick = () => {
    if (confirm("Xoá toàn bộ tiến độ đã lưu trên máy này?")) { S = { known: {}, best: {}, days: [], voice: S.voice, rate: S.rate }; save(); dlg.close && dlg.close(); router(); }
  };

  router();
})();
