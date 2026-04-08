// src/lib/firebase.ts
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Ye values teri .env.local file se automatically aa jayengi
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Singleton pattern: Agar app pehle se initialize hai toh wahi use karo, warna naya banao
// Ye Next.js mein bohot zaroori hai error se bachne ke liye
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Authentication aur Database ke instances export kar rahe hain
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };