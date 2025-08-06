import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: "babylon-db2a9",
  storageBucket: "babylon-db2a9.firebasestorage.app",
  messagingSenderId: "776412603978",
  appId: "1:776412603978:web:105af75c7ae3cfd33da8b3",
  measurementId: "G-12MNB16ZXK",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
