import type { TemplateWords, Words } from "../words";

/** One person's list of everything they ever finished, in the order they finished it. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Archive of things I made",
    heroLead: "Last updated 13 Nov. Mostly websites, some zines, one chair.",
    primary: "or just write a letter",
    secondary: "Go",
    cardTitle: "the chair",
    cardBody: "Plywood, 11 screws, two of them the wrong size. It has held my uncle, a printer and most of a wedding cake. The drawings are in the zip. If you build one, send a photo.",
    specimenHeading: "Times, because it was already there",
    specimenBody: "Courier for the years.",
    label: "Contact",
    placeholder: "you@example.org",
    helper: "This site has no cookies, no fonts and no JavaScript.",
  },
  es: {
    heroTitle: "Archivo de cosas que hice",
    heroLead: "Actualizado el 13 nov. Casi todo son sitios web, algunos fanzines y una silla.",
    primary: "o mándame una carta",
    secondary: "Ir",
    cardTitle: "la silla",
    cardBody: "Contrachapado, 11 tornillos, dos de la medida equivocada. Ha sostenido a mi tío, una impresora y casi todo un pastel de bodas. Los planos están en el zip. Si haces una, mándame una foto.",
    specimenHeading: "Times, porque ya estaba ahí",
    specimenBody: "Courier para los años.",
    label: "Contacto",
    placeholder: "tu@example.org",
    helper: "Este sitio no tiene cookies, ni fuentes, ni JavaScript.",
  },
};

type Row = { year: string; name: string; note: string; seen?: boolean };

/** `date` and `link` are phrases inside heroLead: the first is highlighted, the second is a link. */
export const page: Words<{ date: string; link: string; rows: Row[] }> = {
  en: {
    date: "13 Nov",
    link: "one chair",
    rows: [
      { year: "2025", name: "radio-garden-clone", note: "html, one evening" },
      { year: "2024", name: "zine no. 4 (pdf)", note: "xerox, 24 pages" },
      { year: "2024", name: "bus-stop-timer", note: "works offline", seen: true },
      { year: "2023", name: "the chair", note: "plywood, 11 screws" },
    ],
  },
  es: {
    date: "13 nov",
    link: "una silla",
    rows: [
      { year: "2025", name: "radio-garden-clone", note: "html, una noche" },
      { year: "2024", name: "fanzine n.º 4 (pdf)", note: "fotocopia, 24 páginas" },
      { year: "2024", name: "reloj-de-autobuses", note: "funciona sin conexión", seen: true },
      { year: "2023", name: "la silla", note: "contrachapado, 11 tornillos" },
    ],
  },
};
