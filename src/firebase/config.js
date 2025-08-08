import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth'
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBDkr4sUsIUZ1ubVANa0KRKWcsGVZwzQyA",
  authDomain: "kdrv-project.firebaseapp.com",
  projectId: "kdrv-project",
  storageBucket: "kdrv-project.firebasestorage.com",
  messagingSenderId: "806784511202",
  appId: "1:806784511202:web:549cbfe6aad164577302bb"
};

// initialize Firebase
const app = initializeApp(firebaseConfig);

// auth
export const auth = getAuth();
export const db = getFirestore(app);