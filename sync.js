// Login + cloud sync with Firebase (Auth + Firestore).
const cfg = window.FIREBASE_CONFIG;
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
    // Firebase could not load (offline or blocked): keep working on this device only.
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

  const pack = (st) => ({ known: st.known || {}, best: st.best || {}, days: st.days || [], log: st.log || [], att: st.att || [], cur: st.cur || {}, notes: st.notes || [], watched: st.watched || {} });

  const Cloud = {
    user: null,
    status: "",
    signIn: (email, pw) => A.signInWithEmailAndPassword(auth, email, pw),
    signOut: () => A.signOut(auth),
    queueSave(state) {
      if (!Cloud.user) return;
      clearTimeout(timer);
      timer = setTimeout(() => Cloud.saveNow(state), 1500);
    },
    async saveNow(state) {
      if (!Cloud.user) return;
      try {
        await F.setDoc(F.doc(db, "users", Cloud.user.uid), {
          email: Cloud.user.email,
          state: JSON.stringify(pack(state)),
          updatedAt: Date.now(),
        }, { merge: true });
        Cloud.status = "Saved to your account.";
      } catch (e) {
        Cloud.status = "Could not save to your account (" + (e.code || e.message) + "). Progress is kept on this device.";
        console.warn(e);
      }
    },
    async saveRecording(meta, b64, mime) {
      const uid = Cloud.user.uid;
      const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      const m = { kind: meta.kind, unit: meta.unit || "", passage: meta.passage ?? null, prompt: meta.prompt || "", transcript: meta.transcript || "",
        secs: meta.secs || 0, score: meta.score ?? null, mime, t: Date.now() };
      await F.setDoc(F.doc(db, "users", uid, "recordingAudio", id), { data: b64, mime });
      await F.setDoc(F.doc(db, "users", uid, "recordings", id), m);
      return id;
    },
    async listRecordings(uid) {
      uid = uid || Cloud.user.uid;
      const snap = await F.getDocs(F.query(F.collection(db, "users", uid, "recordings"), F.orderBy("t", "desc"), F.limit(40)));
      return snap.docs.map((d) => Object.assign({ id: d.id }, d.data()));
    },
    async getAudio(uid, id) {
      const d = await F.getDoc(F.doc(db, "users", uid, "recordingAudio", id));
      if (!d.exists()) throw new Error("missing");
      return d.data();
    },
    async deleteRecording(id) {
      const uid = Cloud.user.uid;
      await F.deleteDoc(F.doc(db, "users", uid, "recordings", id));
      await F.deleteDoc(F.doc(db, "users", uid, "recordingAudio", id));
    },
    async listUsers() {
      const snap = await F.getDocs(F.collection(db, "users"));
      return snap.docs.map((d) => {
        const x = d.data(); let state = {};
        try { state = JSON.parse(x.state || "{}"); } catch (e) { /* ignore */ }
        return { uid: d.id, email: x.email, updatedAt: x.updatedAt, state };
      }).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    },
  };
  window.Cloud = Cloud;

  A.onAuthStateChanged(auth, async (user) => {
    Cloud.user = user;
    if (user) {
      try {
        const snap = await F.getDoc(F.doc(db, "users", user.uid));
        if (snap.exists()) {
          let remote = {};
          try { remote = JSON.parse(snap.data().state || "{}"); } catch (e) { /* ignore */ }
          window.App.applyRemote(remote);
        }
        await Cloud.saveNow(window.App.getState());
      } catch (e) {
        Cloud.status = "Could not load your saved progress (" + (e.code || e.message) + ").";
        console.warn(e);
      }
    }
    window.App.rerender();
  });
} else {
  window.Cloud = null;
}
