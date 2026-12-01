import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Presupuesto from './pages/Presupuesto';
import Servicios from './pages/Servicios';
import Trabajos from './pages/Trabajos';

// El panel y Firebase Auth solo se descargan al entrar a /admin.
const AdminPage = lazy(() => import('./pages/AdminPage'));

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="servicios" element={<Servicios />} />
        <Route path="trabajos" element={<Trabajos />} />
        <Route path="presupuesto" element={<Presupuesto />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route
        path="admin"
        element={
          <Suspense
            fallback={
              <p className="admin__empty" role="status">
                Cargando…
              </p>
            }
          >
            <AdminPage />
          </Suspense>
        }
      />
    </Routes>
  );
}
