import { Link } from 'react-router-dom';
import mockupMarca from '../assets/mockup-marca.webp';
import { IconArrow, IconWhatsApp } from '../components/Icons';
import Proceso from '../components/Proceso';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import { waLink } from '../data/contacto';
import { SERVICIOS } from '../data/servicios';
import { usePageTitle } from '../hooks/usePageTitle';

export default function Servicios() {
  usePageTitle('Servicios');

  return (
    <>
      <header className="page-hero container">
        <SectionHeading
          as="h1"
          kicker="Servicios"
          titulo="Diseño y gestión para marcas que quieren *destacar*"
          texto="Elegí un servicio o combiná varios. Cada proyecto se presupuesta a medida: contame qué necesitás y te respondo con una propuesta clara."
        />
      </header>

      <section className="section section--tight container" aria-label="Lista de servicios">
        <div className="grid grid--3">
          {SERVICIOS.map((s, i) => (
            <ServiceCard key={s.slug} servicio={s} detallado delay={(i % 3) * 80} />
          ))}
        </div>
      </section>

      <section className="container combo-wrap" aria-labelledby="combo-titulo">
        <Reveal className="combo glass glass--yellow">
          <div className="combo__copy">
            <p className="kicker">Combo</p>
            <h2 id="combo-titulo">Gestión 360: diseño + redes en un <em>solo pack</em></h2>
            <p>
              Diseño las piezas, programo las publicaciones, respondo a tu comunidad y te paso un informe mensual.
              Todo coordinado por la misma persona, con una sola propuesta y un solo presupuesto.
            </p>
            <div className="combo__actions">
              <Link to="/presupuesto?servicio=combo" className="btn btn--dark">
                Quiero un presupuesto combinado <IconArrow />
              </Link>
            </div>
          </div>
          <img className="combo__img" src={mockupMarca} width="894" height="791" alt="" loading="lazy" />
        </Reveal>
      </section>

      <Proceso titulo="Del primer mensaje a la *entrega final*" texto="Cuatro etapas claras, siempre con la misma persona al otro lado." />

      <section className="container cta-band-wrap">
        <Reveal className="cta-band cta-band--simple glass glass--lime">
          <div>
            <h2>¿No sabés bien qué <em>necesitás</em>?</h2>
            <p>Escribime y lo charlamos. Te ayudo a definir por dónde empezar.</p>
            <div className="cta-band__actions">
              <Link to="/presupuesto" className="btn btn--dark btn--lg">
                Pedir presupuesto <IconArrow />
              </Link>
              <a
                className="btn btn--wa btn--lg"
                href={waLink('Hola Gonza! Quiero consultarte por tus servicios.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconWhatsApp /> WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
