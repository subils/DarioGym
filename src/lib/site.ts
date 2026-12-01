// Datos del gimnasio: lo único que hay que tocar para cambiar textos, horarios o contacto.
// Salen de la web actual (dariogym.es, noviembre de 2026).

export const site = {
  name: "Dario Gym",
  tagline: "Community drives results",
  city: "Sitges",
  url: "https://dariogym.es",
  phone: "681 02 95 65",
  phoneHref: "tel:+34681029565",
  email: "info@dariogym.es",
  instagram: { handle: "@dariogym.es", url: "https://www.instagram.com/dariogym.es/" },
  // Dirección: de dariogym.es/es/contact/ (diciembre de 2026)
  address: {
    street: "Av. Camí dels Capellans, 59-61",
    city: "08870 Sitges, Barcelona",
    mapsHref: "https://www.google.com/maps/search/?api=1&query=Dario+Gym+Av.+Cam%C3%AD+dels+Capellans+59+08870+Sitges",
  },
  // Titular y NIF: los del pie de la web oficial (diciembre de 2026)
  legal: { owner: "Nada Shahbaz", nif: "Y6690809P" },
  // Tarifas (dariogym.es/les-nostres-tarifes/, noviembre de 2026)
  pricing: {
    monthly: "65 €", // cuota principal, con compromiso de 1 año
    reduced: "40 €", // junior (< 18), sénior (> 65), estudiantes y funcionarios
  },
  // Pase de día: la forma más fácil de probar el gimnasio. Se compra en DeporWeb, la plataforma de
  // altas del gimnasio (el mismo enlace que «Comprar» en la página de tarifas actual).
  dayPass: {
    price: "15 €",
    href: "https://deporweb.deporweb.net/altaonline/nueva.aspx?header=true&footer=true&nav=true&lang=es-ES&ref=2299&type=REFSSU8gR1lNfDM3Mg==",
  },
  hours: [
    { days: { ca: "Dl–Ds", es: "Lun–Sáb", en: "Mon–Sat" }, time: "6:00–23:00" },
    { days: { ca: "Dg i festius", es: "Dom y festivos", en: "Sun & holidays" }, time: "8:00–20:00" },
  ],
};

// Mismas rutas que la web de WordPress, para no perder posicionamiento. En catalán e inglés llevan
// delante /ca/ o /en/ (localePath de src/i18n/ui.ts).
export const nav = [
  { label: { ca: "Inici", es: "Inicio", en: "Home" }, href: "/" },
  { label: { ca: "Tarifes", es: "Tarifas", en: "Pricing" }, href: "/les-nostres-tarifes/" },
  { label: { ca: "Qui som", es: "Quiénes somos", en: "About us" }, href: "/sobre-som/" },
  { label: { ca: "Què oferim", es: "Qué ofrecemos", en: "What we offer" }, href: "/que-oferim/" },
  //   { label: …, href: "/activitats-dirigides/" },
  { label: { ca: "Contacte", es: "Contacto", en: "Contact" }, href: "/contact/" },
];

// «Inscríbete ahora»: el mismo enlace de alta en DeporWeb que usa la web oficial (dariogym.es, diciembre
// de 2026; la oficial lo usa igual en los tres idiomas). El texto está en src/i18n/ui.ts («cta.join»).
export const cta = {
  href: "https://deporweb.deporweb.net/altaonline/nueva.aspx?header=true&footer=true&nav=false&lang=es-ES&type=REFSSU8gR1lNfDM3Mg==",
};
