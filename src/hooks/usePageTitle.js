import { useEffect } from 'react';

const BASE = 'Gonza Singh';

// Título de la pestaña por página y, opcionalmente, "noindex" para páginas privadas.
export function usePageTitle(titulo, { noindex = false } = {}) {
  useEffect(() => {
    document.title = titulo ? `${titulo} | ${BASE}` : `${BASE} | Diseño gráfico, UX/UI y Community Management`;

    let meta = null;
    if (noindex) {
      meta = document.createElement('meta');
      meta.name = 'robots';
      meta.content = 'noindex, nofollow';
      document.head.appendChild(meta);
    }
    return () => {
      if (meta) meta.remove();
    };
  }, [titulo, noindex]);
}
