# 🔴 FullEnergy — Landing page para gimnasio

**Demo en vivo:** https://gabrielcamacho19.github.io/FullEnergy/

![Build](https://img.shields.io/badge/build-Vite%20%2B%20React%2019-FF3838?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat-square)
![Animación](https://img.shields.io/badge/GSAP%20%2B%20Framer%20Motion-Lenis-0A0A0A?style=flat-square)
![Lighthouse](https://img.shields.io/badge/Lighthouse-100%20%2F%20100%20%2F%20100-brightgreen?style=flat-square)

![Preview del hero](docs/preview-hero.jpg)

Landing inmersiva y animada para el gimnasio **FullEnergy**
([@fullenergy_col](https://www.instagram.com/fullenergy_col/)), con la identidad
visual real de la marca: rojo / negro / blanco, tagline **«Desafía tus límites»**,
planes **Eagle, Lion y Shark** y agenda por la app **CrossHero**.

Mensaje central: **en FullEnergy NO entrenas solo — es entrenamiento acompañado**
(valoración física, plan semi-personalizado, entrenador a tu lado y seguimiento constante).

> Sin backend, sin base de datos y sin API real: todo el contenido vive en
> `src/data/content.ts` y el formulario de contacto simula el envío.

### 💼 ¿Quieres una página así para tu negocio?

Esta landing muestra el nivel de detalle que entrego como portafolio:
animaciones al hacer scroll (GSAP + Framer Motion + Lenis), diseño responsive,
accesibilidad AA, SEO y deploy automático. Escríbeme por GitHub
([@gabrielcamacho19](https://github.com/gabrielcamacho19)) y la adaptamos a tu marca.

## Inicio rápido

```bash
npm install
npm run dev      # desarrollo → http://localhost:5173
npm run build    # build de producción → dist/
npm run preview  # previsualizar el build
npm run lint     # ESLint
npm run format   # Prettier
```

> En PowerShell (Windows) puede que debas usar `npm.cmd` si tu política de
> ejecución bloquea `npm.ps1`: `npm.cmd install`, `npm.cmd run dev`, etc.

## Deploy (GitHub Pages)

El sitio se despliega solo al hacer push a `main` (workflow
`.github/workflows/deploy.yml`): **https://gabrielcamacho19.github.io/FullEnergy/**

Para usar el dominio `fullenergy.is-cool.dev` (Open Domains), cuando esté aprobado:

1. DNS: `CNAME` → `gabrielcamacho19.github.io` (TTL 3600), o `A` → `185.199.108.153`,
   `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
2. Crea `public/CNAME` con el texto `fullenergy.is-cool.dev`, haz commit y push.
3. En GitHub → Settings → Pages → Custom domain: `fullenergy.is-cool.dev` y activa
   **Enforce HTTPS** cuando el certificado esté listo.

El build usa rutas relativas (`base: './'`), así que el mismo `dist/` funciona
en `github.io/FullEnergy/` y en el dominio raíz.

## Stack

- **Vite + React 19 + TypeScript** (strict, sin `any` en la lógica)
- **Tailwind CSS 3** — tokens en `tailwind.config.js` y variables en `src/index.css`
- **Framer Motion** — reveals, menú móvil, acordeón, carruseles, spring physics
- **GSAP + ScrollTrigger** — sección *scrollytelling* pineada (recorrido por zonas)
- **Lenis** — smooth scroll integrado con el ticker de GSAP
- **lucide-react** + SVG propios (`EquipmentArt`, iconos de marca en `BrandIcons`)
- **react-hook-form + zod** — formulario de contacto con validación
- **Code-splitting**: `Facilities`, `Transformations` y `Calculator` se cargan lazy;
  chunks `vendor` / `motion` separados en `vite.config.ts`

## Estructura

```
index.html                  SEO (es_CO), Open Graph, fuentes Google
public/favicon.svg          Rayo FullEnergy
src/
  data/content.ts           ★ TODO el contenido editable (precios, fotos, textos…)
  hooks/useLenis.ts         Smooth scroll + anchors + GSAP ticker
  components/               Logo, Reveal, Counter, Magnetic, Cursor, Preloader,
                            Marquee, SectionHeading, EquipmentArt, WhatsAppFloat
  sections/                 Navbar, Hero, Scrollytelling, Accompanied, Services,
                            Facilities, Transformations, Plans, Team, Calculator,
                            Schedules, Faq, FinalCta, Contact, Footer
  assets/README.md          Cómo_sustituir medios por archivos locales
  index.css                 Sistema de diseño (tokens, grain, outline text, glow…)
tailwind.config.js          Paleta y tipografías
```

## Sistema de diseño

| Token      | Valor     | Uso                              |
| ---------- | --------- | -------------------------------- |
| `void`     | `#0A0A0A` | Fondo principal                  |
| `graphite` | `#151515` | Secciones alternas / paneles     |
| `volt`     | `#FF3838` | Rojo de marca FullEnergy (acento) |
| `flame`    | `#FF3D2E` | Rojo energía (secundario)        |
| `bone`     | `#F4F4EF` | Texto principal                  |
| `smoke`    | `#8A8A8A` | Texto secundario                 |

- **Títulos:** Bebas Neue (display condensada) · **Subtítulos:** Oswald · **Texto:** Inter
- Formas: diagonales (`clip-tag`), círculos-patrón de puntos, texto gigante *outline*,
  grain sutil global, degradado volt→flame y glows neón.

## Secciones (16)

1. **Navbar** fija transparente→sólida, barra de progreso de scroll, CTA magnético y menú móvil de pantalla completa.
2. **Hero** con video en loop, título letra por letra “NO ENTRENES SOLO”, contadores animados, parallax con mouse y scroll. Botones WhatsApp / Ver planes.
3. **Scrollytelling pineado** (GSAP): mancuernas, máquinas, bici y kettlebell rotan/escalan con el scroll; barra lateral Peso libre → Máquinas → Cardio → Funcional.
4. **Entrenamiento acompañado**: timeline de 4 pasos con línea animada, foto con parallax y comparativo “Gimnasio solo vs FullEnergy”.
5. **Marquee** infinito `FUERZA • DISCIPLINA • COMUNIDAD • ENERGÍA` (+ fila outline inversa).
6. **Servicios**: 7 tarjetas con tilt 3D y video al pasar el cursor (poster + `preload="metadata"`).
7. **Instalaciones**: carrusel horizontal con flechas y lightbox (teclado: ← → Esc).
8. **Transformaciones**: slider antes/después arrastrable (accesible con teclado) y testimonios en carrusel con estrellas y autoplay pausable.
9. **Planes** (reales de Instagram): **Eagle** $185.000 mensualidad · **Lion** $520.000 / 3 meses · **Shark** $990.000 / 6 meses, con mascotas águila/león/tiburón, equivalencia mensual y franja «Agenda tu entrenamiento por la app CrossHero».
10. **Equipo**: tarjetas con foto, especialidad, bio al hover y enlace a Instagram.
11. **Calculadora IMC + calorías** (Mifflin-St Jeor) con resultados animados y CTA que prellena el WhatsApp.
12. **Horarios**: horarios reales de apertura, tabs por día (hoy marcado, domingo cerrado), intensidades y cupos; agenda por CrossHero o WhatsApp.
13. **FAQ**: acordeón animado accesible.
14. **CTA final** con marquee outline, rayo giratorio circular y fondo animado.
15. **Contacto**: formulario validado (zod) con éxito simulado, mapa de Bogotá, Instagram y horarios.
16. **Footer** completo + botón flotante de WhatsApp.

**Extras:** preloader con barra de energía, cursor personalizado (solo escritorio),
botones magnéticos, micro-interacciones, `prefers-reduced-motion` respetado en
todas las animaciones, HTML semántico, focos visibles y `aria-labels`.

## ⚠ Qué reemplazar antes de publicar

Todo está centralizado en **`src/data/content.ts`** salvo el logo:

- [ ] **Logo real** — `src/components/Logo.tsx` (hoy: monograma FE recreado como el de Instagram) y `public/favicon.svg`.
- [x] **WhatsApp real** — `312 493 3736`, tomado de los posts de Instagram.
- [x] **Precios reales** — planes Eagle/Lion/Shark del post «Ponte en forma».
- [x] **Dirección y horarios reales** — Calle 160 #58C-18, Bogotá; Lun–Jue 5–10 a.m. / 4–9 p.m., Vie 5–10 / 4–8, Sáb 7–10 a.m. (grupales), Dom cerrado.
- [ ] **Fotos y videos** — `IMAGES`, `VIDEOS`, `GALLERY`, `SERVICES`, `TEAM`
      (hoy Unsplash/Pexels libres; ver `src/assets/README.md` para usar archivos locales).
- [ ] **Equipo, horarios, testimonios, FAQ y textos** — arreglos `TEAM`, `SCHEDULES`, `TESTIMONIALS`, `FAQS`, contadores `COUNTERS`.
- [ ] **Formulario real** — en `src/sections/Contact.tsx` (`onSubmit` simula el envío);
      conectar ahí el endpoint o servicio de correo que se use.
- [ ] **Foto antes/después** — `IMAGES.transformation` es la misma foto con filtros
      (ilustrativa); reemplazar por fotos reales de transformación con consentimiento.

Datos de marca (colores rojo/negro/blanco, logo FE, tagline «Desafía tus límites», planes, dirección, horarios y WhatsApp) tomados del perfil y posts públicos de Instagram [@fullenergy_col](https://www.instagram.com/fullenergy_col/).

Medios de ejemplo: fotos de Unsplash y videos de Pexels (licencias libres).
El video del hero y los de servicios usan la variante HD 1080p de Pexels verificada por URL.

## Notas de rendimiento / accesibilidad

- Imágenes con `loading="lazy"` y `alt` descriptivo; videos fuera del hero con poster y `preload="metadata"`.
- Secciones pesadas con `React.lazy` + code-splitting.
- Verificado con Lighthouse sobre el build: **Accesibilidad 100 · SEO 100 · Best Practices 100**, sin errores en consola.
- Responsive mobile-first ( probado conceptualmente en 360 / 768 / 1024 / 1440 px).
- Contraste AA sobre fondos oscuros (rojo `#FF3838` y bone `#F4F4EF` sobre `#0A0A0A`),
  navegación por teclado en menú, lightbox, slider antes/después, tabs y acordeón.
