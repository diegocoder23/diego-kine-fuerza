// Conexión con Firebase (inicio de sesión + base de datos).
// La app solo usa estas funciones, así es fácil de mantener.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword,
  sendEmailVerification, sendPasswordResetEmail, signOut, setPersistence, browserLocalPersistence
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  getFirestore, collection, doc, onSnapshot, getDoc, setDoc, deleteDoc, writeBatch
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {
  getStorage, ref as sRef, uploadBytesResumable, getDownloadURL, deleteObject
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

export function init(cfg){
  const app = initializeApp(cfg);
  const auth = getAuth(app);
  auth.languageCode = "es";
  setPersistence(auth, browserLocalPersistence).catch(()=>{});
  const db = getFirestore(app);
  const ref = p => doc(db, ...p.split("/"));
  const pack = d => ({ id: d.id, ...d.data() });
  let storage = null;
  const st = () => storage || (storage = getStorage(app));

  return {
    auth: {
      onChange: cb => onAuthStateChanged(auth, cb),
      user: () => auth.currentUser,
      signIn: (e, p) => signInWithEmailAndPassword(auth, e, p),
      signUp: async (e, p) => { const c = await createUserWithEmailAndPassword(auth, e, p); await sendEmailVerification(c.user); return c; },
      sendVerify: () => sendEmailVerification(auth.currentUser),
      reset: e => sendPasswordResetEmail(auth, e),
      // Recarga el usuario y renueva el token para que "correo verificado" se aplique en el servidor
      refresh: async () => { await auth.currentUser.reload(); await auth.currentUser.getIdToken(true); return auth.currentUser; },
      signOut: () => signOut(auth)
    },
    db: {
      watch: (col, cb, err) => onSnapshot(collection(db, col), s => cb(s.docs.map(pack), s.metadata.fromCache), err),
      watchDoc: (p, cb, err) => onSnapshot(ref(p), s => cb(s.exists() ? s.data() : null, s.metadata.fromCache), err),
      get: async p => { const s = await getDoc(ref(p)); return s.exists() ? s.data() : null; },
      set: (p, data) => setDoc(ref(p), data),
      add: (col, data) => setDoc(doc(collection(db, col)), data),
      del: p => deleteDoc(ref(p)),
      batchSet: async (items) => { const b = writeBatch(db); items.forEach(([p, d]) => b.set(ref(p), d)); await b.commit(); }
    },
    files: {
      // Sube un archivo mostrando el progreso (0 a 1). Devuelve {path, url}; .cancel() la detiene.
      upload: (path, file, onProgress) => {
        const task = uploadBytesResumable(sRef(st(), path), file, { contentType: file.type || "video/mp4", cacheControl: "public, max-age=31536000" });
        const p = new Promise((resolve, reject) => task.on("state_changed",
          s => onProgress && onProgress(s.totalBytes ? s.bytesTransferred / s.totalBytes : 0),
          reject,
          async () => resolve({ path, url: await getDownloadURL(task.snapshot.ref) })));
        p.cancel = () => task.cancel();
        return p;
      },
      remove: path => deleteObject(sRef(st(), path))
    }
  };
}
