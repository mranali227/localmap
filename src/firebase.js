// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAnalytics } from "firebase/analytics";

// ✅ Firebase configuration (your project credentials)
const firebaseConfig = {
  apiKey: "AIzaSyAEidj_TAnfENUH6msQk8f7r782WQmU3gU",
  authDomain: "localmap-227de.firebaseapp.com",
  projectId: "localmap-227de",
  storageBucket: "localmap-227de.appspot.com", // ✅ corrected
  messagingSenderId: "551796398045",
  appId: "1:551796398045:web:84c474cbfc722dda574834",
  measurementId: "G-7Z8TJEYM51",
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Firebase services
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getFirestore(app);
const storage = getStorage(app);
const analytics = getAnalytics(app);

// ✅ Export everything in one place
export { app, auth, provider, db, storage, analytics };
