import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
// import { getAnalytics } from 'firebase/analytics'; // Uncomment if you want to use Analytics

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAVi3eUeQyBVog_CGEvK_OwO41-QxklwZc",
  authDomain: "stkpush-cff51.firebaseapp.com",
  databaseURL: "https://stkpush-cff51-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "stkpush-cff51",
  storageBucket: "stkpush-cff51.firebasestorage.app",
  messagingSenderId: "567137630101",
  appId: "1:567137630101:web:787ece10c34a88d031289c",
  measurementId: "G-54YHJJH4BH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

// Initialize Auth (optional, for user authentication)
export const auth = getAuth(app);

// Initialize Analytics (optional)
// export const analytics = getAnalytics(app);
