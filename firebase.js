import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, doc, setDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Configurazione Firebase (sostituisci con la tua)
const firebaseConfig = {
  apiKey: "AIzaSyDzjz9djorjfNxPDoV8FapHC9S9vZEGMuc",
  authDomain: "giri-pescheria.firebaseapp.com",
  projectId: "giri-pescheria",
  storageBucket: "giri-pescheria.appspot.com",
  messagingSenderId: "695272004145",
  appId: "1:695272004145:web:39f576a52935d70d7c5310"
};

// Inizializza Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Funzione per importare prodotti da file
export async function importProductsFromFile(products) {
  let count = 0;
  for (const p of products) {
    if (!p.codice) continue;
    const ref = doc(collection(db, "products"), p.codice.toString());
    await setDoc(ref, {
      codice: p.codice,
      nome: p.nome || "",
      famiglia: p.famiglia || "",
      udm: p.udm || "kg"
    });
    count++;
  }
  return count;
}
