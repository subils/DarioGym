# Dario Gym — web nueva (Astro)

Web pública de Dario Gym (gimnasio en Sitges), que sustituirá a la de WordPress en
https://dariogym.es. **En tres idiomas: castellano en `/` (idioma por defecto desde 2026-12-01, orden del
dueño; antes era el catalán), catalán en `/ca/` e inglés en `/en/`** (i18n de Astro,
`prefixDefaultLocale: false`). Los comentarios del código, en español.

## Idiomas (`src/i18n/ui.ts`)

- Todos los textos de la interfaz están en `ui` (claves `hero.*`, `cta.*`, `act.*`…); los datos con texto
  (`nav`, `site.hours`, actividades) llevan `{ ca, es, en }`. Cada componente saca el idioma con
  `toLang(Astro.currentLocale)`; el script del navegador, del `<html lang>`.
- Rutas: `localePath(lang, "/contact/")` → `/contact/` (es), `/ca/contact/`, `/en/contact/`. Las páginas
  son `src/pages/index.astro` (es), `ca/index.astro` y `en/index.astro`, que montan `HomePage.astro`.
  Para cambiar el idioma por defecto: `defaultLang` en `ui.ts`, `defaultLocale` en `astro.config.mjs` y la
  carpeta de `src/pages`. `switchPath` saca los prefijos de `langs`, sin nombres a mano.
  `Base.astro` pone `<html lang>`, `hreflang` y `og:locale`.
- **Selector con banderas** (orden del dueño, 2026-11-27; antes «CA ES EN»): senyera, España y Reino Unido
  en SVG (`Flag.astro`: Windows no dibuja las banderas emoji); la del idioma actual, con un aro. En
  escritorio van en la **píldora lateral** (ver abajo), no en el navbar. En móvil, al final del menú, con
  el nombre del idioma.

## Píldora lateral del navbar (escritorio, `Navbar.astro`)

- Orden del dueño (2026-11-27): cuando el navbar pasa por encima del botón «Inscriu-te ara» del hero
  (`[data-hero-cta]`), el navbar «escupe» a la derecha una píldora de **vidrio líquido** con los idiomas y
  «Inscriu-te ara»; al volver arriba, se la traga (la misma animación al revés). El botón del hero se
  esconde (se encoge y desenfoca) mientras tanto. **Los idiomas solo se pueden cambiar con la píldora
  fuera** (antes va `inert`). En móvil no hay píldora: los idiomas siguen en el menú.
- Animación con **Motion** (`motion`): un solo muelle mueve `p` (0 = gota bajo el final del navbar, 1 =
  píldora en su sitio) y de él salen la posición (al principio despacio, `p^1,6`), el recorte gota →
  píldora, el aplastamiento según la velocidad y las opacidades. Interrumpir = cambiar el destino
  conservando la velocidad. Solo se escriben `transform`, `clip-path` y `opacity`.
- **Fusión como Apple:** una capa `.goo` detrás (filtro SVG `#nav-goo`: desenfoque + contraste de alfa) con
  dos formas sólidas, el final del navbar y la gota, dibuja el puente de líquido mientras están juntas
  (p < 0,42); luego la píldora de vidrio toma el relevo. El navbar «da un golpe» (scaleX/scaleY) al
  escupirla y al tragársela. Comprobado fotograma a fotograma con un reloj manual en Edge (CDP).
- **Hover de «Inscríbete ahora» de la píldora (2026-12-01, orden del dueño):** el mismo que el del hero
  (ver abajo), al revés de color: el círculo negro se traga el botón dorado y el texto pasa a oro.
- Castellano: textos de la web actual cuando los hay. «Desperta el potencial» → «Despierta el potencial»
  / «Unlock your potential»: traducciones nuestras, pendientes de que el dueño las apruebe.

## Stack

- **Astro 7.3** en `output: "static"`. Fijado en `~7.3.1` porque Astro 7.4 pide Node ≥ 22.23.4 y el
  Mac tiene Node 22.14; al actualizar Node, se puede subir.
- **Tailwind 4** vía `@tailwindcss/vite`. Tokens en `@theme` de `src/styles/global.css`.
- **pnpm 11.22** (`packageManager`). `sharp` y `esbuild` permitidos en `pnpm-workspace.yaml`
  (`allowBuilds`): sin `sharp`, `astro:assets` no optimiza las fotos y el build falla.
- Tipografías autoalojadas por npm: **Onest** variable (Google Fonts; `--font-sans`, todo el texto
  **menos los titulares**: orden del dueño, 2026-11-27; antes Inter, y Archivo en la descripción de
  Coneix-nos) y **Anton** (`--font-display`, los titulares: deportivos, condensados y gruesos, estilo
  Futura Condensed de Nike; un solo peso, ya muy grueso). Sin islas: solo `<script>` pequeños.

## Repositorio y despliegue

- GitHub (público): https://github.com/subils/DarioGym, rama `main`.
- Vercel: proyecto `dario-gym`, conectado al repo (cada push a `main` despliega a producción).
  Producción: https://dario-gym.vercel.app. Aún no apunta a `dariogym.es` (sigue en WordPress).

## Comandos

```
pnpm dev | pnpm build | pnpm preview | pnpm check
```

## Diseño (orden del dueño, 2026-11-27)

- **El hero calca una landing de referencia** («Transform your body», panel 1954 × 1213 px, en
  blanco y negro): navbar en píldora blanca con el activo en negro, titular en dos líneas, botón
  negro, a la derecha texto + píldora y la foto central. **Sin las tarjetas de abajo a la
  izquierda ni la foto de abajo a la derecha** de la referencia: el dueño las quitó (2026-11-27).
- **El marco es el de Mathey** (mathey-fme.vercel.app, repo `subils/Mathey`, `web/src/components/
  marketing/hero.tsx`), con los colores al revés: el hero es un panel claro (`--color-hero:
  #dadada`) dentro de la sección con 8–12 px de margen negro y `rounded-2xl`, y **todo el resto de
  la web es negro**.
- **La navbar cambia al salir del hero** (como Mathey: `IntersectionObserver` sobre `#hero`,
  `rootMargin: -80px`): sobre el hero, píldora blanca y activo negro; sobre negro, vidrio oscuro y
  activo blanco.

## Cómo está hecho el hero (`src/components/Hero.astro`)

- En escritorio (≥ 64 rem) el panel es un contenedor `container-type: size`: cada pieza va en % del
  panel y se dimensiona en `cqw` (1 % del ancho), con las medidas de la referencia (el titular a
  4,56 cqw allí). Así la composición conserva las proporciones a cualquier ancho. La
  sección mide `100svh` con tope `100vw / 1,35`.
- **Eslogan: «Desperta el potencial»** (cambiado por el dueño, 2026-11-27; antes «On neix la
  força», «Aquí ningú entrena sol» y «Transforma el teu cos»). En Anton, en mayúsculas, a 5,8 cqw e
  interlineado 1, en dos líneas («Desperta el / potencial»). Se probaron Inter + Instrument Serif y
  Bricolage Grotesque y el dueño se quedó con Anton: no cambiar la tipografía del titular.
- **Botón de alta:** «Inscriu-te ara» (`cta.label`), negro con la flecha dentro de un círculo en el oro
  del logo (`--color-brand`), el mismo patrón que la píldora de la derecha (orden del dueño, 2026-11-27).
- **Hover de «Inscríbete ahora» y «Llámanos»: el círculo se traga la píldora** (2026-12-01). Como la
  píldora líquida del navbar: el círculo crece desde su sitio y llena el botón con su color (oro en
  «Inscríbete», negro en «Llámanos»); el texto cambia de color cuando el relleno le llega (0,2 s de
  espera). Lleno mientras el cursor siga encima; al quitarlo se recoge (0,34 s). Es un `::before` del
  círculo que escala (`scale` 0 → 13, 0,55 s, `cubic-bezier(0.6, 0, 0.2, 1)`: con ease-out el relleno
  cubría el botón al instante y no se veía crecer), detrás del texto (`z-index: -1` dentro de -body, que
  lleva `isolation` y `overflow: hidden`). Cada botón es un enlace (zona de clic) con una capa interior
  (`.cta-body` / `.pill-body`) que es la que se ve. Con «reducir movimiento», el relleno aparece fundido.
  **Descartado por el dueño ese mismo día:** un bote que aplastaba la píldora (1,022 × 0,94, el golpe del
  navbar), también en versión sostenida y más suave; el `@keyframes bote` de `global.css` ya no se usa.
- **Bloque de la derecha (2026-11-27):** el estilo de la referencia (texto alineado a la derecha y
  píldora). **Solo el horario y «Truca'ns» (orden del dueño, 2026-11-27): las cuotas se quitaron del
  hero.** El **horario** (Dl–Ds 6:00–23:00, Dg i festius 8:00–20:00) va en una rejilla de dos columnas
  para que las horas queden alineadas; debajo, la píldora **«Truca’ns»** con el icono de teléfono en el
  círculo negro, que llama al gimnasio (`site.phoneHref`; `aria-label` con el número). Antes la píldora
  era «Prova un dia per 15 €» (pase de día en DeporWeb) y encima iban la cuota (65 €) y la tarifa
  reducida (40 €); `site.pricing` y `site.dayPass` siguen en `site.ts` para otras páginas. Una tarjeta
  de vidrio con estado «Obert ara» se probó y el dueño la descartó.
- La foto central va apoyada abajo y mide `min(100%, 62.1cqw)` de alto: a toda la altura (en 16:10
  ocupa el 41 % del ancho, como la de la referencia) y limitada por el ancho para que en pantallas
  menos panorámicas no crezca hacia el titular. **Sin placa de logo encima**: el logo de Dario ya va
  impreso en la camiseta del modelo.
- En móvil, las mismas piezas en columna y la foto a todo el ancho, apoyada en el borde de abajo
  del panel. **Composición de móvil (orden del dueño, 2026-11-27): solo el titular, «Inscriu-te ara» y la
  foto; sin horario** (`.info` va con `display: none` por debajo de 64 rem y vuelve en
  escritorio). **«Llámanos» sí sale en móvil (orden del dueño, 2026-12-01)**: una copia (`.pill-m`) en la
  fila `.actions`, al lado de «Inscríbete ahora», los dos a 48 px de alto con círculo de 38 px (la fila
  mide 321 px en castellano). Si el panel no deja 326 px (`@container`, móviles de menos de ~380 px),
  queda solo el círculo del teléfono. En escritorio `.pill-m` se esconde y sigue la del horario. Titular a 16 cqw con interlineado 0,95 (en escritorio sigue a 1) y márgenes de 20 px,
  para que el modelo entre en la primera pantalla.
- **Sin dibujo del gimnasio (orden del dueño, 2026-11-27):** se probó la ilustración `gimnasio.png`
  detrás del modelo (al 16 %, con parallax y un halo que la borraba alrededor de la silueta) y el
  dueño la quitó: el fondo del panel queda liso. `gimnasio.png` se conserva en `src/assets/hero` por
  si se recupera, pero no se usa. No volver a ponerla sin que lo pida.
- **La foto va con su fondo de estudio, que se funde con el panel como en la referencia (orden del
  dueño, 2026-11-27):** el recorte parecía una pegatina, y halo, sombra proyectada, sombra de contacto y
  grano no lo arreglaron (se quitaron). La referencia no recorta: pone la foto entera, con su fondo de
  estudio **más oscuro que el panel** detrás del modelo, y ese fondo se va aclarando con un degradado
  ancho y suave hasta el gris del panel. Antes se probó a subir todo el fondo al gris del panel y a
  fundir los lados con una máscara CSS corta: el dueño lo vio «como un cuadrado», con la sombra
  cortada de golpe. Ahora `scripts/hero-fondo.py` deja **la foto original intacta** en el centro (fondo
  ~#b8 junto al modelo) y le añade lienzo (**300 px por lado y 260 arriba**, sobre 1024 × 1536) en el
  que el fondo pasa al 218 del panel con un *smoothstep* que empieza ya 120 px dentro de la foto; la
  textura del fondo original se apaga hacia sus bordes (queda solo el grano fino) para que el cambio de
  textura no dibuje la vora. Con la máscara de sujeto de Vision (`scripts/hero-mascara.swift`) la
  persona no se toca. **Sin máscara CSS**: el fundido va en la imagen. En CSS se dimensiona la foto
  original y la imagen mide `--pad-top: 1,1693` (1796/1536) veces eso; el lienzo de arriba queda fuera
  del panel o, si la foto no llega arriba (1280 × 1024), se funde sin vora. En móvil sube por detrás
  de la píldora (el texto va con `z-index: 2`). No volver a recortar al modelo. Regenerar:
  `swiftc -O -o /tmp/m scripts/hero-mascara.swift && /tmp/m <foto> /tmp/alpha.png &&
  python3 scripts/hero-fondo.py <foto> /tmp/alpha.png src/assets/hero/modelo-estudio.jpg`.
- **Parallax:** el script del hero pone `--mx`/`--my` (ratón, de −1 a 1, suavizado) y `--sy` (scroll)
  en el panel; el modelo (`.photo-layer`) se mueve ±8 px con el ratón y a 0,12× con el scroll; el
  texto no se mueve. Va en un envoltorio (`.depth`) y no en la imagen, porque `.reveal-in` deja
  `transform` fijado al terminar. Solo con ratón; con «reducir movimiento», nada. `wk` no ejecuta
  `requestAnimationFrame` (página oculta): se comprueba poniendo las variables a mano.
- La navbar de escritorio se alinea con el titular: `left = 12px + 7,17 %` del panel (`--nu`).

## Coneix-nos (`src/components/About.astro`, entre el hero y las actividades)

- Pedido por el dueño (2026-11-27): el «Conócenos» de la web actual con la estética de la nueva. Dos
  columnas: titular en Anton («El teu nou espai / per entrenar.», la segunda línea en oro) a la izquierda y,
  a la derecha, **una descripción corta del gimnasio, sin título** (orden del dueño, 2026-11-27). **Se
  quitaron** el rótulo «Coneix-nos», la entradilla destacada y la fila de datos (6–23 h, actividades, sauna).
- **Descripción discreta** (órdenes del dueño, 2026-11-27): una frase de ~115 caracteres, en Onest como el
  resto, de 17 a 22 px, gris (blanco al 66 %), centrada en el alto del titular. Antes fue un texto largo en
  Inter («cutre») y luego una frase grande en Archivo del mismo alto que el titular («més discret»).
- La columna del titular es algo más ancha (1,15fr) para que «TU NUEVO ESPACIO» no salte de línea.
- **Texto reescrito** (en `ui.ts`, `about.text`): se quitaron «hemos sido reconocidos por nuestra
  excelencia» y «cientos de clientes», porque no hay con qué respaldarlos. Si el dueño los quiere, que los
  confirme.
- Esta sección lleva la separación con el hero (13vw arriba).
- **Coneix-nos y las actividades caben juntas en una pantalla** (orden del dueño, 2026-11-27; su pantalla:
  ~1897 × 1030): el titular mide `--about-title-fs` = `clamp(52px, min(5.4vw, 9.5svh), 104px)` (en
  `global.css`) y la fila de tarjetas, `100svh − 140px (navbar) − 2,24 × titular − 72px`, entre 380 y
  760 px; las actividades van a 48 px del texto. Medido con Edge (titular justo bajo el navbar) en
  1897×1030, 1897×950, 1440×900, 1366×768 y 1280×720: cabe en todas.

## Activitats (`src/components/Activitats.astro`, debajo de Coneix-nos)

- **Composición de una referencia del dueño (2026-11-27, «Train by heart»):** una fila de tarjetas
  altas. **Sin cabecera (orden del dueño, 2026-11-27):** se quitaron la píldora «Avui, …», el titular
  «Entrena en grup, surt més fort», el texto y el botón «Reserva la primera classe»; queda un `h2`
  solo para lectores de pantalla. **Con márgenes a los lados en escritorio** (orden del dueño,
  2026-11-27: de borde a borde se veía saturado), alineados con el titular del hero (7,17 %), y **separada del hero**: 13vw arriba (entre 140 y
  220 px; 104 px en móvil). La activa se abre en grande (foto en
  color, nombre, descripción, «Pròxima classe» y «Reserva aquesta classe») y las demás son tiras en
  blanco y negro con el nombre en vertical. **En negro y oro del logo**: lo claro es solo del hero.
  Entrenament personal va igual que las demás (antes era una tira en oro; el dueño la quitó, 2026-11-27).
- **Datos en `src/lib/activitats.ts`:** las 8 actividades y sus textos salen de
  dariogym.es/activitats-dirigides/ (allí en castellano, aquí traducidos) y el **horario de clases**
  de la imagen de esa página (lunes a viernes). La «pròxima classe» se calcula en el navegador;
  **al entrar se abre en el centro Entrenament personal** (orden del dueño,
  2026-11-27; antes se abría la clase más próxima). Se quitó «45 minutos» del texto de HIIT: el horario dice 60.
- **Fotos (`src/assets/activitats`):** **fotos reales de Pexels** (licencia libre: uso comercial sin
  atribución obligatoria), a 2400 px, elegidas para que se vea el ejercicio de cada actividad. Ids de Pexels
  (`pexels.com/photo/<id>`): GAP 4662331 (sentadillas en grupo), HIIT 7187951 (cuerdas), Tono 29259727
  (sentadilla con barra), Core 4047105 (plancha), Tabata 7676548 (cajón), Estiraments 6926037 (clase de
  estiramientos), Abdominals 3930989 (crunch), Entrenament personal 416754 (entrenador con clienta).
  **El dueño descartó (2026-11-27) las anteriores**: las de la web actual (varias hechas con IA: «se nota
  mucho que es IA») y las de Unsplash. No usar imágenes generadas con IA. Siguen siendo de stock, no del
  gimnasio: lo ideal son fotos reales de las clases. Pexels se busca con curl (`/search/<q>/`, con `-L`;
  el `fetch` de Node recibe otra página). Cada foto tiene su punto de enfoque (`focus` en el componente).
- En móvil: carrusel horizontal con todas las tarjetas abiertas.
- **Escritorio: 5 a la vista (orden del dueño, 2026-11-27; con las 8 seguidas se veía saturado):** la
  abierta en el centro (52 % del ancho) y dos tiras a cada lado, sin flechas; la fila se desliza para
  centrarla. **Con tope, sin bucle** (orden del dueño, 2026-11-27): en los extremos la fila se para y la
  activa se va al borde (HIIT a la izquierda, Abdominals a la derecha), sin huecos. Entrenament personal va
  en el 4.º lugar de la fila (no al final, como en los datos) para abrirse centrada al entrar.
- **Hover con espera** (orden del dueño, 2026-11-27: al instante era brusco): una tira se abre tras **1 s**
  con el ratón encima; mientras, una línea en oro se llena abajo (`.dwell`). Si el ratón se va antes, se
  cancela. Clic y teclado (foco, flechas) abren al momento. Mientras la fila se desliza (450 ms) o sin
  mover el ratón, la tira que queda debajo no empieza a esperar. Probado con Edge por CDP.

## Pie de página (`src/components/Footer.astro`, 2026-12-01)

- Datos del pie de la web oficial con la estética de la nueva. **Rediseño (orden del dueño, 2026-12-01)
  inspirado en tres pies de referencia (Catalis, Droppy, Replo):** a la izquierda logo, descripción y círculos de contacto
  rápido (Instagram, teléfono, email, Maps; el bloque «Empieza hoy.» con botón de alta se quitó, orden
  del dueño, 2026-12-01); a la derecha Contacto, Horario y Enlaces (títulos en blanco,
  sin mayúsculas); abajo © + enlaces legales separados por barras y «Titular · NIF» (`site.legal`).
- **Logo DARIO gigante al final**, cortado por el borde de abajo (se ve el 74 % de las letras): máscara
  `public/logo-wordmark.svg` (las letras doradas de `logo.svg`, sin el lema) sobre un degradado de oro que
  se funde con el negro. Sube al entrar con `animation-timeline: view()` (sin JS; sin soporte, quieto).
- Añadido respecto al pie oficial: la dirección (de su página de contacto) y las páginas del menú. Los
  enlaces legales usan las rutas de WordPress (aún no existen). Textos en `ui.ts` (`foot.*`).

## Fotos (`src/assets/hero`)

- `modelo-estudio.jpg` — **la foto del hero** (1624 × 1796), sale de la que dio el dueño (2026-11-27,
  «Hombre musculoso con logo DARIO.png» en sus descargas, 1024 × 1536): el modelo de espaldas con el logo
  DARIO, sobre fondo de estudio gris (#aaa–#b9b9b9), con el lienzo de fundido añadido por
  `scripts/hero-fondo.py` (ver arriba). Si llega una versión nueva, regenerarla igual; sin recortar.

- `gimnasio.png` — ilustración de la sala (1672 × 941, transparente), dada por el dueño. **No se usa**
  (ver «Sin dibujo del gimnasio»).


## Datos

`src/lib/site.ts`: contacto, horarios, tarifas, pase de día, navegación y CTA. **No inventar datos**: horarios, precios o
cifras salen del gimnasio o de la web actual. Las rutas son las mismas que en WordPress (`/les-nostres-tarifes/`,
`/que-oferim/`, `/activitats-dirigides/`, `/contact/`, `/uneix-te-ara/`) para no
perder posicionamiento. **Las que aún no están hechas salen como «Página en construcción»** (orden del
dueño, 2026-12-01): lista en `src/lib/pages.ts` (las del menú menos Inicio y las legales del pie), rutas
`src/pages/[page].astro` (y en `ca/` y `en/`), diseño en `PendingPage.astro`. Al hacer una de verdad,
quitarla de `pages.ts` y crear su página. Excepción: «Qui som» apunta a `/sobre-som/` (en WordPress era
`/sobre-nosaltres/`): si se mantiene, poner una redirección 301 desde la ruta vieja.
**«Inscríbete ahora» (`cta.href`) apunta al alta de DeporWeb**, el mismo enlace que el botón de la web
oficial (orden del dueño, 2026-12-01; `/uneix-te-ara/` da 404 allí). «Llámanos» usa `site.phoneHref`
(`tel:+34681029565`), el mismo número que la oficial.
## Probar con `wk`

La página se cree oculta: el reloj de las animaciones CSS no avanza (lo que lleva `.reveal-in` sale
invisible) y `requestAnimationFrame` no se ejecuta. Antes de capturar, inyectar
`animation-duration: 0s; animation-delay: 0s` (con `!important`): así las animaciones saltan a su
**estado final**, que es lo que ve el usuario. **No usar `animation: none`**: oculta los estilos que
deja fijados `.reveal-in` al terminar (`opacity: 1`, `transform: none`, `filter: none`) y la captura
no coincide con el navegador real (así pasó con la opacidad del dibujo del gimnasio, ya retirado).

**Ojo con `.reveal-in`:** como deja `opacity`, `transform` y `filter` fijados, esas propiedades no se
pueden poner en el mismo elemento; van en un envoltorio (como `.photo-layer`).
