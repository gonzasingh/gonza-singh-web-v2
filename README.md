# Gonza Singh · Sitio web de servicios

Sitio web moderno para ofrecer servicios de diseño gráfico, UX/UI, diseño web, branding y community management, con:

- **Servicios** y **proceso de trabajo**.
- **Trabajos** del perfil de Behance ([behance.net/gonzasinghsingh](https://www.behance.net/gonzasinghsingh)).
- **Contacto directo** por WhatsApp (+54 9 383 470 9315) y mail (gonzaezesingh@gmail.com).
- **Formulario de presupuesto personalizado**: la persona deja sus datos y el pedido se guarda en Firestore.
- **Panel privado** (`/admin`) para ver los pedidos, cambiar su estado, responder por WhatsApp o mail y eliminarlos.

## Tecnologías

Las mismas que el proyecto *Lila del Alba*:

| | |
|---|---|
| Interfaz | React 19 + React Router 7 (JavaScript) |
| Estado global | Context API (`AuthContext`) |
| Base de datos y login | Firebase: Firestore + Authentication (Google) |
| Build | Vite |
| Estilos | CSS puro (sin librerías) |
| Tipografías | Poppins (títulos y texto), Saira (detalles), Instrument Serif (palabra resaltada) y Caveat (notas a mano), todas con `@fontsource`, sin pedir nada a Google Fonts |
| Hosting | Vercel |

## Correrlo en tu computadora

```bash
npm install
cp .env.example .env     # completá las variables (ver "Firebase" más abajo)
npm run dev
```

Sin las variables de Firebase el sitio **funciona igual**: el formulario avisa que el envío no está disponible y ofrece enviar el mismo mensaje por WhatsApp o mail.

## Firebase (para que lleguen los pedidos)

1. Entrá a la [consola de Firebase](https://console.firebase.google.com) y creá un proyecto.
2. **Agregá una app web** (`</>`) y copiá la configuración. Pegá cada valor en `.env`:

   ```
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_STORAGE_BUCKET=...
   VITE_FIREBASE_MESSAGING_SENDER_ID=...
   VITE_FIREBASE_APP_ID=...
   VITE_ADMIN_EMAIL=gonzaezesingh@gmail.com
   ```

3. **Firestore Database** → *Crear base de datos* (modo producción).
4. En la pestaña **Reglas** de Firestore pegá el contenido de [`firestore.rules`](./firestore.rules) y publicá.
   - Cualquiera puede **crear** un pedido, pero solo con los campos y tamaños válidos.
   - Solo la cuenta `gonzaezesingh@gmail.com` (con el mail verificado) puede **leer, cambiar el estado o eliminar**.
5. **Authentication** → *Sign-in method* → habilitá **Google**.
6. **Authentication** → *Settings* → *Dominios autorizados*: agregá el dominio de Vercel (por ejemplo `tu-sitio.vercel.app`) y tu dominio propio cuando lo tengas.

> Si cambiás el mail del administrador, hay que cambiarlo en dos lugares: `VITE_ADMIN_EMAIL` y la función `esAdmin()` de `firestore.rules`. Las reglas son las que realmente protegen los datos.

## Publicar en Vercel

1. Subí el proyecto a un repositorio de GitHub (el `.env` **no** se sube: ya está en `.gitignore`).
2. En [vercel.com](https://vercel.com) → *Add New… → Project* → importá el repositorio. Vercel detecta Vite solo.
3. En *Environment Variables* cargá las mismas variables `VITE_FIREBASE_*` y `VITE_ADMIN_EMAIL`.
4. *Deploy*. El archivo `vercel.json` hace que las rutas (`/servicios`, `/admin`…) funcionen al recargar la página.

## Publicar en GitHub Pages

El workflow de GitHub Actions compila y publica el sitio automáticamente al subir cambios a `main`. En el repositorio, entrá a **Settings → Pages** y elegí **GitHub Actions** como fuente de publicación. La compilación configura la ruta `/gonza-singh-web-v2/` que necesita GitHub Pages; Vercel y el servidor local siguen usando la raíz.

## Cómo editar el contenido

Todo el contenido está en `src/data/`:

| Archivo | Qué cambia |
|---|---|
| `contacto.js` | WhatsApp, mail, Behance y ubicación. Se actualizan en todo el sitio. |
| `servicios.js` | Servicios, herramientas, etapas del proceso y plazos del formulario. |
| `trabajos.js` | Proyectos que se muestran en la web. |

### Sumar un proyecto nuevo de Behance

En `src/data/trabajos.js` agregá un objeto con el enlace del proyecto y su imagen de portada:

```js
{
  id: '123456789',
  titulo: 'Nombre del proyecto',
  categoria: 'Identidad visual',
  url: 'https://www.behance.net/gallery/123456789/Nombre',
  portada: `${CDN}archivo-de-la-portada.png`,
}
```

Para obtener la portada: en Behance, clic derecho sobre la imagen del proyecto → *Copiar dirección de imagen*, y pegá solo la parte final (el nombre del archivo) después de `${CDN}`.

Las portadas se cargan directamente desde Behance. Si alguna deja de estar disponible, la tarjeta muestra un fondo con el título y sigue llevando al proyecto. Las categorías (“Identidad visual”, “Diseño editorial”…) son editables.

> Los **precios no se muestran** en el sitio: cada presupuesto se arma a medida a partir del pedido.

## Estructura

```
src/
  assets/        logos e imágenes
  components/    Navbar, Footer, QuoteForm, ServiceCard, WorkCard…
  context/       AuthContext (sesión del administrador)
  data/          contenido editable
  firebase/      inicialización de Firebase
  hooks/         usePageTitle, useReveal
  pages/         Home, Servicios, Trabajos, Presupuesto, AdminPage, NotFound
  services/      acceso a Firestore (solicitudes)
  styles/        CSS
firestore.rules  reglas de seguridad de Firestore
vercel.json      redirección para rutas de la SPA
```

## Estilo visual

- **Vidrio líquido**: las tarjetas, la barra de navegación y los paneles usan `.glass` (en `src/styles/base.css`), con variantes `glass--dark`, `glass--lime`, `glass--yellow` y `glass--grey`.
- **Fondo con shader**: `src/components/ShaderBackground.jsx` dibuja con WebGL un campo de color que fluye como líquido (ruido fractal deformado), con los colores de la marca y una luz suave que sigue al cursor. Es un shader propio: el código GLSL está en ese archivo (constante `FRAG`) y la paleta se cambia en el bloque "paleta de la marca". Se renderiza a baja resolución (el navegador lo estira), se mueve con el scroll, se frena si la pestaña está oculta, queda quieto si el sistema pide menos movimiento y, si el dispositivo no tiene WebGL, se ve el degradé del `<body>`. Los estilos del canvas están en `base.css` (sección "Fondo con shader").
- **Cómo trabajo**: `src/components/Proceso.jsx` es una línea de tiempo cuyo trazo se rellena al hacer scroll (`src/hooks/useTimeline.js`). Los pasos se editan en `PROCESO` (`src/data/servicios.js`).
- **Aparición suave**: todo lo que se ve en pantalla está envuelto en `<Reveal>` (`delay` en milisegundos para escalonar).
- **Imágenes**: están en `src/assets/` (WebP de alta resolución) y el logo es un SVG (`logo.svg`, sin la bajada "Graphic & UI Designer"), por lo que se ve nítido en cualquier pantalla.

## Detalles a tener en cuenta

- **Rendimiento**: Firebase pesa bastante, por eso se descarga recién cuando alguien envía el formulario o entra a `/admin`. La carga inicial del sitio no lo incluye.
- **Anti-spam**: el formulario tiene un campo trampa oculto y una espera de 60 segundos entre envíos desde el mismo navegador. Para más protección se puede sumar Firebase App Check.
- **Accesibilidad**: navegación con teclado, enlace “Saltar al contenido”, errores de formulario anunciados a lectores de pantalla y animaciones desactivadas si el sistema pide menos movimiento.
- **Avisos por mail**: hoy los pedidos se ven en `/admin`. Si querés recibir un mail por cada pedido nuevo, se puede agregar con la extensión *Trigger Email* de Firebase.
