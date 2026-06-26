import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCZLclXiw8ScBCaCAltCUoaoCNM_AXk8b4",
  authDomain: "food-marketplace-ba8f7.firebaseapp.com",
  projectId: "food-marketplace-ba8f7",
  storageBucket: "food-marketplace-ba8f7.firebasestorage.app",
  messagingSenderId: "478198252915",
  appId: "1:478198252915:web:70cc9b57d3ad1e325eb106",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);