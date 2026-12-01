import { Link } from 'react-router-dom';
import astronauta from '../assets/astronauta.webp';
import laptop from '../assets/mockup-laptop.webp';
import megafono from '../assets/megafono.webp';
import { IconArrow, IconBehance, IconWhatsApp } from '../components/Icons';
import Proceso from '../components/Proceso';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import WorkCard from '../components/WorkCard';
import { CONTACTO, waLink } from '../data/contacto';
import { HERRAMIENTAS, SERVICIOS } from '../data/servicios';
import { TRABAJOS } from '../data/trabajos';
import { usePageTitle } from '../hooks/usePageTitle';

export default function Home() {
  usePageTitle();

  return (
    <>
      {/* HERO */}
      <section className="hero container" aria-labelledby="hero-titulo">
        <div className="hero__copy">
          <Reveal as="p" className="eyebrow">
            Diseño gráfico, UX/UI y redes — con Gonza Singh
          </Reveal>

          <Reveal as="h1" id="hero-titulo" className="hero__title" delay={100}>
            <span className="hero__l1">Impulsá tu marca,</span>
            <span className="hero__l2-row">
              <span className="hero__l2">invertí en</span>
              {/* La palabra clave se muestra como un elemento seleccionado en un editor de diseño */}
              <span className="sel">
                <span className="sel__box">
                  <span className="sel__word">diseño</span>
                  <i className="sel__h sel__h--tl" aria-hidden="true" />
                  <i className="sel__h sel__h--tr" aria-hidden="true" />
                  <i className="sel__h sel__h--bl" aria-hidden="true" />
                  <i className="sel__h sel__h--br" aria-hidden="true" />
                </span>
                <span className="sel__size" aria-hidden="true">
                  100% estilo × 100% foco
                </span>
                <span className="sel__cursor" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="30" height="30">
                    <path d="M3 2l17.5 8.4-7.4 2.2-2.7 7.6z" />
                  </svg>
                  <span>Gonza</span>
                </span>
              </span>
            </span>
          </Reveal>

          <Reveal as="p" className="hero__lead" delay={220}>
            Creo identidades, piezas para redes, sitios web e interfaces, y me ocupo de gestionar tus redes sociales.
            Todo con un solo responsable de principio a fin <span className="hand">(a tu medida)</span>
          </Reveal>

          <Reveal className="hero__cta" delay={320}>
            <Link to="/presupuesto" className="btn btn--primary btn--lg">
              Pedí tu presupuesto <IconArrow />
            </Link>
            <Link to="/trabajos" className="btn btn--ghost btn--lg">
              Ver mis trabajos
            </Link>
          </Reveal>

          <Reveal as="ul" className="hero__facts" aria-label="En números" delay={420}>
            <li>
              <strong>+7</strong>
              <span>años de experiencia</span>
            </li>
            <li>
              <strong>6</strong>
              <span>servicios de diseño y gestión</span>
            </li>
            <li>
              <strong>1</strong>
              <span>solo contacto, de principio a fin</span>
            </li>
          </Reveal>
        </div>

        {/* Collage: papel con cinta, la imagen encima y anotaciones a mano */}
        <Reveal className="collage" aria-hidden="true" delay={260}>
          <div className="collage__paper">
            <span className="collage__tape" />
          </div>
          <img className="collage__img" src={laptop} width="1100" height="864" alt="" fetchPriority="high" />
          <p className="note note--a">
            ¿por dónde empiezo?
            <svg viewBox="0 0 70 60" fill="none" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 6c26 0 50 14 56 46" />
              <path d="M52 40l10 13 8-14" />
            </svg>
          </p>
          <p className="note note--b">
            mi marca no se ve profesional
            <svg viewBox="0 0 60 70" fill="none" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M30 4C10 10 14 30 30 24s8-22-6-14S14 44 36 64" />
              <path d="M28 52l9 13 11-9" />
            </svg>
          </p>
        </Reveal>
      </section>

      {/* HERRAMIENTAS */}
      <Reveal as="section" className="marquee" aria-label="Herramientas con las que trabajo">
        <div className="marquee__track">
          {[0, 1].map((copia) => (
            <ul key={copia} className="marquee__list" aria-hidden={copia === 1 ? 'true' : undefined}>
              {HERRAMIENTAS.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          ))}
        </div>
      </Reveal>

      {/* SERVICIOS */}
      <section className="section container" aria-labelledby="servicios-titulo">
        <SectionHeading
          id="servicios-titulo"
          kicker="Servicios"
          titulo="Todo lo que tu marca necesita para verse y *comunicar* bien"
          texto="Desde la identidad hasta el día a día en redes. Podés contratar un servicio puntual o combinarlos."
        />
        <div className="grid grid--3">
          {SERVICIOS.map((s, i) => (
            <ServiceCard key={s.slug} servicio={s} delay={(i % 3) * 80} />
          ))}
        </div>
      </section>

      {/* TRABAJOS */}
      <section className="section container" aria-labelledby="trabajos-titulo">
        <SectionHeading
          id="trabajos-titulo"
          kicker="Trabajos"
          titulo="Algunos proyectos de mi *portfolio*"
          texto="Los proyectos completos están en mi perfil de Behance. Acá van los más recientes."
        />
        <div className="grid grid--3">
          {TRABAJOS.slice(0, 3).map((t, i) => (
            <WorkCard key={t.id} trabajo={t} delay={i * 80} />
          ))}
        </div>
        <Reveal className="section__more" delay={120}>
          <Link to="/trabajos" className="btn btn--ghost">
            Ver todos los trabajos
          </Link>
          <a className="btn btn--ghost" href={CONTACTO.behance} target="_blank" rel="noopener noreferrer">
            <IconBehance /> Ver perfil en Behance
          </a>
        </Reveal>
      </section>

      {/* PROCESO */}
      <Proceso titulo="Un proceso *simple*, sin vueltas" texto="Sabés qué viene en cada etapa y con quién hablás siempre." />

      {/* SOBRE MÍ */}
      <section className="section container about" aria-labelledby="sobre-titulo">
        <Reveal className="about__media">
          <img src={astronauta} width="736" height="989" alt="" loading="lazy" />
        </Reveal>
        <div className="about__copy">
          <SectionHeading id="sobre-titulo" kicker="Sobre mí" titulo="Hola, soy *Gonza*" />
          <Reveal delay={80}>
            <p>
              Soy Diseñador Gráfico Senior con más de siete años de experiencia. Trabajo desde San Miguel de Tucumán
              con marcas y emprendimientos de todo el país, uniendo diseño, estrategia y comunicación para que cada
              pieza tenga un objetivo.
            </p>
            <p>
              Me gusta que el cliente participe: trabajamos con revisiones, tiempos claros y una sola persona
              responsable de todo el proceso.
            </p>
            <Link to="/presupuesto" className="btn btn--primary">
              Hablemos de tu proyecto <IconArrow />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* LLAMADO FINAL */}
      <section className="container cta-band-wrap" aria-labelledby="cta-titulo">
        <Reveal className="cta-band glass glass--lime">
          <div>
            <h2 id="cta-titulo">¿Tenés un proyecto en <em>mente</em>?</h2>
            <p>Contame qué necesitás y te preparo un presupuesto personalizado, sin compromiso.</p>
            <div className="cta-band__actions">
              <Link to="/presupuesto" className="btn btn--dark btn--lg">
                Pedir presupuesto <IconArrow />
              </Link>
              <a
                className="btn btn--wa btn--lg"
                href={waLink('Hola Gonza! Quiero consultarte por un proyecto.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconWhatsApp /> Escribime por WhatsApp
              </a>
            </div>
          </div>
          <img className="cta-band__img" src={megafono} width="980" height="745" alt="" loading="lazy" />
        </Reveal>
      </section>
    </>
  );
}
