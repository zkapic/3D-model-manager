import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyC9scYpT5xI8EcaEB_u4LQyeDNWYl6zQY8",
  authDomain: "ncll-5356c.firebaseapp.com",
  projectId: "ncll-5356c",
  storageBucket: "ncll-5356c.firebasestorage.app",
  messagingSenderId: "396896714297",
  appId: "1:396896714297:web:5b6a03b02ae21c512e17e8",
  measurementId: "G-XF3F4CL7L3",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
