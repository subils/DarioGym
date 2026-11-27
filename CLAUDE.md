# Dario Gym — web nueva (Astro)

Web pública de Dario Gym (gimnasio en Sitges), que sustituirá a la de WordPress en
https://dariogym.es. El contenido visible está en **catalán** (la web actual también ofrece ES y EN:
pendiente de decidir el i18n). Los comentarios del código, en español.

## Stack

- **Astro 7.3** en `output: "static"`. Fijado en `~7.3.1` porque Astro 7.4 pide Node ≥ 22.23.4 y el
  Mac tiene Node 22.14; al actualizar Node, se puede subir.
- **Tailwind 4** vía `@tailwindcss/vite`. Tokens en `@theme` de `src/styles/global.css`.
- **pnpm 11.22** (`packageManager`). `sharp` y `esbuild` permitidos en `pnpm-workspace.yaml`
  (`allowBuilds`): sin `sharp`, `astro:assets` no optimiza las fotos y el build falla.
- Tipografías autoalojadas por npm: **Inter** variable (texto) y **Anton** (`--font-display`, la
  segunda tipografía: titulares deportivos, condensados y gruesos, estilo Futura Condensed de Nike;
  un solo peso, ya muy grueso). Sin islas: solo `<script>` pequeños en los componentes.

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
  foto; sin horario ni «Truca’ns»** (`.info` va con `display: none` por debajo de 64 rem y vuelve en
  escritorio). Titular a 16 cqw con interlineado 0,95 (en escritorio sigue a 1) y márgenes de 20 px,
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
perder posicionamiento; aún no existen. Excepción: «Qui som» apunta a `/sobre-som/` (en WordPress era
`/sobre-nosaltres/`): si se mantiene, poner una redirección 301 desde la ruta vieja.
`/uneix-te-ara/` (el CTA principal) da 404 en la web actual: el alta real es
`/form/formulario-de-registro/` (o DeporWeb). Decidir a dónde apunta antes de publicar.

## Probar con `wk`

La página se cree oculta: el reloj de las animaciones CSS no avanza (lo que lleva `.reveal-in` sale
invisible) y `requestAnimationFrame` no se ejecuta. Antes de capturar, inyectar
`animation-duration: 0s; animation-delay: 0s` (con `!important`): así las animaciones saltan a su
**estado final**, que es lo que ve el usuario. **No usar `animation: none`**: oculta los estilos que
deja fijados `.reveal-in` al terminar (`opacity: 1`, `transform: none`, `filter: none`) y la captura
no coincide con el navegador real (así pasó con la opacidad del dibujo del gimnasio, ya retirado).

**Ojo con `.reveal-in`:** como deja `opacity`, `transform` y `filter` fijados, esas propiedades no se
pueden poner en el mismo elemento; van en un envoltorio (como `.photo-layer`).
