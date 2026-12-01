// Idiomas de la web: castellano (por defecto, en «/»; orden del dueño, 2026-12-01, antes era el
// catalán), catalán («/ca/») e inglés («/en/»). Si se cambia el idioma por defecto, cambiarlo también
// en astro.config.mjs y mover la carpeta de src/pages.
// Aquí van todos los textos de la interfaz; los datos del gimnasio siguen en src/lib.

export const langs = ["ca", "es", "en"] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = "es";

export const langNames: Record<Lang, string> = { ca: "Català", es: "Castellano", en: "English" };

// Lo que da Astro.currentLocale (o el atributo lang del <html> en el navegador) → un idioma válido
export const toLang = (v: string | undefined | null): Lang =>
  (langs as readonly string[]).includes(v ?? "") ? (v as Lang) : defaultLang;

// Ruta de una página en un idioma: «/» y «/contact/» en el idioma por defecto; «/ca/…» y «/en/…» en
// los otros
export const localePath = (lang: Lang, path = "/") => {
  const p = path.startsWith("/") ? path : `/${path}`;
  return lang === defaultLang ? p : `/${lang}${p === "/" ? "/" : p}`;
};

// La misma página en otro idioma (para el selector de idioma y los hreflang)
export const switchPath = (pathname: string, to: Lang) => {
  // Quita el prefijo del idioma actual (cualquiera que no sea el de por defecto)
  const prefixes = langs.filter((l) => l !== defaultLang).join("|");
  const rest = pathname.replace(new RegExp(`^/(${prefixes})(?=/|$)`), "") || "/";
  return localePath(to, rest);
};

export const ui = {
  ca: {
    "meta.title": "Dario Gym — Gimnàs a Sitges",
    "meta.description":
      "Entrenament funcional, classes dirigides i entrenament personal a Sitges. Sala de pes lliure, màquines, cardio i sauna.",
    "meta.skip": "Vés al contingut",
    "nav.label": "Principal",
    "nav.menu": "Menú",
    "nav.lang": "Idioma",
    "hero.title1": "Desperta el",
    "hero.title2": "potencial",
    "hero.photoAlt": "Atleta d’esquena amb una samarreta de Dario Gym",
    "cta.join": "Inscriu-te ara",
    "cta.call": "Truca’ns",
    "cta.callAria": "Truca’ns al",
    "foot.text": "Entrenament funcional, classes dirigides i entrenament personal a Sitges. Sala de pes lliure, cardio i seguiment real.",
    "foot.contact": "Contacte",
    "foot.hours": "Horari",
    "foot.links": "Enllaços",
    "foot.label": "Peu de pàgina",
    "foot.rights": "Tots els drets reservats.",
    "foot.legal": "Avís legal",
    "foot.privacy": "Política de privacitat",
    "foot.cookies": "Política de cookies",
    "foot.owner": "Titular",
    "foot.mail": "Escriu-nos",
    "foot.map": "Com arribar-hi",
    "foot.follow": "Segueix-nos a Instagram",
    "pending.badge": "Pàgina en construcció",
    "pending.text": "Aquesta pàgina encara s’ha de personalitzar. Aviat hi trobaràs tota la informació.",
    "pending.meanwhile": "Mentrestant, truca’ns o vine a veure’ns.",
    "pending.back": "Tornar a l’inici",
    "act.title": "Activitats dirigides",
    "act.see": "Veure",
    "act.perWeek": "classes/setmana",
    "act.personalMeta": "Sessions 1 a 1 · Amb cita prèvia",
    "act.personalTop": "1 a 1",
    "act.byAppt": "Amb cita",
    "act.yourTime": "A la teva hora",
    "act.schedule": "Horari",
    "act.tailored": "A mida",
    "act.next": "Pròxima classe",
    "act.book": "Reserva aquesta classe",
    "day.today": "Avui",
    "day.tomorrow": "Demà",
    // Coneix-nos: el «Conócenos» de la web actual, reescrito y más corto (sin «reconeguts per
    // l’excel·lència» ni «centenars de clients»: no hay con qué respaldarlo)
    "about.title1": "El teu nou espai",
    "about.title2": "per entrenar.",
    "about.text":
      "Un gimnàs a Sitges amb classes dirigides cada dia, entrenament personal i sauna. I un equip proper que t’acompanya.",
  },
  es: {
    "meta.title": "Dario Gym — Gimnasio en Sitges",
    "meta.description":
      "Entrenamiento funcional, clases dirigidas y entrenamiento personal en Sitges. Sala de peso libre, máquinas, cardio y sauna.",
    "meta.skip": "Ir al contenido",
    "nav.label": "Principal",
    "nav.menu": "Menú",
    "nav.lang": "Idioma",
    "hero.title1": "Despierta el",
    "hero.title2": "potencial",
    "hero.photoAlt": "Atleta de espaldas con una camiseta de Dario Gym",
    "cta.join": "Inscríbete ahora",
    "cta.call": "Llámanos",
    "cta.callAria": "Llámanos al",
    "foot.text": "Entrenamiento funcional, clases dirigidas y entrenamiento personal en Sitges. Sala de peso libre, cardio y seguimiento real.",
    "foot.contact": "Contacto",
    "foot.hours": "Horario",
    "foot.links": "Enlaces",
    "foot.label": "Pie de página",
    "foot.rights": "Todos los derechos reservados.",
    "foot.legal": "Aviso legal",
    "foot.privacy": "Política de privacidad",
    "foot.cookies": "Política de cookies",
    "foot.owner": "Titular",
    "foot.mail": "Escríbenos",
    "foot.map": "Cómo llegar",
    "foot.follow": "Síguenos en Instagram",
    "pending.badge": "Página en construcción",
    "pending.text": "Esta página todavía se tiene que personalizar. Muy pronto encontrarás aquí toda la información.",
    "pending.meanwhile": "Mientras tanto, llámanos o ven a vernos.",
    "pending.back": "Volver al inicio",
    "act.title": "Actividades dirigidas",
    "act.see": "Ver",
    "act.perWeek": "clases/semana",
    "act.personalMeta": "Sesiones 1 a 1 · Con cita previa",
    "act.personalTop": "1 a 1",
    "act.byAppt": "Con cita",
    "act.yourTime": "A tu hora",
    "act.schedule": "Horario",
    "act.tailored": "A medida",
    "act.next": "Próxima clase",
    "act.book": "Reserva esta clase",
    "day.today": "Hoy",
    "day.tomorrow": "Mañana",
    "about.title1": "Tu nuevo espacio",
    "about.title2": "para entrenar.",
    "about.text":
      "Un gimnasio en Sitges con clases dirigidas cada día, entrenamiento personal y sauna. Y un equipo cercano que te acompaña.",
  },
  en: {
    "meta.title": "Dario Gym — Gym in Sitges",
    "meta.description":
      "Functional training, group classes and personal training in Sitges. Free weights, machines, cardio and sauna.",
    "meta.skip": "Skip to content",
    "nav.label": "Main",
    "nav.menu": "Menu",
    "nav.lang": "Language",
    "hero.title1": "Unlock your",
    "hero.title2": "potential",
    "hero.photoAlt": "Athlete from behind wearing a Dario Gym T-shirt",
    "cta.join": "Join now",
    "cta.call": "Call us",
    "cta.callAria": "Call us on",
    "foot.text": "Functional training, group classes and personal training in Sitges. Free weights, cardio and real follow-up.",
    "foot.contact": "Contact",
    "foot.hours": "Opening hours",
    "foot.links": "Links",
    "foot.label": "Footer",
    "foot.rights": "All rights reserved.",
    "foot.legal": "Legal notice",
    "foot.privacy": "Privacy policy",
    "foot.cookies": "Cookie policy",
    "foot.owner": "Owner",
    "foot.mail": "Email us",
    "foot.map": "Get directions",
    "foot.follow": "Follow us on Instagram",
    "pending.badge": "Page under construction",
    "pending.text": "This page still needs to be customised. All the information will be here very soon.",
    "pending.meanwhile": "In the meantime, give us a call or come and see us.",
    "pending.back": "Back to home",
    "act.title": "Group classes",
    "act.see": "See",
    "act.perWeek": "classes/week",
    "act.personalMeta": "1-to-1 sessions · By appointment",
    "act.personalTop": "1:1",
    "act.byAppt": "By appt.",
    "act.yourTime": "On your schedule",
    "act.schedule": "Schedule",
    "act.tailored": "Tailored",
    "act.next": "Next class",
    "act.book": "Book this class",
    "day.today": "Today",
    "day.tomorrow": "Tomorrow",
    "about.title1": "Your new place",
    "about.title2": "to train.",
    "about.text":
      "A gym in Sitges with group classes every day, personal training and a sauna. And a friendly team that’s with you all the way.",
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)["ca"];
export const useT = (lang: Lang) => (key: UiKey) => ui[lang][key];

// Días de la semana (0 = domingo, como Date.getDay())
export const dayNames: Record<Lang, string[]> = {
  ca: ["Diumenge", "Dilluns", "Dimarts", "Dimecres", "Dijous", "Divendres", "Dissabte"],
  es: ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"],
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
};
// Abreviaturas de lunes a viernes y del rango completo
export const weekdayShort: Record<Lang, string[]> = {
  ca: ["Dl", "Dt", "Dc", "Dj", "Dv"],
  es: ["Lu", "Ma", "Mi", "Ju", "Vi"],
  en: ["Mon", "Tue", "Wed", "Thu", "Fri"],
};
export const weekdayRange: Record<Lang, string> = { ca: "Dl–Dv", es: "Lu–Vi", en: "Mon–Fri" };
