import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { mailLink, waLink } from '../data/contacto';
import { OPCIONES_EXTRA, OPCIONES_SERVICIO, PLAZOS, SERVICIOS } from '../data/servicios';
import { IconCheck, IconMail, IconWhatsApp } from './Icons';

const ESPERA_ENTRE_PEDIDOS_MS = 60_000;
const CLAVE_ULTIMO_PEDIDO = 'gs_ultimo_pedido';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const VACIO = {
  nombre: '',
  email: '',
  telefono: '',
  servicio: '',
  plazo: '',
  mensaje: '',
  acepto: false,
  website: '', // campo trampa para bots: las personas no lo ven
};

function validar(v) {
  const e = {};
  const email = v.email.trim();
  const tel = v.telefono.trim();
  if (v.nombre.trim().length < 2) e.nombre = 'Escribí tu nombre.';
  if (!email && !tel) e.contacto = 'Dejame al menos un mail o un WhatsApp para poder responderte.';
  if (email && !EMAIL_RE.test(email)) e.email = 'Revisá el mail: parece incompleto.';
  if (tel) {
    const digitos = tel.replace(/\D/g, '');
    if (digitos.length < 8 || digitos.length > 15) e.telefono = 'Ingresá un número válido, con código de área.';
  }
  if (!v.servicio) e.servicio = 'Elegí el servicio que te interesa.';
  if (v.mensaje.trim().length < 10) e.mensaje = 'Contame un poco más de tu proyecto (mínimo 10 caracteres).';
  if (!v.acepto) e.acepto = 'Necesito tu OK para poder contactarte por este pedido.';
  return e;
}

// Texto armado con los datos del pedido, para WhatsApp o mail.
function resumen(d) {
  const contacto = [d.email && `Mail: ${d.email}`, d.telefono && `WhatsApp: ${d.telefono}`].filter(Boolean).join(' · ');
  return [
    'Hola Gonza! Quiero pedir un presupuesto personalizado.',
    '',
    `Nombre: ${d.nombre}`,
    `Servicio: ${d.servicio}`,
    d.plazo && `Plazo: ${d.plazo}`,
    contacto,
    '',
    `Mi proyecto: ${d.mensaje}`,
  ]
    .filter((l) => l !== false && l !== undefined)
    .join('\n');
}

function ultimoPedidoReciente() {
  try {
    const t = Number(localStorage.getItem(CLAVE_ULTIMO_PEDIDO));
    return t && Date.now() - t < ESPERA_ENTRE_PEDIDOS_MS;
  } catch {
    return false;
  }
}

function recordarPedido() {
  try {
    localStorage.setItem(CLAVE_ULTIMO_PEDIDO, String(Date.now()));
  } catch {
    /* sin almacenamiento: no pasa nada */
  }
}

function Gracias({ datos, onOtro }) {
  const primerNombre = datos.nombre.trim().split(/\s+/)[0];
  return (
    <div className="thanks" role="status">
      <span className="thanks__icon">
        <IconCheck width="30" height="30" />
      </span>
      <h3>¡Gracias, {primerNombre}! Recibí tu pedido</h3>
      <p>
        Lo reviso y te respondo por {datos.email && datos.telefono ? 'mail o WhatsApp' : datos.email ? 'mail' : 'WhatsApp'}.
        Si querés agilizarlo, avisame también por WhatsApp con tus datos ya cargados.
      </p>
      <div className="thanks__actions">
        <a className="btn btn--wa" href={waLink(resumen(datos))} target="_blank" rel="noopener noreferrer">
          <IconWhatsApp /> Avisar por WhatsApp
        </a>
        <button type="button" className="btn btn--ghost" onClick={onOtro}>
          Enviar otro pedido
        </button>
        <Link className="btn btn--ghost" to="/">
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}

export default function QuoteForm() {
  const [params] = useSearchParams();
  const pedido = params.get('servicio');
  const servicioInicial =
    pedido === 'combo'
      ? OPCIONES_EXTRA[0]
      : SERVICIOS.find((s) => s.slug === pedido)?.titulo ?? '';

  const [valores, setValores] = useState({ ...VACIO, servicio: servicioInicial });
  const [errores, setErrores] = useState({});
  const [estado, setEstado] = useState('inicial'); // inicial | enviando | ok | error
  const [aviso, setAviso] = useState(''); // mensaje de error de envío
  const [enviado, setEnviado] = useState(null);

  const cambiar = (e) => {
    const { name, type, value, checked } = e.target;
    const nuevo = { ...valores, [name]: type === 'checkbox' ? checked : value };
    setValores(nuevo);
    // Si ya había errores, los vuelve a evaluar mientras la persona corrige
    if (Object.keys(errores).length) setErrores(validar(nuevo));
  };

  const enviar = async (ev) => {
    ev.preventDefault();
    if (estado === 'enviando') return;

    // Campo trampa completado: es un bot. Se simula éxito sin guardar nada.
    if (valores.website) {
      setEnviado(valores);
      setEstado('ok');
      return;
    }

    const errs = validar(valores);
    setErrores(errs);
    const primero = Object.keys(errs)[0];
    if (primero) {
      const id = primero === 'contacto' ? 'f-email' : `f-${primero}`;
      document.getElementById(id)?.focus();
      return;
    }

    if (ultimoPedidoReciente()) {
      setAviso('Ya enviaste un pedido hace un momento. Esperá un minuto antes de enviar otro, o escribime por WhatsApp.');
      setEstado('error');
      return;
    }

    const datos = {
      nombre: valores.nombre.trim(),
      email: valores.email.trim(),
      telefono: valores.telefono.trim(),
      servicio: valores.servicio,
      plazo: valores.plazo,
      mensaje: valores.mensaje.trim(),
    };

    setEstado('enviando');
    setAviso('');
    try {
      const { crearSolicitud } = await import('../services/solicitudes');
      await crearSolicitud(datos);
      recordarPedido();
      setEnviado(datos);
      setEstado('ok');
    } catch (err) {
      setEnviado(datos);
      setAviso(
        err?.name === 'FirebaseNoConfigurado'
          ? 'El envío desde la web todavía no está disponible.'
          : 'No pude enviar tu pedido. Revisá tu conexión e intentá de nuevo.'
      );
      setEstado('error');
    }
  };

  const otroPedido = () => {
    setValores({ ...VACIO, servicio: servicioInicial });
    setErrores({});
    setEnviado(null);
    setEstado('inicial');
  };

  if (estado === 'ok' && enviado) return <Gracias datos={enviado} onOtro={otroPedido} />;

  const campo = (nombre) => ({
    id: `f-${nombre}`,
    name: nombre,
    value: valores[nombre],
    onChange: cambiar,
    'aria-invalid': errores[nombre] ? 'true' : undefined,
    'aria-describedby': errores[nombre] ? `e-${nombre}` : undefined,
  });

  const textoRespaldo = enviado ? resumen(enviado) : resumen(valores);

  return (
    <form className="form" onSubmit={enviar} noValidate>
      <div className="field">
        <label htmlFor="f-nombre">Nombre y apellido *</label>
        <input type="text" autoComplete="name" maxLength={80} {...campo('nombre')} />
        {errores.nombre && (
          <p className="field__error" id="e-nombre">
            {errores.nombre}
          </p>
        )}
      </div>

      <div className="form__row">
        <div className="field">
          <label htmlFor="f-email">Mail</label>
          <input type="email" autoComplete="email" maxLength={120} inputMode="email" {...campo('email')} />
          {errores.email && (
            <p className="field__error" id="e-email">
              {errores.email}
            </p>
          )}
        </div>
        <div className="field">
          <label htmlFor="f-telefono">WhatsApp / teléfono</label>
          <input
            type="tel"
            autoComplete="tel"
            maxLength={40}
            inputMode="tel"
            placeholder="Ej: 383 470 9315"
            {...campo('telefono')}
          />
          {errores.telefono && (
            <p className="field__error" id="e-telefono">
              {errores.telefono}
            </p>
          )}
        </div>
      </div>
      <p className={`field__hint${errores.contacto ? ' field__error' : ''}`} role={errores.contacto ? 'alert' : undefined}>
        {errores.contacto || 'Con uno de los dos alcanza. Elegí cómo preferís que te responda.'}
      </p>

      <div className="form__row">
        <div className="field">
          <label htmlFor="f-servicio">Servicio que te interesa *</label>
          <select {...campo('servicio')}>
            <option value="">Elegí una opción</option>
            {OPCIONES_SERVICIO.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          {errores.servicio && (
            <p className="field__error" id="e-servicio">
              {errores.servicio}
            </p>
          )}
        </div>
        <div className="field">
          <label htmlFor="f-plazo">¿Para cuándo lo necesitás?</label>
          <select {...campo('plazo')}>
            <option value="">Sin definir</option>
            {PLAZOS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="f-mensaje">Contame de tu proyecto *</label>
        <textarea
          rows={5}
          maxLength={2000}
          placeholder="Qué necesitás, para qué negocio, referencias que te gusten…"
          {...campo('mensaje')}
        />
        {errores.mensaje && (
          <p className="field__error" id="e-mensaje">
            {errores.mensaje}
          </p>
        )}
      </div>

      {/* Campo trampa anti-spam */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-website">No completar este campo</label>
        <input type="text" tabIndex={-1} autoComplete="off" {...campo('website')} />
      </div>

      <div className="field field--check">
        <label className="check">
          <input
            id="f-acepto"
            type="checkbox"
            name="acepto"
            checked={valores.acepto}
            onChange={cambiar}
            aria-invalid={errores.acepto ? 'true' : undefined}
            aria-describedby={errores.acepto ? 'e-acepto' : undefined}
          />
          <span>Acepto que me contacten por este pedido. Mis datos se usan solo para responderme.</span>
        </label>
        {errores.acepto && (
          <p className="field__error" id="e-acepto">
            {errores.acepto}
          </p>
        )}
      </div>

      {estado === 'error' && (
        <div className="notice" role="alert">
          <p>
            <strong>{aviso}</strong> Podés mandarme el mismo mensaje por otro medio, ya está armado:
          </p>
          <div className="notice__actions">
            <a className="btn btn--wa btn--sm" href={waLink(textoRespaldo)} target="_blank" rel="noopener noreferrer">
              <IconWhatsApp /> Enviar por WhatsApp
            </a>
            <a className="btn btn--ghost btn--sm" href={mailLink('Pedido de presupuesto', textoRespaldo)}>
              <IconMail /> Enviar por mail
            </a>
          </div>
        </div>
      )}

      <button type="submit" className="btn btn--primary btn--lg" disabled={estado === 'enviando'}>
        {estado === 'enviando' ? 'Enviando…' : 'Solicitar presupuesto'}
      </button>
      <p className="field__hint">* Campos obligatorios.</p>
    </form>
  );
}
