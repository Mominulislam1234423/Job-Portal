// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBIypndLKn37wbqQ7gcstUPf1cMNNUBsjk",
  authDomain: "job-portal-bc627.firebaseapp.com",
  projectId: "job-portal-bc627",
  storageBucket: "job-portal-bc627.firebasestorage.app",
  messagingSenderId: "445049886919",
  appId: "1:445049886919:web:82ec5606349dd86e2886e2",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

