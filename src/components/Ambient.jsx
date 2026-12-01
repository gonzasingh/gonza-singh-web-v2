import { useEffect, useRef } from 'react';

// Partículas fijas (sin azar, para que el render sea siempre igual): posición, tamaño, duración, demora, vaivén y color.
const COLORES = ['#bfe842', '#fee54d', '#27b6ff'];
const PUNTOS = Array.from({ length: 16 }, (_, i) => ({
  x: (i * 37 + 11) % 100,
  s: 5 + ((i * 7) % 11),
  d: 18 + ((i * 5) % 22),
  t: -((i * 3.7) % 30),
  w: 14 + ((i * 9) % 30),
  c: COLORES[i % 3],
}));

// Fondo vivo: manchas de color que se desplazan, un haz de luz que gira y partículas que suben.
// Además reacciona al scroll (parallax suave). Todo es decorativo y se detiene con "reducir movimiento".
export default function Ambient() {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const el = ref.current;
    let raf = 0;
    const actualizar = () => {
      raf = 0;
      const y = window.scrollY;
      el.style.setProperty('--sa', Math.sin(y / 800).toFixed(3));
      el.style.setProperty('--sb', Math.cos(y / 1200).toFixed(3));
    };
    const pedir = () => {
      if (!raf) raf = requestAnimationFrame(actualizar);
    };
    actualizar();
    window.addEventListener('scroll', pedir, { passive: true });
    return () => {
      window.removeEventListener('scroll', pedir);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="ambient" ref={ref} aria-hidden="true">
      <span className="orb orb--blue" />
      <span className="orb orb--lime" />
      <span className="orb orb--cyan" />
      <span className="orb orb--green" />
      <span className="orb orb--yellow" />
      <span className="ambient__beam" />
      {PUNTOS.map((p, i) => (
        <i key={i} className="dot" style={{ '--x': p.x, '--s': `${p.s}px`, '--d': `${p.d}s`, '--t': `${p.t}s`, '--w': p.w, '--c': p.c }} />
      ))}
    </div>
  );
}
