// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
import {getAuth,GoogleAuthProvider} from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "loginproject-5764d.firebaseapp.com",
  projectId: "loginproject-5764d",
  storageBucket: "loginproject-5764d.firebasestorage.app",
  messagingSenderId: "370601110012",
  appId: "1:370601110012:web:48ef1459df86cd9bdf2a79"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth=getAuth(app)
const provider=new GoogleAuthProvider()


export{auth,provider}