import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCgYx-Jk3pdLAx2UUICIEVuN9WSxvPtilk",
  authDomain: "notes-app-5cb60.firebaseapp.com",
  projectId: "notes-app-5cb60",
  storageBucket: "notes-app-5cb60.firebasestorage.app",
  messagingSenderId: "22071137872",
  appId: "1:22071137872:web:de61ae206039a058562355",
  databaseURL: "https://notes-app-5cb60-default-rtdb.firebaseio.com/",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const firestore = getFirestore(app);
