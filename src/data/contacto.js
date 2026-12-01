// Datos de contacto: se editan acá y se reflejan en todo el sitio.
export const CONTACTO = {
  nombre: 'Gonza Singh',
  titulo: 'Graphic & UX/UI Designer · Community Management',
  whatsappNumero: '5493834709315', // formato internacional, sin + ni espacios
  whatsappVisible: '+54 9 383 470 9315',
  email: 'gonzaezesingh@gmail.com',
  behance: 'https://www.behance.net/gonzasinghsingh',
  ubicacion: 'San Miguel de Tucumán, Argentina',
};

export const waLink = (texto = '') =>
  `https://wa.me/${CONTACTO.whatsappNumero}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`;

export const mailLink = (asunto = '', cuerpo = '') => {
  const params = [];
  if (asunto) params.push(`subject=${encodeURIComponent(asunto)}`);
  if (cuerpo) params.push(`body=${encodeURIComponent(cuerpo)}`);
  return `mailto:${CONTACTO.email}${params.length ? `?${params.join('&')}` : ''}`;
};
