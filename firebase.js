import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCbuRBP5iG_U7IRIh4-Z9Jr4JnQpU2S4Iw",
  authDomain: "seismic-warning-system.firebaseapp.com",
  projectId: "seismic-warning-system",
  storageBucket: "seismic-warning-system.firebasestorage.app",
  messagingSenderId: "321563831885",
  appId: "1:321563831885:web:9d9f7ef98351a1d05bf604"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db, collection, addDoc, getDocs };