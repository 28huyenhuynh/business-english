// Login + cloud sync with Firebase (Auth + Firestore).
const cfg = window.FIREBASE_CONFIG;
// PET data lives in extra fields of the same users/{uid} doc as Business English
// ("pet", "petUpdatedAt", "petFeedback"), so no Firestore rule change is needed for login and sync.
const COL = "users";
if (cfg && cfg.apiKey) {
  const V = "10.12.2";
  let mods;
  try {
    mods = await Promise.all([
      import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`),
      import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`),
      import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`),
    ]);
  } catch (e) {
    console.warn("Firebase unavailable", e);
    window.FIREBASE_CONFIG = null; window.Cloud = null; window.App.rerender();
    throw e;
  }
  const [{ initializeApp }, A, F] = mods;
  const fb = initializeApp(cfg);
  const auth = A.getAuth(fb);
  await A.setPersistence(auth, A.browserLocalPersistence);
  const db = F.getFirestore(fb);
  let timer = null;

  const pack = (st) => ({
    known: st.known || {}, best: st.best || {}, raw: st.raw || {}, days: st.days || [], log: st.log || [],
    plan: st.plan || {}, writing: st.writing || {}, speak: st.speak || {}, attempts: st.attempts || {}, drafts: st.drafts || {}, wdraft: st.wdraft || {}, wbak: st.wbak || {}, notes: st.notes || {}, fbSeen: st.fbSeen || {}, autoFb: st.autoFb || {}, dictMiss: st.dictMiss || {}, errs: st.errs || {}, dictLevel: st.dictLevel || "", dictSrc: st.dictSrc || "", planMode: st.planMode || "", examDate: st.examDate || "", start: st.start || "",
  });

  const Cloud = {
    user: null,
    status: "",
    feedback: {},
    signIn: (email, pw) => A.signInWithEmailAndPassword(auth, email, pw),
    pending: false, lastOk: 0, lastErr: "",
    async signOut() {
      clearTimeout(timer); if (Cloud.user) await Cloud.saveNow(window.App.getState());
      await A.signOut(auth); window.App.switchAccount("");
    },
    queueSave(state) {
      if (!Cloud.user) return;
      clearTimeout(timer); Cloud.pending = true; window.App.onSync && window.App.onSync();
      timer = setTimeout(() => Cloud.saveNow(state), 1500);
    },
    // Read the latest copy on the account and keep newer work from other devices.
    async pull() {
      if (!Cloud.user) return;
      try { const snap = await F.getDoc(F.doc(db, COL, Cloud.user.uid)); if (snap.exists()) { let r = {}; try { r = JSON.parse(snap.data().pet || "{}"); } catch (e) { /* ignore */ } window.App.mergeCloud(r); } } catch (e) { /* ignore */ }
    },
    async refreshFeedback() {
      if (!Cloud.user) return;
      try { const snap = await F.getDoc(F.doc(db, COL, Cloud.user.uid)); if (snap.exists()) { const nf = snap.data().petFeedback || {}; if (JSON.stringify(nf) !== JSON.stringify(Cloud.feedback)) { Cloud.feedback = nf; window.App.onFeedback && window.App.onFeedback(); } } } catch (e) { /* ignore */ }
    },
    async saveNow() {
      if (!Cloud.user) return;
      clearTimeout(timer); Cloud.pending = true;
      const ref = F.doc(db, COL, Cloud.user.uid);
      try {
        // read, merge and write in one step, so two devices saving at once never wipe each other's work
        await F.runTransaction(db, async (tx) => {
          const snap = await tx.get(ref);
          if (snap.exists()) { let r = {}; try { r = JSON.parse(snap.data().pet || "{}"); } catch (e) { /* ignore */ } window.App.mergeCloud(r); }
          tx.set(ref, { email: Cloud.user.email, pet: JSON.stringify(pack(window.App.getState())), petUpdatedAt: Date.now() }, { merge: true });
        });
        Cloud.status = "Saved to your account."; Cloud.lastOk = Date.now(); Cloud.lastErr = "";
      } catch (e) {
        Cloud.status = "Could not save to your account (" + (e.code || e.message) + "). Progress is kept on this device.";
        Cloud.lastErr = e.code || e.message || "lỗi mạng";
        console.warn(e);
        clearTimeout(timer); timer = setTimeout(() => Cloud.saveNow(), 30000); // try again later
      }
      Cloud.pending = false; window.App.onSync && window.App.onSync();
    },
    async listUsers() {
      const snap = await F.getDocs(F.collection(db, COL));
      return snap.docs.filter((d) => d.data().pet).map((d) => {
        const x = d.data(); let state = {};
        try { state = JSON.parse(x.pet || "{}"); } catch (e) { /* ignore */ }
        return { uid: d.id, email: x.email, updatedAt: x.petUpdatedAt, state, feedback: x.petFeedback || {} };
      }).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    },
    async saveFeedback(uid, key, text) {
      await F.updateDoc(F.doc(db, COL, uid), { ["petFeedback." + key]: { text, t: Date.now() } });
    },
  };
  window.Cloud = Cloud;

  A.onAuthStateChanged(auth, async (user) => {
    Cloud.user = user; Cloud.feedback = {};
    if (user) {
      // data on this device belongs to another account: set it aside instead of mixing it in
      const owner = window.App.owner();
      if (owner && owner !== user.uid) window.App.switchAccount(user.uid); else window.App.setOwner(user.uid);
      try {
        const snap = await F.getDoc(F.doc(db, COL, user.uid));
        if (snap.exists()) {
          let remote = {};
          try { remote = JSON.parse(snap.data().pet || "{}"); } catch (e) { /* ignore */ }
          Cloud.feedback = snap.data().petFeedback || {};
          window.App.applyRemote(remote);
        }
        await Cloud.saveNow();
      } catch (e) {
        Cloud.status = "Could not load your saved progress (" + (e.code || e.message) + ").";
        console.warn(e);
      }
    }
    window.App.rerender();
    if (user && window.App.onLogin) window.App.onLogin();
  });
  // check for new teacher feedback every 2 minutes and when the tab comes back
  setInterval(() => Cloud.refreshFeedback(), 120000);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") { Cloud.pull(); Cloud.refreshFeedback(); window.App.onLogin && window.App.onLogin(); }
    else if (Cloud.pending) Cloud.saveNow(); // leaving the tab: save now instead of waiting
  });
  window.addEventListener("pagehide", () => { if (Cloud.pending) Cloud.saveNow(); });
  window.addEventListener("online", () => { if (Cloud.lastErr || Cloud.pending) Cloud.saveNow(); });
} else {
  window.Cloud = null;
}
