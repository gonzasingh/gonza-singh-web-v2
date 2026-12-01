import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { ADMIN_EMAIL, auth, firebaseListo } from '../firebase/config';

const AuthContext = createContext(null);

// Sesión del administrador (Firebase Auth con Google). Solo se carga en la ruta /admin.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [cargando, setCargando] = useState(firebaseListo);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!firebaseListo) return undefined;
    return onAuthStateChanged(auth, (u) => {
      setUser(u);
      setCargando(false);
    });
  }, []);

  const ingresar = useCallback(async () => {
    setError('');
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (e) {
      if (e.code !== 'auth/popup-closed-by-user' && e.code !== 'auth/cancelled-popup-request') {
        setError('No se pudo iniciar sesión. Probá de nuevo.');
      }
    }
  }, []);

  const salir = useCallback(() => signOut(auth), []);

  const value = useMemo(
    () => ({
      user,
      cargando,
      error,
      ingresar,
      salir,
      esAdmin: Boolean(user && user.emailVerified && user.email?.toLowerCase() === ADMIN_EMAIL),
    }),
    [user, cargando, error, ingresar, salir]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>');
  return ctx;
}
