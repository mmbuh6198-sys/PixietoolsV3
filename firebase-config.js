import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCa06irpUI5QSC9mkxGX60kSaL0Kw6UUxc",
  authDomain: "pixietools-975d7.firebaseapp.com",
  projectId: "pixietools-975d7",
  storageBucket: "pixietools-975d7.firebasestorage.app",
  messagingSenderId: "522856680182",
  appId: "1:522856680182:web:59a8138c9c4156177c3ad7",
  measurementId: "G-YDL3DYMY9X"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
