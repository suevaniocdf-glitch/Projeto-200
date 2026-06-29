// ⚙️ CONFIGURAÇÃO DO FIREBASE — Projeto 200
// Credenciais oficiais já preenchidas.

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

export const firebaseConfig = {
  apiKey: "AlzaSyC09DOGHICUXsiMe0celJU56jkpk9N78rU",
  authDomain: "projeto-200-89f9a.firebaseapp.com",
  projectId: "projeto-200-89f9a",
  storageBucket: "projeto-200-89f9a.firebasestorage.app",
  messagingSenderId: "637254141369",
  appId: "1:637254141369:web:b57269be8442b10ba32268",
  measurementId: "G-XFLHG9XQ75",
};

// Verdadeiro só quando as credenciais existem.
export const firebaseReady = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

let db = null;
if (firebaseReady) {
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
}

export { db };
