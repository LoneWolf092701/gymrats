// src/services/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBrjYFAD5cOvKYb9sHfpScpEY7l_bMPXLA",
  authDomain: "gymrats-092701.firebaseapp.com",
  projectId: "gymrats-092701",
  storageBucket: "gymrats-092701.firebasestorage.app",
  messagingSenderId: "420108254018",
  appId: "1:420108254018:web:253519ce36314e34e6a6db",
  measurementId: "G-SV29MG5XRM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const analytics = getAnalytics(app);

export { db, analytics };