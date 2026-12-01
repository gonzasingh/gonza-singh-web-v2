import { waLink } from '../data/contacto';
import { IconWhatsApp } from './Icons';

// Botón flotante para escribir por WhatsApp desde cualquier página.
export default function WhatsAppFab() {
  return (
    <a
      className="fab"
      href={waLink('Hola Gonza! Vi tu sitio web y quiero consultarte por un trabajo.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribime por WhatsApp (se abre en una pestaña nueva)"
    >
      <IconWhatsApp width="30" height="30" />
    </a>
  );
}
