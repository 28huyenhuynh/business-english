// Firebase settings for login and cloud sync.
// This uses the same Firebase project as the Business English site, so you don't need a new one.
// PET progress is stored in separate fields ("pet", "petFeedback") of each users/{uid} doc,
// so the same student account works on both sites and the two sites' data don't mix.
// Set FIREBASE_CONFIG = null to use the site without login (progress stays on each device).
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBWtXbMlpy4DzStgGM-Iae_MYmfuYd3Di8",
  authDomain: "business-english-63962.firebaseapp.com",
  projectId: "business-english-63962",
  storageBucket: "business-english-63962.firebasestorage.app",
  messagingSenderId: "501091304375",
  appId: "1:501091304375:web:84828b3adb78b1c84b9e32",
};

// Emails that can open the teacher dashboard.
window.ADMIN_EMAILS = ["hnh2806@gmail.com"];

// Optional AI marking for Writing: deploy ai-worker.js (Cloudflare Worker) and paste its URL here,
// for example "https://pet-writing.yourname.workers.dev". Leave "" to use only the free automatic checks.
window.AI_FEEDBACK_URL = "";
