# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Vecinos de Sitges y alrededores** que buscan un gimnasio cerca para apuntarse.
- **Expats / residentes extranjeros** en Sitges. Por ellos la web necesita castellano e inglés además del
  catalán (hecho: los tres idiomas).

Los socios actuales, los turistas y la gente de temporada no son el público principal (sí existen
productos para ellos: pase de día y bonos).

## Product Purpose

Web pública de Dario Gym, gimnasio en Sitges. Sustituirá a la actual de WordPress en dariogym.es.
Su trabajo es convencer a quien busca gimnasio de que este es el suyo y llevarlo a **contactar o llamar**:
el alta se cierra en persona. Éxito = más llamadas y mensajes de gente interesada en apuntarse.

## Positioning

Lo que distingue a Dario Gym en Sitges (confirmado por el dueño, 2026-11-27):

- **Clases dirigidas**: muchas cada día, de lunes a sábado (GAP, HIIT, Tono, Funcional, Tabata,
  Abdominales y Core…).
- **Instalaciones premium**: sala de peso libre, cardio, sala de clases y sauna.

## Operating Context

- El visitante compara gimnasios de la zona, casi siempre desde el móvil.
- La acción principal es llamar (681 02 95 65) o escribir (info@dariogym.es, Instagram @dariogym.es).
- Las altas y los pagos online van por DeporWeb, la plataforma del gimnasio. La web actual también
  tiene un formulario de registro (`/form/formulario-de-registro/`).
- Horario del gimnasio: Dl–Ds 6:00–23:00; Dg i festius 8:00–20:00.

## Capabilities and Constraints

- Astro 7.3 estático, Tailwind 4 y pnpm. Despliegue en Vercel; cada push a `main` sale a producción
  (dario-gym.vercel.app), que aún no apunta a dariogym.es.
- **Tres idiomas**: castellano (`/`, el idioma por defecto desde 2026-12-01), catalán (`/ca/`) e inglés
  (`/en/`); el inglés y el castellano son necesarios para los expats.
- Las rutas imitan las de WordPress para no perder posicionamiento: `/les-nostres-tarifes/`,
  `/que-oferim/`, `/activitats-dirigides/`, `/contact/`, `/uneix-te-ara/`. «Qui som» apunta a
  `/sobre-som/` (antes `/sobre-nosaltres/`: falta la redirección 301).
- **No inventar datos**: horarios, precios y cifras salen del gimnasio o de la web actual.
- **Sin decidir:**
  - Qué horario de clases es el vigente: el de agosto de 2026 (en la página de actividades) o el
    nuevo de noviembre («ClasesNuevas.jpeg», con Funcional, clases los sábados, y Abdominales y Core
    juntos).
  - A dónde lleva «Inscriu-te ara»: `/uneix-te-ara/` da 404 en la web actual.

## Brand Commitments

- Nombre **Dario Gym**; lema **«Community drives results»**. Logo DARIO en `public/logo.svg`.
- El dueño revisa y decide cada cambio visual. Sus órdenes están registradas en `CLAUDE.md` y son
  vinculantes, por ejemplo: eslogan «Desperta el potencial» en Anton, el hero claro y el resto en
  negro y oro, el modelo sin recortar.

## Evidence on Hand

- Datos reales en `src/lib/site.ts` (contacto, horario, tarifas, pase de día) y en
  `src/lib/activitats.ts` (actividades y horario de clases).
- Tarifas (web actual): 65 €/mes con compromiso de un año; 40 € reducida (menores de 18, mayores de 65,
  estudiantes y funcionarios); pase de día 15 €. Hay más productos en la web actual (99 € sin
  permanencia, trimestral, semestral, anual, bono de 10 accesos, oferta semanal) que aún no están
  recogidos.
- Fotos: el modelo del hero (dada por el dueño) y fotos del gimnasio generadas para la web actual. Las
  fotos de stock (Unsplash) no son del gimnasio.
- **No hay:**
  - testimonios, reseñas, número de socios, nombres de entrenadores ni premios: no inventarlos;
  - fotos reales de las clases. Hay que pedírselas al gimnasio.

## Product Principles

1. **Llevar a la llamada.** Cada página acerca a llamar o escribir; el teléfono siempre a mano.
2. **Las clases son el argumento.** Horario de clases real y al día, visible y fácil de consultar.
3. **Que se vea la calidad de la sala.** Las instalaciones son un argumento de venta: imágenes cuidadas
   y reales antes que de stock.
4. **Verdad antes que adorno.** Solo datos del gimnasio; lo que falta se pide, no se inventa.
5. **Pensada para Sitges y sus expats.** Castellano por defecto, con catalán e inglés a un clic.
