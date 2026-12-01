import { Link } from 'react-router-dom';
import { PROCESO } from '../data/servicios';
import { useTimeline } from '../hooks/useTimeline';
import { IconArrow } from './Icons';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

// "Cómo trabajo": lista de pasos unidos por una línea que se rellena al hacer scroll.
export default function Proceso({ titulo, texto }) {
  const lista = useTimeline();

  return (
    <section className="section container proceso" aria-labelledby="proceso-titulo">
      <div className="proceso__head">
        <SectionHeading id="proceso-titulo" kicker="Cómo trabajo" titulo={titulo} texto={texto} />
        <Reveal delay={120}>
          <Link to="/presupuesto" className="btn btn--primary">
            Empezar mi proyecto <IconArrow />
          </Link>
        </Reveal>
      </div>

      <ol className="timeline" ref={lista}>
        {PROCESO.map((p, i) => (
          <Reveal as="li" key={p.titulo} delay={i * 90} className="timeline__item">
            <span className="timeline__dot" aria-hidden="true" />
            <span className="timeline__n">Paso {String(i + 1).padStart(2, '0')}</span>
            <h3>{p.titulo}</h3>
            <p>{p.texto}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
