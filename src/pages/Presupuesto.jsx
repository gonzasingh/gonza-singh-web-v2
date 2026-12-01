import QuoteForm from '../components/QuoteForm';
import { IconBehance, IconMail, IconPin, IconWhatsApp } from '../components/Icons';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { CONTACTO, mailLink, waLink } from '../data/contacto';
import { usePageTitle } from '../hooks/usePageTitle';

export default function Presupuesto() {
  usePageTitle('Pedí tu presupuesto');

  return (
    <>
      <header className="page-hero container">
        <SectionHeading
          as="h1"
          kicker="Presupuesto personalizado"
          titulo="Contame tu proyecto y te respondo con una *propuesta*"
          texto="Dejame tus datos y qué necesitás. Te contacto por mail o WhatsApp con un presupuesto a medida, sin compromiso."
        />
      </header>

      <section className="section section--tight container quote" aria-label="Formulario de presupuesto">
        <Reveal className="quote__form glass glass--dark">
          <QuoteForm />
        </Reveal>

        <aside className="quote__side" aria-label="Otras formas de contacto">
          <Reveal className="contact-card glass glass--lime" delay={60}>
            <h2>¿Preferís escribirme directo?</h2>
            <p>Respondo por el medio que te quede más cómodo.</p>
            <a
              className="btn btn--wa btn--block"
              href={waLink('Hola Gonza! Quiero pedir un presupuesto.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconWhatsApp /> {CONTACTO.whatsappVisible}
            </a>
            <a className="btn btn--dark btn--block" href={mailLink('Pedido de presupuesto')}>
              <IconMail /> {CONTACTO.email}
            </a>
          </Reveal>

          <Reveal className="contact-card glass glass--dark" delay={120}>
            <ul className="contact-list">
              <li>
                <IconBehance width="22" height="22" />
                <a href={CONTACTO.behance} target="_blank" rel="noopener noreferrer">
                  behance.net/gonzasinghsingh
                </a>
              </li>
              <li>
                <IconPin width="22" height="22" />
                <span>{CONTACTO.ubicacion}</span>
              </li>
            </ul>
          </Reveal>

          <Reveal className="contact-card glass glass--yellow" delay={180}>
            <h2>¿Qué pasa después?</h2>
            <ol className="mini-steps">
              <li>Reviso tu pedido y te contacto.</li>
              <li>Te envío una propuesta con alcance, plazos y valores.</li>
              <li>Si te sirve, arrancamos. La propuesta es válida por 10 días.</li>
            </ol>
          </Reveal>
        </aside>
      </section>
    </>
  );
}
