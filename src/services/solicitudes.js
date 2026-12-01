import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { db, firebaseListo } from '../firebase/config';

const COLECCION = 'solicitudes';

export const ESTADOS = ['nueva', 'contactada', 'cerrada'];

export class FirebaseNoConfigurado extends Error {
  constructor() {
    super('Firebase no está configurado');
    this.name = 'FirebaseNoConfigurado';
  }
}

// Si no hay conexión, Firestore deja la escritura en cola y nunca responde: se corta a los 15 s
// para que la persona pueda usar las alternativas (WhatsApp / mail) en vez de quedar esperando.
const ESPERA_MAXIMA_MS = 15000;

// Guarda un pedido de presupuesto. Los campos coinciden con firestore.rules.
export async function crearSolicitud({ nombre, email, telefono, servicio, plazo, mensaje }) {
  if (!firebaseListo) throw new FirebaseNoConfigurado();

  const guardado = addDoc(collection(db, COLECCION), {
    nombre,
    email,
    telefono,
    servicio,
    plazo,
    mensaje,
    estado: 'nueva',
    origen: 'web',
    creadoEn: serverTimestamp(),
  });
  guardado.catch(() => {}); // evita avisos si falla después del corte

  let timer;
  const limite = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error('Tiempo de espera agotado')), ESPERA_MAXIMA_MS);
  });
  try {
    return await Promise.race([guardado, limite]);
  } finally {
    clearTimeout(timer);
  }
}

// Escucha en tiempo real (solo funciona con la cuenta de administrador).
export function escucharSolicitudes(onData, onError) {
  const q = query(collection(db, COLECCION), orderBy('creadoEn', 'desc'));
  return onSnapshot(
    q,
    (snap) => onData(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError
  );
}

export const cambiarEstado = (id, estado) => updateDoc(doc(db, COLECCION, id), { estado });

export const eliminarSolicitud = (id) => deleteDoc(doc(db, COLECCION, id));
