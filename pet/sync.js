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
    plan: st.plan || {}, writing: st.writing || {}, speak: st.speak || {}, attempts: st.attempts || {}, drafts: st.drafts || {}, wdraft: st.wdraft || {}, wbak: st.wbak || {}, notes: st.notes || {}, fbSeen: st.fbSeen || {}, autoFb: st.autoFb || {}, planMode: st.planMode || "", examDate: st.examDate || "", start: st.start || "",
  });

  const Cloud = {
    user: null,
    status: "",
    feedback: {},
    signIn: (email, pw) => A.signInWithEmailAndPassword(auth, email, pw),
    signOut: () => A.signOut(auth),
    queueSave(state) {
      if (!Cloud.user) return;
      clearTimeout(timer);
      timer = setTimeout(() => Cloud.saveNow(state), 1500);
    },
    async refreshFeedback() {
      if (!Cloud.user) return;
      try { const snap = await F.getDoc(F.doc(db, COL, Cloud.user.uid)); if (snap.exists()) { const nf = snap.data().petFeedback || {}; if (JSON.stringify(nf) !== JSON.stringify(Cloud.feedback)) { Cloud.feedback = nf; window.App.onFeedback && window.App.onFeedback(); } } } catch (e) { /* ignore */ }
    },
    async saveNow(state) {
      if (!Cloud.user) return;
      try {
        await F.setDoc(F.doc(db, COL, Cloud.user.uid), {
          email: Cloud.user.email,
          pet: JSON.stringify(pack(state)),
          petUpdatedAt: Date.now(),
        }, { merge: true });
        Cloud.status = "Saved to your account.";
      } catch (e) {
        Cloud.status = "Could not save to your account (" + (e.code || e.message) + "). Progress is kept on this device.";
        console.warn(e);
      }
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
      try {
        const snap = await F.getDoc(F.doc(db, COL, user.uid));
        if (snap.exists()) {
          let remote = {};
          try { remote = JSON.parse(snap.data().pet || "{}"); } catch (e) { /* ignore */ }
          Cloud.feedback = snap.data().petFeedback || {};
          window.App.applyRemote(remote);
        }
        await Cloud.saveNow(window.App.getState());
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
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") { Cloud.refreshFeedback(); window.App.onLogin && window.App.onLogin(); } });
} else {
  window.Cloud = null;
}
