import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

// Initialize Firebase with safety fallback
let app;
let authInstance: any;
let dbInstance: any;

try {
  if (firebaseConfig.apiKey && firebaseConfig.apiKey !== "undefined" && firebaseConfig.apiKey !== "") {
    app = initializeApp(firebaseConfig);
    authInstance = getAuth(app);
    dbInstance = getFirestore(app);
  } else {
    console.warn("Firebase config is missing. Authentication and Database will not work.");
    // Provide dummy mocks if Firebase isn't set up yet so the app doesn't crash
    authInstance = { 
        currentUser: null,
        onAuthStateChanged: (cb: any) => { cb(null); return () => {}; },
        signInWithEmailAndPassword: () => Promise.reject(new Error("No database")),
        createUserWithEmailAndPassword: () => Promise.reject(new Error("No database")),
        signOut: () => Promise.resolve()
    };
    dbInstance = {} as any;
  }
} catch (e) {
  console.error("Firebase init failed:", e);
}

export const auth = authInstance;
export const db = dbInstance;
