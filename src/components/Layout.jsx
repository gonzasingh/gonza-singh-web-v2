import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Footer from './Footer';
import Navbar from './Navbar';
import ShaderBackground from './ShaderBackground';
import WhatsAppFab from './WhatsAppFab';

// Al cambiar de ruta vuelve arriba (salvo que haya un #ancla).
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);
  return null;
}

export default function Layout() {
  return (
    <>
      <a href="#contenido" className="skip">
        Saltar al contenido
      </a>
      <ShaderBackground />
      <Navbar />
      <main id="contenido">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFab />
      <ScrollToTop />
    </>
  );
}
