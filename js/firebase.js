// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAwr68ekHFgGQJhVNOKNZ25ElRU9I4caHo",
  authDomain: "collab-2003c.firebaseapp.com",
  databaseURL: "https://collab-2003c-default-rtdb.firebaseio.com",
  projectId: "collab-2003c",
  storageBucket: "collab-2003c.firebasestorage.app",
  messagingSenderId: "757592470950",
  appId: "1:757592470950:web:18277906e1cfe3539acb67",
  measurementId: "G-H8F955X5D0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const provider = new GoogleAuthProvider();
const auth = getAuth();

export {provider, auth};
