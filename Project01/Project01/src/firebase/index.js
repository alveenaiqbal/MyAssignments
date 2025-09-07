// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCTihTYfHfmKsqGOIQafhCFjYfUkFPLxag",
  authDomain: "project01-f8a31.firebaseapp.com",
  projectId: "project01-f8a31",
  databaseURL: "https://project01-f8a31-default-rtdb.firebaseio.com/",
  storageBucket: "project01-f8a31.firebasestorage.app",
  messagingSenderId: "420399633475",
  appId: "1:420399633475:web:757d4bc2277af21dfef0f6",
  measurementId: "G-5T8Z20XP9F"
};

// Initialize Firebase
const config = initializeApp(firebaseConfig);

const database= getDatabase(config)
const auth= getAuth(config)

export {config , database , auth}