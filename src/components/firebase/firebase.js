// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAMea8pze1u68pVTKlEryuxSK3CE6cQPXQ",
  authDomain: "chat-app-8b01f.firebaseapp.com",
  projectId: "chat-app-8b01f",
  storageBucket: "chat-app-8b01f.firebasestorage.app",
  messagingSenderId: "15240859607",
  appId: "1:15240859607:web:bc9c1136f3c65047bd4592",
  measurementId: "G-9DG0MET9SG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);