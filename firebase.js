
import { initializeApp } from
"https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import { getAuth } from
"https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import { getFirestore } from
"https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAdTD71JcI4DE3WiOOdGtTeN95ExZvP-cM",
  authDomain: "bd-coding-king.firebaseapp.com",
  projectId: "bd-coding-king",
  storageBucket: "bd-coding-king.firebasestorage.app",
  messagingSenderId: "344174201046",
  appId: "1:344174201046:web:3baa82fedd6374e3186177",
  measurementId: "G-2DKQP1611V"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);

export default app;
