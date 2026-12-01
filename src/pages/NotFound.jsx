import { Link } from 'react-router-dom';
import { IconArrow } from '../components/Icons';
import Reveal from '../components/Reveal';
import { usePageTitle } from '../hooks/usePageTitle';

export default function NotFound() {
  usePageTitle('Página no encontrada', { noindex: true });

  return (
    <section className="notfound container">
      <Reveal as="p" className="notfound__code" aria-hidden="true">
        404
      </Reveal>
      <Reveal as="h1" delay={120}>
        No encontré esa página
      </Reveal>
      <Reveal as="p" delay={220}>
        El enlace puede estar roto o la página ya no existe. Volvé al inicio o pedime un presupuesto.
      </Reveal>
      <Reveal className="hero__cta" delay={320}>
        <Link to="/" className="btn btn--primary btn--lg">
          Ir al inicio <IconArrow />
        </Link>
        <Link to="/presupuesto" className="btn btn--ghost btn--lg">
          Pedir presupuesto
        </Link>
      </Reveal>
    </section>
  );
}
