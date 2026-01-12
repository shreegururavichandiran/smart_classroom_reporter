import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDl_clsXCCSIPP5LORDdpLajDSgmijKRZA",
  authDomain: "smart-classroom-reporter.firebaseapp.com",
  projectId: "smart-classroom-reporter",
  storageBucket: "smart-classroom-reporter.firebasestorage.app",
  messagingSenderId: "745577716404",
  appId: "1:745577716404:web:3adc327ca9ce1cc16895e1"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
