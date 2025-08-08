// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  
  apiKey: "AIzaSyAxonezBlD55bGrCjKmPtGUyg3iuLp35X4",
  authDomain: "vynox-login.firebaseapp.com",
  projectId: "vynox-login",
  storageBucket: "vynox-login.firebasestorage.app",
  messagingSenderId: "174902392541",
  appId: "1:174902392541:web:ccf56b99e213e5f2b6cd34"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
