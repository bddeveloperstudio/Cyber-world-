import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";
import {
  getFirestore,
  collection,
  doc,
  getDoc,
  onSnapshot,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAdTD71JcI4DE3WiOOdGtTeN95ExZvP-cM",
  authDomain: "bd-coding-king.firebaseapp.com",
  projectId: "bd-coding-king",
  storageBucket: "bd-coding-king.firebasestorage.app",
  messagingSenderId: "344174201046",
  appId: "1:344174201046:web:09de7539323ad601186177",
  measurementId: "G-QF2BVYW0CW"
};

export const app = initializeApp(firebaseConfig);
export const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;
export const db = getFirestore(app);

export { collection, doc, getDoc, onSnapshot, query, orderBy };