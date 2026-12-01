import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import ShaderBackground from '../components/ShaderBackground';
import { IconArrow, IconLock, IconMail, IconTrash, IconWhatsApp } from '../components/Icons';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { firebaseListo } from '../firebase/config';
import { usePageTitle } from '../hooks/usePageTitle';
import { ESTADOS, cambiarEstado, eliminarSolicitud, escucharSolicitudes } from '../services/solicitudes';

const FILTROS = ['todas', ...ESTADOS];
const ETIQUETAS = { todas: 'Todas', nueva: 'Nuevas', contactada: 'Contactadas', cerrada: 'Cerradas' };
const ETIQUETA_ESTADO = { nueva: 'Nueva', contactada: 'Contactada', cerrada: 'Cerrada' };

const formatoFecha = new Intl.DateTimeFormat('es-AR', { dateStyle: 'medium', timeStyle: 'short' });

function fechaDe(s) {
  const d = s.creadoEn?.toDate?.();
  return d ? formatoFecha.format(d) : 'Recién enviada';
}

// Arma el enlace de WhatsApp a partir de un teléfono argentino escrito de cualquier forma.
function waDesdeTelefono(tel, nombre) {
  let d = String(tel || '').replace(/\D/g, '').replace(/^0+/, '');
  if (!d) return null;
  if (d.length === 10) d = `549${d}`;
  const texto = `Hola ${nombre.split(/\s+/)[0]}! Soy Gonza Singh, te escribo por tu pedido de presupuesto.`;
  return `https://wa.me/${d}?text=${encodeURIComponent(texto)}`;
}

function Tarjeta({ solicitud: s, onError }) {
  const [confirmando, setConfirmando] = useState(false);
  const wa = waDesdeTelefono(s.telefono, s.nombre);

  const cambiar = async (e) => {
    try {
      await cambiarEstado(s.id, e.target.value);
    } catch {
      onError('No se pudo cambiar el estado.');
    }
  };

  const borrar = async () => {
    try {
      await eliminarSolicitud(s.id);
    } catch {
      onError('No se pudo eliminar el pedido.');
      setConfirmando(false);
    }
  };

  return (
    <li className={`req glass glass--dark req--${s.estado}`}>
      <div className="req__head">
        <div>
          <h3>{s.nombre}</h3>
          <p className="req__meta">
            {fechaDe(s)} · {s.servicio}
            {s.plazo ? ` · ${s.plazo}` : ''}
          </p>
        </div>
        <span className={`badge badge--${s.estado}`}>{ETIQUETA_ESTADO[s.estado] ?? s.estado}</span>
      </div>

      <p className="req__msg">{s.mensaje}</p>

      <div className="req__actions">
        {wa && (
          <a className="btn btn--wa btn--sm" href={wa} target="_blank" rel="noopener noreferrer">
            <IconWhatsApp /> {s.telefono}
          </a>
        )}
        {s.email && (
          <a
            className="btn btn--ghost btn--sm"
            href={`mailto:${s.email}?subject=${encodeURIComponent('Tu pedido de presupuesto')}`}
          >
            <IconMail /> {s.email}
          </a>
        )}

        <label className="req__estado">
          <span className="sr-only">Estado del pedido de {s.nombre}</span>
          <select value={s.estado} onChange={cambiar}>
            {ESTADOS.map((e) => (
              <option key={e} value={e}>
                {ETIQUETA_ESTADO[e]}
              </option>
            ))}
          </select>
        </label>

        {confirmando ? (
          <span className="req__confirm" role="group" aria-label="Confirmar eliminación">
            <button type="button" className="btn btn--danger btn--sm" onClick={borrar}>
              Eliminar definitivamente
            </button>
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => setConfirmando(false)}>
              Cancelar
            </button>
          </span>
        ) : (
          <button
            type="button"
            className="btn btn--ghost btn--sm btn--icon"
            onClick={() => setConfirmando(true)}
            aria-label={`Eliminar el pedido de ${s.nombre}`}
          >
            <IconTrash />
          </button>
        )}
      </div>
    </li>
  );
}

function Listado() {
  const [solicitudes, setSolicitudes] = useState(null);
  const [filtro, setFiltro] = useState('todas');
  const [error, setError] = useState('');

  useEffect(
    () =>
      escucharSolicitudes(setSolicitudes, () => {
        setError('No se pudieron cargar los pedidos. Revisá las reglas de Firestore.');
        setSolicitudes([]);
      }),
    []
  );

  const conteo = useMemo(() => {
    const c = { todas: solicitudes?.length ?? 0 };
    ESTADOS.forEach((e) => {
      c[e] = solicitudes?.filter((s) => s.estado === e).length ?? 0;
    });
    return c;
  }, [solicitudes]);

  const visibles = solicitudes?.filter((s) => filtro === 'todas' || s.estado === filtro) ?? [];

  return (
    <>
      <div className="tabs" role="tablist" aria-label="Filtrar pedidos por estado">
        {FILTROS.map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={filtro === f}
            className={`tab${filtro === f ? ' tab--on' : ''}`}
            onClick={() => setFiltro(f)}
          >
            {ETIQUETAS[f]} <span className="tab__n">{conteo[f]}</span>
          </button>
        ))}
      </div>

      {error && (
        <p className="admin__error" role="alert">
          {error}
        </p>
      )}

      {solicitudes === null ? (
        <p className="admin__empty" role="status">
          Cargando pedidos…
        </p>
      ) : visibles.length === 0 ? (
        <p className="admin__empty">
          {filtro === 'todas' ? 'Todavía no recibiste pedidos.' : 'No hay pedidos en este estado.'}
        </p>
      ) : (
        <ul className="req-list">
          {visibles.map((s) => (
            <Tarjeta key={s.id} solicitud={s} onError={setError} />
          ))}
        </ul>
      )}
    </>
  );
}

function Panel() {
  const { user, cargando, error, ingresar, salir, esAdmin } = useAuth();

  if (!firebaseListo) {
    return (
      <div className="admin__card glass glass--dark">
        <IconLock width="30" height="30" />
        <h2>Firebase todavía no está configurado</h2>
        <p>
          Completá las variables <code>VITE_FIREBASE_*</code> (archivo <code>.env</code> o en Vercel) y volvé a
          publicar el sitio. Las instrucciones están en el README.
        </p>
      </div>
    );
  }

  if (cargando) {
    return (
      <p className="admin__empty" role="status">
        Verificando sesión…
      </p>
    );
  }

  if (!user) {
    return (
      <div className="admin__card glass glass--dark">
        <IconLock width="30" height="30" />
        <h2>Ingresá con tu cuenta</h2>
        <p>Solo la cuenta de administrador puede ver los pedidos de presupuesto.</p>
        <button type="button" className="btn btn--primary btn--lg" onClick={ingresar}>
          Continuar con Google
        </button>
        {error && (
          <p className="admin__error" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }

  if (!esAdmin) {
    return (
      <div className="admin__card glass glass--dark">
        <IconLock width="30" height="30" />
        <h2>Sin acceso</h2>
        <p>
          La cuenta <strong>{user.email}</strong> no tiene permiso para ver este panel.
        </p>
        <button type="button" className="btn btn--ghost" onClick={salir}>
          Cerrar sesión
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="admin__bar">
        <p>
          Sesión: <strong>{user.email}</strong>
        </p>
        <button type="button" className="btn btn--ghost btn--sm" onClick={salir}>
          Cerrar sesión
        </button>
      </div>
      <Listado />
    </>
  );
}

export default function AdminPage() {
  usePageTitle('Panel', { noindex: true });

  return (
    <AuthProvider>
      <main className="admin container" id="contenido">
        <ShaderBackground />
        <header className="admin__header">
          <Link to="/" className="admin__back">
            <IconArrow style={{ transform: 'rotate(-135deg)' }} /> Volver al sitio
          </Link>
          <h1>Pedidos de presupuesto</h1>
        </header>
        <Panel />
      </main>
    </AuthProvider>
  );
}
