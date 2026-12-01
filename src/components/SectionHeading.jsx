import Reveal from './Reveal';

// Los títulos pueden marcar una palabra con *asteriscos* para resaltarla en cursiva serif.
function conAcento(texto) {
  return texto.split(/\*([^*]+)\*/g).map((parte, i) => (i % 2 ? <em key={i}>{parte}</em> : parte));
}

export default function SectionHeading({ id, kicker, titulo, texto, centrado = false, as: Tag = 'h2', children }) {
  return (
    <Reveal className={`section-heading${centrado ? ' section-heading--center' : ''}`}>
      {kicker && <p className="kicker">{kicker}</p>}
      <Tag id={id} className="section-title">{conAcento(titulo)}</Tag>
      {texto && <p className="section-text">{texto}</p>}
      {children}
    </Reveal>
  );
}
