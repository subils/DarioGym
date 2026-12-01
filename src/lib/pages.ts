// Páginas que aún no están hechas (orden del dueño, 2026-12-01): cada una sale con un aviso de «página en
// construcción» (src/components/PendingPage.astro) para que ningún enlace dé error. Mismas rutas que en
// WordPress. Cuando se haga una de verdad, quitarla de aquí y crear su página en src/pages.
import { nav } from "./site";
import type { Lang } from "../i18n/ui";

type Title = Record<Lang, string>;

// Las del menú (menos Inicio), con su mismo nombre
const fromNav = nav
  .filter((item) => item.href !== "/")
  .map((item) => ({ slug: item.href.replaceAll("/", ""), title: item.label as Title }));

// Las legales del pie de página
const legal: { slug: string; title: Title }[] = [
  { slug: "aviso-legal", title: { ca: "Avís legal", es: "Aviso legal", en: "Legal notice" } },
  { slug: "politica-de-privacidad", title: { ca: "Política de privacitat", es: "Política de privacidad", en: "Privacy policy" } },
  { slug: "politica-de-cookies", title: { ca: "Política de cookies", es: "Política de cookies", en: "Cookie policy" } },
];

export const pendingPages = [...fromNav, ...legal];

// Para getStaticPaths de src/pages/[page].astro (y las de /ca/ y /en/)
export const pendingPaths = () => pendingPages.map((p) => ({ params: { page: p.slug }, props: { title: p.title } }));
