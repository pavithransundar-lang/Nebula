import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCzWUazYA-qJz1R3RPR_5t-oG45SWhDlCQ",
  authDomain: "zhe-yi-s-homework-tracker.firebaseapp.com",
  projectId: "zhe-yi-s-homework-tracker",
  storageBucket: "zhe-yi-s-homework-tracker.firebasestorage.app",
  messagingSenderId: "107788905978",
  appId: "1:107788905978:web:d023187ca8b471b8664843",
  measurementId: "G-932F276YZV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firestore
export const db = getFirestore(app);
