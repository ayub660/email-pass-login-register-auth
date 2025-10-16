// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// Danger-- Do Not share COnfig In Public
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA6Cdmu5OpoxLVct5QW9Wi-KW-yaoHDvC8",
  authDomain: "email-password-auth-37cbe.firebaseapp.com",
  projectId: "email-password-auth-37cbe",
  storageBucket: "email-password-auth-37cbe.firebasestorage.app",
  messagingSenderId: "442355407161",
  appId: "1:442355407161:web:f774b1b797444c2a9f70e8"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);