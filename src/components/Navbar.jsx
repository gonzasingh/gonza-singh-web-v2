import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import logo from '../assets/logo.svg';
import { IconArrow, IconClose, IconMenu } from './Icons';

const ENLACES = [
  { to: '/', etiqueta: 'Inicio', end: true },
  { to: '/servicios', etiqueta: 'Servicios' },
  { to: '/trabajos', etiqueta: 'Trabajos' },
  { to: '/presupuesto', etiqueta: 'Contacto' },
];

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  // Cierra el menú móvil al cambiar de página
  useEffect(() => {
    setAbierto(false);
  }, [pathname]);

  useEffect(() => {
    // Con histéresis: aparece la píldora pasando los 60 px y se funde con el fondo debajo de los 16 px,
    // así no parpadea cuando se frena el scroll justo en el umbral.
    const onScroll = () => setScrolled((ya) => (ya ? window.scrollY > 16 : window.scrollY > 60));
    const onKey = (e) => e.key === 'Escape' && setAbierto(false);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <header className={`nav${scrolled ? ' nav--scrolled' : ''}${abierto ? ' nav--open' : ''}`}>
      <div className="nav__bar">
        <Link to="/" className="nav__brand" aria-label="Gonza Singh, ir al inicio">
          <img src={logo} width="150" height="46" alt="Gonza Singh" />
        </Link>

        <nav id="menu-principal" className="nav__links" aria-label="Principal">
          {ENLACES.map((e) => (
            <NavLink key={e.to} to={e.to} end={e.end} className="nav__link">
              {e.etiqueta}
            </NavLink>
          ))}
          <Link to="/presupuesto" className="btn btn--primary btn--sm nav__cta">
            Pedí tu presupuesto <IconArrow />
          </Link>
        </nav>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={abierto}
          aria-controls="menu-principal"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setAbierto((v) => !v)}
        >
          {abierto ? <IconClose /> : <IconMenu />}
        </button>
      </div>
    </header>
  );
}
