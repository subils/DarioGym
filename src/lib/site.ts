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
    { days: "Dl–Ds", time: "6:00–23:00" },
    { days: "Dg i festius", time: "8:00–20:00" },
  ],
};

// Mismas rutas que la web de WordPress, para no perder posicionamiento.
export const nav = [
  { label: "Inici", href: "/" },
  { label: "Tarifes", href: "/les-nostres-tarifes/" },
  { label: "Qui som", href: "/sobre-som/" },
  { label: "Què oferim", href: "/que-oferim/" },
//   { label: "Activitats", href: "/activitats-dirigides/" },
  { label: "Contacte", href: "/contact/" },
];

export const cta = { label: "Inscriu-te ara", href: "/uneix-te-ara/" };
