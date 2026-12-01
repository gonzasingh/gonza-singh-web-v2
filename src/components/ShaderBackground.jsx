import { useEffect, useRef } from 'react';

/* Fondo con shader (WebGL): un campo de color que fluye como líquido, con los colores de la marca.
   Shader propio, escrito para este sitio: ruido fractal deformado sobre sí mismo (domain warping),
   brillos de borde y una luz suave que sigue al cursor. Se dibuja a baja resolución y el navegador lo
   estira, que para un degradé sale gratis y cuida la batería.
   - Se mueve un poco con el scroll.
   - Se frena con la pestaña oculta.
   - Con "reducir movimiento" dibuja un solo cuadro quieto.
   - Sin WebGL queda el degradé del <body>. */

const VERT = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`;

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2 uRes;
uniform float uTime;
uniform float uScroll;
uniform vec2 uPtr;
uniform float uPtrA;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = m * p;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float asp = uRes.x / uRes.y;

  // en pantallas verticales (celular) el campo se ve más ancho para que no quede una sola mancha
  float zoom = mix(1.55, 2.3, smoothstep(1.0, 0.45, asp));
  vec2 p = (uv - 0.5) * vec2(asp, 1.0) * zoom;
  p.y -= uScroll * 0.42;

  float t = uTime * 0.055;

  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, 1.3) - vec2(t, 0.0)));
  vec2 r = vec2(
    fbm(p + 2.7 * q + vec2(1.7, 9.2) + 1.3 * t),
    fbm(p + 2.7 * q + vec2(8.3, 2.8) - 1.1 * t)
  );
  float f = fbm(p + 2.7 * r);

  // paleta de la marca
  vec3 ink  = vec3(0.008, 0.027, 0.039);  // #02070a
  vec3 deep = vec3(0.010, 0.075, 0.170);
  vec3 blue = vec3(0.043, 0.341, 0.769);  // #0b57c4
  vec3 cyan = vec3(0.153, 0.714, 1.000);  // #27b6ff
  vec3 lime = vec3(0.749, 0.910, 0.259);  // #bfe842
  vec3 sun  = vec3(0.996, 0.898, 0.302);  // #fee54d

  vec3 col = mix(ink, deep, smoothstep(0.12, 0.65, f));
  col = mix(col, blue * 0.70, smoothstep(0.42, 0.86, f) * smoothstep(0.28, 0.78, q.x) * 0.85);
  col += cyan * 0.15 * smoothstep(0.52, 0.92, r.y) * smoothstep(0.38, 0.8, f);
  col += lime * 0.11 * smoothstep(0.56, 0.95, r.x * (0.4 + q.y) * 1.8);
  col += sun  * 0.07 * smoothstep(0.78, 1.00, r.x * r.y * 2.2);

  // vetas de seda: bandas finas que siguen el flujo
  float veta = 0.5 + 0.5 * sin(f * 17.0 + r.x * 7.0 + uTime * 0.16);
  col += mix(blue, cyan, f) * 0.05 * pow(veta, 5.0) * smoothstep(0.30, 0.70, f);

#ifdef HAS_DERIV
  // brillo en los bordes del relieve, como un líquido con luz rasante
  float g = length(vec2(dFdx(f), dFdy(f))) * uRes.y * 0.05;
  col += mix(cyan, lime, smoothstep(0.62, 0.95, r.x)) * clamp(g, 0.0, 1.0) * 0.10;
#endif

  // luz que acompaña al cursor
  vec2 d = (uv - uPtr) * vec2(asp, 1.0);
  col += mix(cyan, lime, 0.45) * 0.10 * uPtrA * exp(-dot(d, d) * 9.0);

  // viñeta suave: los bordes quedan más oscuros
  vec2 c = uv - 0.5;
  col *= 1.0 - 0.38 * dot(c, c) * 1.7;

  // un poco de ruido para que los degradés oscuros no hagan escalones
  col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 120.0;

  gl_FragColor = vec4(col, 1.0);
}
`;

const FOTO_QUIETA = 21; // segundo del shader que se muestra con "reducir movimiento"

function compilar(gl, tipo, fuente) {
  const sh = gl.createShader(tipo);
  gl.shaderSource(sh, fuente);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(sh);
    gl.deleteShader(sh);
    throw new Error(log || 'No se pudo compilar el shader');
  }
  return sh;
}

export default function ShaderBackground() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;

    let gl = null;
    try {
      gl = canvas.getContext('webgl', {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'low-power',
      });
    } catch {
      gl = null;
    }
    if (!gl) {
      canvas.hidden = true; // queda el degradé del body
      return undefined;
    }

    const reducir = window.matchMedia?.('(prefers-reduced-motion: reduce)') ?? { matches: false };
    let programa = null;
    let u = {};
    let raf = 0;
    let ultimo = 0;
    let muerto = false;
    const inicio = performance.now();
    let scroll = 0;
    let scrollObj = 0;
    const ptr = { x: 0.5, y: 0.5, ox: 0.5, oy: 0.5, a: 0, ao: 0 };
    const medido = { w: 0, h: 0 };

    function iniciar() {
      const deriv = gl.getExtension('OES_standard_derivatives');
      const cabecera = (deriv ? '#extension GL_OES_standard_derivatives : enable\n#define HAS_DERIV\n' : '');
      const vs = compilar(gl, gl.VERTEX_SHADER, VERT);
      const fs = compilar(gl, gl.FRAGMENT_SHADER, cabecera + FRAG);
      programa = gl.createProgram();
      gl.attachShader(programa, vs);
      gl.attachShader(programa, fs);
      gl.bindAttribLocation(programa, 0, 'a');
      gl.linkProgram(programa);
      if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(programa) || 'No se pudo enlazar el shader');
      }
      gl.useProgram(programa);

      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); // un triángulo que cubre todo
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

      u = {
        res: gl.getUniformLocation(programa, 'uRes'),
        time: gl.getUniformLocation(programa, 'uTime'),
        scroll: gl.getUniformLocation(programa, 'uScroll'),
        ptr: gl.getUniformLocation(programa, 'uPtr'),
        ptrA: gl.getUniformLocation(programa, 'uPtrA'),
      };
    }

    // resolución baja: es un degradé, no hace falta más
    function ajustar() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const k = Math.min(0.75, 800 / Math.max(w, h));
      const cw = Math.max(2, Math.round(w * k));
      const ch = Math.max(2, Math.round(h * k));
      // en celular la barra del navegador cambia el alto al hacer scroll: solo se rehace si el cambio es grande
      const cambioAncho = cw !== medido.w;
      const cambioAlto = Math.abs(ch - medido.h) > 120 * k;
      if (cambioAncho || cambioAlto) {
        medido.w = cw;
        medido.h = ch;
        canvas.width = cw;
        canvas.height = ch;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    }

    function dibujar(seg) {
      gl.uniform2f(u.res, canvas.width, canvas.height);
      gl.uniform1f(u.time, seg);
      gl.uniform1f(u.scroll, scroll);
      gl.uniform2f(u.ptr, ptr.x, ptr.y);
      gl.uniform1f(u.ptrA, ptr.a);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!canvas.classList.contains('is-ready')) canvas.classList.add('is-ready');
    }

    function cuadro(ahora) {
      raf = requestAnimationFrame(cuadro);
      if (ahora - ultimo < 30) return; // ~30 cuadros por segundo alcanzan para un movimiento lento
      ultimo = ahora;
      scrollObj = window.scrollY / Math.max(1, window.innerHeight);
      scroll += (scrollObj - scroll) * 0.07;
      ptr.x += (ptr.ox - ptr.x) * 0.06;
      ptr.y += (ptr.oy - ptr.y) * 0.06;
      ptr.a += (ptr.ao - ptr.a) * 0.05;
      dibujar((ahora - inicio) / 1000);
    }

    function arrancar() {
      cancelAnimationFrame(raf);
      if (muerto) return;
      if (reducir.matches) {
        ajustar();
        scroll = 0;
        ptr.a = 0;
        dibujar(FOTO_QUIETA);
        return;
      }
      if (document.hidden) return;
      raf = requestAnimationFrame(cuadro);
    }

    function alRedimensionar() {
      ajustar();
      if (reducir.matches) dibujar(FOTO_QUIETA);
    }

    function alMover(e) {
      if (e.pointerType !== 'mouse') return;
      ptr.ox = e.clientX / window.innerWidth;
      ptr.oy = 1 - e.clientY / window.innerHeight;
      ptr.ao = 1;
    }

    const alSalir = () => {
      ptr.ao = 0;
    };
    const alVisibilidad = () => arrancar();
    const alPerder = (e) => {
      e.preventDefault();
      cancelAnimationFrame(raf);
    };
    const alRecuperar = () => {
      try {
        iniciar();
        ajustar();
        arrancar();
      } catch {
        canvas.hidden = true;
      }
    };

    try {
      iniciar();
    } catch (err) {
      console.warn('[fondo] shader desactivado:', err.message);
      canvas.hidden = true;
      return undefined;
    }

    ajustar();
    arrancar();

    window.addEventListener('resize', alRedimensionar);
    window.addEventListener('pointermove', alMover, { passive: true });
    document.documentElement.addEventListener('pointerleave', alSalir);
    document.addEventListener('visibilitychange', alVisibilidad);
    reducir.addEventListener?.('change', arrancar);
    canvas.addEventListener('webglcontextlost', alPerder);
    canvas.addEventListener('webglcontextrestored', alRecuperar);

    return () => {
      muerto = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', alRedimensionar);
      window.removeEventListener('pointermove', alMover);
      document.documentElement.removeEventListener('pointerleave', alSalir);
      document.removeEventListener('visibilitychange', alVisibilidad);
      reducir.removeEventListener?.('change', arrancar);
      canvas.removeEventListener('webglcontextlost', alPerder);
      canvas.removeEventListener('webglcontextrestored', alRecuperar);
      // al salir de la página se libera el contexto (si el canvas sigue en el DOM es el doble montaje de desarrollo: se deja)
      if (!canvas.isConnected) gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, []);

  return <canvas ref={ref} className="shader-bg" aria-hidden="true" />;
}
