// Shared Firebase Module for BD developer.com (Main Site + Admin Repo)
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";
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
  collection,
  query,
  where,
  getDocs,
  addDoc,
  orderBy,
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
const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;
const auth = getAuth(app);
const db = getFirestore(app);

function normalizeAuthEmail(idOrEmail) {
  const clean = idOrEmail.trim().toLowerCase();
  if (clean.includes("@")) return clean;
  return `${clean.replace(/[^a-z0-9._-]/g, "")}@cyberworld.bddev`;
}

// 1. Register / Login -> assigns Code Name (lu 581 / team 4#2#)
export async function enterCyberWorld({ idOrEmail, password, path, lang, codeName }) {
  const authEmail = normalizeAuthEmail(idOrEmail);
  let cred;

  try {
    cred = await signInWithEmailAndPassword(auth, authEmail, password);
  } catch (err) {
    if (err.code === "auth/user-not-found" || err.code === "auth/invalid-credential") {
      cred = await createUserWithEmailAndPassword(auth, authEmail, password);
    } else {
      throw err;
    }
  }

  const uid = cred.user.uid;
  const userRef = doc(db, "cyber_users", uid);
  const snap = await getDoc(userRef);

  if (!snap.exists()) {
    const profile = {
      uid,
      codeName,
      path,
      lang,
      level: 1,
      completedPaths: [],
      unlockedAdvance: false,
      createdAt: serverTimestamp()
    };
    await setDoc(userRef, profile);
    return profile;
  }

  return snap.data();
}

export function watchAuthUser(callback) {
  return onAuthStateChanged(auth, async (user) => {
    if (!user) return callback(null);
    const snap = await getDoc(doc(db, "cyber_users", user.uid));
    callback(snap.exists() ? snap.data() : { uid: user.uid });
  });
}

export async function logoutCyberWorld() {
  await signOut(auth);
}

// 2. Update user level or advance unlock status
export async function updateUserProgress(uid, updates) {
  await updateDoc(doc(db, "cyber_users", uid), updates);
}

// 3. Admin search user by Code Name
export async function findUserByCodeName(codeName) {
  const q = query(collection(db, "cyber_users"), where("codeName", "==", codeName.trim()));
  const snap = await getDocs(q);
  if (snap.empty) return null;
  return snap.docs[0].data();
}

// 4. Admin: Get all users & total count in Cyber World
export async function loadAllCyberUsers() {
  const snap = await getDocs(collection(db, "cyber_users"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

// 5. Gateway, Payment & Ad Link/Code sync (system_config/gateway)
const gatewayDocRef = doc(db, "system_config", "gateway");

export async function saveGatewayConfig(configData) {
  await setDoc(gatewayDocRef, { ...configData, updatedAt: serverTimestamp() }, { merge: true });
}

export async function loadGatewayConfig() {
  const snap = await getDoc(gatewayDocRef);
  return snap.exists()
    ? snap.data()
    : {
        paymentEnabled: true,
        activeGateway: "Bank Transfer",
        accounts: [],
        adUrl: "",
        adCode: ""
      };
}

export function watchGatewayConfig(callback) {
  return onSnapshot(gatewayDocRef, (snap) => {
    if (snap.exists()) callback(snap.data());
  });
}

// 6. Admin Security PIN Config (system_config/admin_security)
const adminSecurityDocRef = doc(db, "system_config", "admin_security");
const LOCAL_PIN_KEY = "bddev_admin_pin_v1";

export async function loadAdminPin() {
  try {
    const snap = await getDoc(adminSecurityDocRef);
    if (snap.exists() && snap.data().pin) {
      localStorage.setItem(LOCAL_PIN_KEY, snap.data().pin);
      return snap.data().pin;
    }
  } catch (err) {
    console.warn("Firestore PIN read fallback:", err.message);
  }
  return localStorage.getItem(LOCAL_PIN_KEY) || "2026";
}

export async function saveAdminPin(newPin) {
  const cleanPin = String(newPin).trim();
  localStorage.setItem(LOCAL_PIN_KEY, cleanPin);
  await setDoc(
    adminSecurityDocRef,
    { pin: cleanPin, updatedAt: serverTimestamp() },
    { merge: true }
  );
}

// 7. Community Code/Project Posts (Text/Code only)
export async function publishCodePost(postData) {
  await addDoc(collection(db, "cyber_posts"), {
    ...postData,
    createdAt: serverTimestamp()
  });
}

export function watchCodePosts(callback) {
  const q = query(collection(db, "cyber_posts"), orderBy("createdAt", "desc"));
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
  });
}

// 8. Text-only Messages between Code Names
export async function sendCyberMessage(msgData) {
  await addDoc(collection(db, "cyber_messages"), {
    ...msgData,
    createdAt: serverTimestamp()
  });
}

export function watchCyberMessages(callback) {
  const q = query(collection(db, "cyber_messages"), orderBy("createdAt", "asc"));
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
  });
}

export { app, auth, db, analytics };