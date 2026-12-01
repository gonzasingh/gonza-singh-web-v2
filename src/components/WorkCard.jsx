import { useState } from 'react';
import { IconArrow } from './Icons';
import Reveal from './Reveal';

// Tarjeta de un proyecto de Behance. Si la portada no carga, muestra un fondo con el título.
export default function WorkCard({ trabajo, delay = 0 }) {
  const [falla, setFalla] = useState(false);

  return (
    <Reveal delay={delay}>
      <a
        className="work glass glass--dark"
        href={trabajo.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${trabajo.titulo}, ver en Behance (se abre en una pestaña nueva)`}
      >
        <div className="work__media">
          {falla ? (
            <div className="work__fallback" aria-hidden="true">
              <span>{trabajo.titulo}</span>
            </div>
          ) : (
            <img
              src={trabajo.portada}
              alt={`Portada del proyecto ${trabajo.titulo}`}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setFalla(true)}
            />
          )}
          <span className="work__badge">
            Behance <IconArrow width="16" height="16" />
          </span>
        </div>
        <div className="work__body">
          <h3>{trabajo.titulo}</h3>
          <p>{trabajo.categoria}</p>
        </div>
      </a>
    </Reveal>
  );
}
