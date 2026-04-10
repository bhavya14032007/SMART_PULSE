import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBAS6bp8URxzQg1vV2oywk8CIYTh7LcC9o",
  authDomain: "supply-pulse-4b8a3.firebaseapp.com",
  projectId: "supply-pulse-4b8a3",
  storageBucket: "supply-pulse-4b8a3.firebasestorage.app",
  messagingSenderId: "1092673958133",
  appId: "1:1092673958133:web:df8f7ab1fcb181705615bc",
  measurementId: "G-8TYJHKM9MC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const db = getFirestore(app);
export const auth = getAuth(app);

export default app;
