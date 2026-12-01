import { Link } from 'react-router-dom';
import { IconArrow, ICONOS_SERVICIO } from './Icons';
import Reveal from './Reveal';

// `detallado` muestra la lista de puntos y lleva al formulario con el servicio ya elegido.
export default function ServiceCard({ servicio, detallado = false, delay = 0 }) {
  const Icono = ICONOS_SERVICIO[servicio.icono];
  return (
    <Reveal as="article" delay={delay} className={`service glass glass--${servicio.tono}`}>
      <span className="service__icon">
        <Icono width="26" height="26" />
      </span>
      <h3>{servicio.titulo}</h3>
      <p>{servicio.resumen}</p>
      {detallado && (
        <ul className="service__list">
          {servicio.puntos.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
      <Link
        className="service__link"
        to={detallado ? `/presupuesto?servicio=${servicio.slug}` : '/servicios'}
      >
        {detallado ? 'Pedir presupuesto' : 'Ver detalle'} <IconArrow width="18" height="18" />
      </Link>
    </Reveal>
  );
}
