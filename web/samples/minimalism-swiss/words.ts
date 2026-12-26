import type { TemplateWords, Words } from "../words";

/** Grafik Sammlung, an invented poster museum: the page of its seventh exhibition. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Grid systems in graphic design",
    heroLead: "Posters, catalogues and type specimens from Zurich and Basel, 1950 to 1970.",
    primary: "Buy tickets",
    secondary: "See the posters",
    cardTitle: "Room 2 has no labels",
    cardBody: "Forty posters hang on the same twelve columns, without names or dates. Walk past them once before you take the leaflet. Most visitors find the grid by the sixth.",
    specimenHeading: "One typeface, two weights",
    specimenBody: "Size does the rest.",
    label: "The programme, by email",
    placeholder: "name@example.com",
    helper: "Four times a year, one page long.",
  },
  es: {
    heroTitle: "Sistemas de retículas en el diseño gráfico",
    heroLead: "Carteles, catálogos y muestrarios tipográficos de Zúrich y Basilea, 1950 a 1970.",
    primary: "Comprar entradas",
    secondary: "Ver los carteles",
    cardTitle: "La sala 2 no tiene rótulos",
    cardBody: "Cuarenta carteles cuelgan de las mismas doce columnas, sin nombres ni fechas. Recórrelos una vez antes de tomar el folleto. Casi todos descubren la retícula en el sexto.",
    specimenHeading: "Una tipografía, dos pesos",
    specimenBody: "El tamaño hace el resto.",
    label: "El programa, por correo",
    placeholder: "nombre@example.com",
    helper: "Cuatro veces al año, una sola página.",
  },
};

export const page: Words<{ links: string[]; events: { date: string; name: string }[]; open: string; tickets: string }> = {
  en: {
    links: ["Exhibitions", "Collection", "Visit"],
    events: [
      { date: "14.03.", name: "Opening talk" },
      { date: "02.04.", name: "Type workshop" },
      { date: "21.05.", name: "Poster night" },
    ],
    open: "Open Tuesday to Sunday",
    tickets: "Tickets",
  },
  es: {
    links: ["Exposiciones", "Colección", "Visita"],
    events: [
      { date: "14.03.", name: "Charla inaugural" },
      { date: "02.04.", name: "Taller de tipografía" },
      { date: "21.05.", name: "Noche de carteles" },
    ],
    open: "Abierto de martes a domingo",
    tickets: "Entradas",
  },
};
