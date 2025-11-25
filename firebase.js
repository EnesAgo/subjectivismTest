import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration
// You can either use environment variables or hardcode your config here
const firebaseConfig = {
  apiKey: "AIzaSyC9XOMmKD90qNpgX0cbEL39-Zv5fDU816M",
  authDomain: "burgermenu-dcc6c.firebaseapp.com",
  projectId: "burgermenu-dcc6c",
  storageBucket: "burgermenu-dcc6c.firebasestorage.app",
  messagingSenderId: "946353567619",
  appId: "1:946353567619:web:98e3acda8fb735d68568b6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };

