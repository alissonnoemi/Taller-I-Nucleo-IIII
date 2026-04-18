// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBDkN1oOurwmnnh0hh1CTtzIFpb8-Xo73E",
    authDomain: "nucleo-iv.firebaseapp.com",
    databaseURL: "https://nucleo-iv-default-rtdb.firebaseio.com",
    projectId: "nucleo-iv",
    storageBucket: "nucleo-iv.firebasestorage.app",
    messagingSenderId: "353581696045",
    appId: "1:353581696045:web:675e7851ce6f1ab90aa4a4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
