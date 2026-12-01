import { useEffect, useRef } from 'react';

// Línea de tiempo que se va "encendiendo" a medida que se hace scroll:
// cada punto se ilumina al pasar por una línea de foco (60% de la altura de la pantalla)
// y el tramo que lo une con el siguiente se rellena según el avance.
export function useTimeline() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    const items = Array.from(root.querySelectorAll('.timeline__item'));
    const dots = items.map((el) => el.querySelector('.timeline__dot'));

    const reducido = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducido) {
      items.forEach((el) => {
        el.classList.add('is-on');
        el.style.setProperty('--seg', '1');
      });
      return undefined;
    }

    const centro = (dot) => {
      const r = dot.getBoundingClientRect();
      return r.top + r.height / 2;
    };

    let raf = 0;
    const actualizar = () => {
      raf = 0;
      const foco = window.innerHeight * 0.6;
      const ys = dots.map(centro);
      items.forEach((el, i) => {
        el.classList.toggle('is-on', ys[i] <= foco);
        if (i < items.length - 1) {
          const avance = (foco - ys[i]) / (ys[i + 1] - ys[i]);
          el.style.setProperty('--seg', Math.min(1, Math.max(0, avance)).toFixed(3));
        }
      });
    };
    const pedir = () => {
      if (!raf) raf = requestAnimationFrame(actualizar);
    };

    actualizar();
    window.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', pedir);
    return () => {
      window.removeEventListener('scroll', pedir);
      window.removeEventListener('resize', pedir);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return ref;
}
