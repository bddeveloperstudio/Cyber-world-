import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  updateDoc,
  onSnapshot,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCWUdpBQCJ2rYxadZakRXO3US_p3h2OF04",
  authDomain: "bd-developer-studio.firebaseapp.com",
  projectId: "bd-developer-studio",
  storageBucket: "bd-developer-studio.firebasestorage.app",
  messagingSenderId: "260900785093",
  appId: "1:260900785093:web:c2e009bbdb458d63e019ac",
  measurementId: "G-DEHLRYNSJJ"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const siteControlRef = doc(db, "system_config", "site_control");

function isGmail(v) {
  return /^[a-z0-9._%+-]+@gmail\.com$/i.test(v.trim());
}

export function makeCodeName() {
  const n = Math.floor(100 + Math.random() * 899);
  const a = Math.floor(1 + Math.random() * 9);
  const b = Math.floor(1 + Math.random() * 9);
  return Math.random() > 0.5 ? `lu ${n}` : `team ${a}#${b}#`;
}

export async function loginWithGmail({ email, password, path, lang }) {
  const clean = email.trim().toLowerCase();
  if (!isGmail(clean)) throw new Error("শুধুমাত্র বৈধ @gmail.com দিন");

  let cred;
  try {
    cred = await signInWithEmailAndPassword(auth, clean, password);
  } catch (err) {
    if (err.code === "auth/user-not-found") {
      cred = await createUserWithEmailAndPassword(auth, clean, password);
    } else if (err.code === "auth/invalid-credential" || err.code === "auth/wrong-password") {
      throw new Error("এই Gmail-এর পাসওয়ার্ড ভুল অথবা অ্যাকাউন্ট যাচাই প্রয়োজন।");
    } else if (err.code === "auth/operation-not-allowed") {
      throw new Error("Firebase Console-এ Email/Password লগইন চালু করুন।");
    } else {
      throw err;
    }
  }

  const uid = cred.user.uid;
  const ref = doc(db, "cyber_users", uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) {
    const profile = {
      uid,
      email: clean,
      codeName: makeCodeName(),
      path,
      lang,
      level: 1,
      unlockedAdvance: false,
      usedQuestionIds: [],
      completedMilestones: [],
      completedTasks: [],
      createdAt: serverTimestamp()
    };
    await setDoc(ref, profile);
    return profile;
  }

  return { usedQuestionIds: [], completedMilestones: [], completedTasks: [], ...snap.data() };
}

export function watchAuth(cb) {
  return onAuthStateChanged(auth, async (u) => {
    if (!u) return cb(null);
    const snap = await getDoc(doc(db, "cyber_users", u.uid));
    cb(
      snap.exists()
        ? { usedQuestionIds: [], completedMilestones: [], completedTasks: [], ...snap.data() }
        : { uid: u.uid }
    );
  });
}

export async function logoutUser() {
  await signOut(auth);
}

export async function saveUserState(uid, patch) {
  await updateDoc(doc(db, "cyber_users", uid), patch);
}

export function watchSiteControl(cb) {
  return onSnapshot(siteControlRef, (snap) => {
    cb(
      snap.exists()
        ? {
            quizEnabled: true,
            paymentEnabled: true,
            activeGateway: "Gateway",
            accounts: [],
            adUrl: "",
            menuItems: [
              { key: "home", label: "কমান্ড হোম ও পরীক্ষা", enabled: true },
              { key: "tasks", label: "অ্যাডমিন টাস্ক", enabled: true },
              { key: "zones", label: "জোনসমূহ (১–৫০ লেভেল)", enabled: true },
              { key: "milestone", label: "১০-লেভেল টুলস/প্রজেক্ট", enabled: true },
              { key: "unlock", label: "আনলক গেটওয়ে", enabled: true },
              { key: "plugins", label: "ডাইনামিক ফিচার", enabled: true }
            ],
            tasks: [],
            customQuestions: [],
            pluginFiles: [],
            ...snap.data()
          }
        : {
            quizEnabled: true,
            paymentEnabled: true,
            activeGateway: "Gateway",
            accounts: [],
            adUrl: "",
            menuItems: [
              { key: "home", label: "কমান্ড হোম ও পরীক্ষা", enabled: true },
              { key: "tasks", label: "অ্যাডমিন টাস্ক", enabled: true },
              { key: "zones", label: "জোনসমূহ (১–৫০ লেভেল)", enabled: true },
              { key: "milestone", label: "১০-লেভেল টুলস/প্রজেক্ট", enabled: true },
              { key: "unlock", label: "আনলক গেটওয়ে", enabled: true },
              { key: "plugins", label: "ডাইনামিক ফিচার", enabled: true }
            ],
            tasks: [],
            customQuestions: [],
            pluginFiles: []
          }
    );
  });
}

export { app, auth, db };