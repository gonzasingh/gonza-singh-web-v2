import { Link } from 'react-router-dom';
import { IconArrow, IconBehance } from '../components/Icons';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import WorkCard from '../components/WorkCard';
import { CONTACTO } from '../data/contacto';
import { TRABAJOS } from '../data/trabajos';
import { usePageTitle } from '../hooks/usePageTitle';

export default function Trabajos() {
  usePageTitle('Trabajos');

  return (
    <>
      <header className="page-hero container">
        <SectionHeading
          as="h1"
          kicker="Trabajos"
          titulo="Mi portfolio en *Behance*"
          texto="Una selección de proyectos de identidad visual, diseño editorial y UI. Tocá cualquiera para ver el caso completo en Behance."
        />
      </header>

      <section className="section section--tight container" aria-label="Proyectos">
        <div className="grid grid--3">
          {TRABAJOS.map((t, i) => (
            <WorkCard key={t.id} trabajo={t} delay={(i % 3) * 80} />
          ))}
        </div>
      </section>

      <section className="container cta-band-wrap">
        <Reveal className="cta-band cta-band--simple glass glass--grey">
          <div>
            <h2>Hay más en mi <em>perfil</em></h2>
            <p>Entrá a Behance para ver todos los proyectos, con el proceso y los detalles de cada uno.</p>
            <div className="cta-band__actions">
              <a className="btn btn--dark btn--lg" href={CONTACTO.behance} target="_blank" rel="noopener noreferrer">
                <IconBehance /> Ver perfil en Behance
              </a>
              <Link to="/presupuesto" className="btn btn--ghost-dark btn--lg">
                Quiero algo así <IconArrow />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
