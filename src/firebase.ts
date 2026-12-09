import { getFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyByTRF9pIvVxphpCh4WJ8PkqQKBF-amZ54",
  authDomain: "beverageshop-4318f.firebaseapp.com",
  projectId: "beverageshop-4318f",
  storageBucket: "beverageshop-4318f.firebasestorage.app",
  messagingSenderId: "194780641555",
  appId: "1:194780641555:web:834fcbfee081d5f92242e6"
};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export default db;
