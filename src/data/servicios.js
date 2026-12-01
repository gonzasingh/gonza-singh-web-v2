// Servicios que se ofrecen. `icono` coincide con una clave de components/Icons.jsx
export const SERVICIOS = [
  {
    slug: 'redes-sociales',
    titulo: 'Diseño para redes sociales',
    resumen: 'Posteos, reels, carruseles y stories con la identidad de tu marca, en packs mensuales.',
    icono: 'redes',
    tono: 'lime',
    puntos: [
      'Posteos estáticos en alta resolución',
      'Reels y carruseles con motion',
      'Stories con plantillas de marca',
      'Kit de redes: portadas de destacadas y avatar',
    ],
  },
  {
    slug: 'community-management',
    titulo: 'Community Management',
    resumen: 'Estrategia, redacción persuasiva, programación y moderación en plataformas Meta.',
    icono: 'cm',
    tono: 'yellow',
    puntos: [
      'Calendario editorial mensual con objetivos',
      'Copy orientado a conversión',
      'Moderación de comentarios y mensajes',
      'Informe mensual de métricas y campañas en Meta Ads',
    ],
  },
  {
    slug: 'apps',
    titulo: 'Diseño de interfaces para apps',
    resumen: 'Interfaces UI para iOS y Android con Design System y prototipo navegable.',
    icono: 'apps',
    tono: 'grey',
    puntos: [
      'Wireframes y diseño de alta fidelidad en Figma',
      'Prototipo interactivo para pruebas de usabilidad',
      'UI Kit y Design System modular',
      'Archivos listos para desarrollo',
    ],
  },
  {
    slug: 'diseno-web',
    titulo: 'Diseño web',
    resumen: 'Landing pages, sitios institucionales y tiendas online responsive, pensados para convertir.',
    icono: 'web',
    tono: 'lime',
    puntos: [
      'Diseño a medida en Figma con tu identidad',
      'Desarrollo responsive: móvil, tablet y escritorio',
      'SEO básico, botón a WhatsApp y formularios',
      'Métricas con Google Analytics 4 y Search Console',
    ],
  },
  {
    slug: 'marca',
    titulo: 'Diseño de marca',
    resumen: 'Logo y sistema visual pensados para usarse, con archivos listos para imprenta y pantalla.',
    icono: 'marca',
    tono: 'yellow',
    puntos: [
      'Logotipo con variantes: color, monocromo, positivo y negativo',
      'Paleta de colores y tipografías corporativas',
      'Mini guía de uso en PDF',
      'Masterfiles AI, EPS, SVG, PDF y PNG',
    ],
  },
  {
    slug: 'identidad-empresarial',
    titulo: 'Identidad empresarial',
    resumen: 'Rebranding y ecosistema gráfico completo para empresas y organizaciones.',
    icono: 'identidad',
    tono: 'grey',
    puntos: [
      'Investigación de mercado y estrategia de marca',
      'Manual de marca completo',
      'Papelería física y digital, brochures y cartelería',
      'Aplicaciones de marca: merchandising y redes sociales',
    ],
  },
];

// Opciones extra del selector del formulario
export const OPCIONES_EXTRA = ['Combo diseño + gestión de redes', 'Otro / todavía no lo sé'];

export const OPCIONES_SERVICIO = [...SERVICIOS.map((s) => s.titulo), ...OPCIONES_EXTRA];

export const PLAZOS = ['Lo antes posible', 'En el próximo mes', 'En 2 o 3 meses', 'Sin apuro'];

export const HERRAMIENTAS = [
  'Figma',
  'Illustrator',
  'Meta Ads',
  'WixStudio',
  'WordPress',
  'Tiendanube',
  'WooCommerce',
  'Canva',
  'Google Analytics 4',
  'Search Console',
];

export const PROCESO = [
  {
    titulo: 'Me contás tu proyecto',
    texto: 'Por el formulario o por WhatsApp: qué necesitás, para cuándo y qué referencias tenés.',
  },
  {
    titulo: 'Recibís tu presupuesto',
    texto: 'Una propuesta clara con alcance, plazos y valores, vigente por 10 días.',
  },
  {
    titulo: 'Diseño con revisiones',
    texto: 'Te voy mostrando avances, con hasta 2 rondas de correcciones incluidas.',
  },
  {
    titulo: 'Entrega y seguimiento',
    texto: 'Archivos finales listos para usar y, si lo necesitás, gestión mensual de tus redes.',
  },
];
