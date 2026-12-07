// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCQ0A37btqhz03Zeek-eGosvjL6rXy51I4",
  authDomain: "prestamo-equipos-lab.firebaseapp.com",
  projectId: "prestamo-equipos-lab",
  storageBucket: "prestamo-equipos-lab.firebasestorage.app",
  messagingSenderId: "705319830195",
  appId: "1:705319830195:web:cef96bc28dd6367259e6c6",
  measurementId: "G-LNBZBVPXPS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);
