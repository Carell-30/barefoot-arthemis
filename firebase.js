// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDc4iNwAuR9M1FN5Mct3urCCUHGOPSEua4",
  authDomain: "final-project-adv-e0d4d.firebaseapp.com",
  databaseURL: "https://final-project-adv-e0d4d-default-rtdb.firebaseio.com",
  projectId: "final-project-adv-e0d4d",
  storageBucket: "final-project-adv-e0d4d.firebasestorage.app",
  messagingSenderId: "655997336292",
  appId: "1:655997336292:web:2c13db77875a53566c8af1",
  measurementId: "G-BB9KWRTMV4"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { auth, db };

