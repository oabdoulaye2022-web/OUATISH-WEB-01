import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs, deleteDoc, doc, updateDoc, query, orderBy, Timestamp } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyALsUABnvYt46C5r0qWPqI68pzB4yzrZdw",
  authDomain: "graphic-enigma-q07pf.firebaseapp.com",
  projectId: "graphic-enigma-q07pf",
  storageBucket: "graphic-enigma-q07pf.firebasestorage.app",
  messagingSenderId: "434108943670",
  appId: "1:434108943670:web:bd25c9b9d710c00ef73797"
};

const app = initializeApp(firebaseConfig);

// Initialize Firestore with the custom databaseId using standard getFirestore
export const db = getFirestore(app, "ai-studio-ouattishtraining-78d18727-99e7-4815-94c7-fe9da64054ed");

export { collection, addDoc, getDocs, deleteDoc, doc, updateDoc, query, orderBy, Timestamp };
