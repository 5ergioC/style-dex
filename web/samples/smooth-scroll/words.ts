import type { TemplateWords, Words } from "../words";

export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Built spaces",
    heroLead: "Photographs of housing, yards and walls, taken once the crane has gone and somebody has moved in.",
    primary: "See the work",
    secondary: "Write to Mara",
    cardTitle: "Site under scaffold",
    cardBody: "Four visits, one per season. The neighbours started leaving coffee on the third.",
    specimenHeading: "Captions, set small",
    specimenBody: "Place first, then the year.",
    label: "Notes from the road",
    placeholder: "name@example.com",
    helper: "A letter each time a series is finished. About five a year.",
  },
  es: {
    heroTitle: "Obra construida",
    heroLead: "Fotografías de viviendas, patios y muros, hechas cuando la grúa ya se fue y alguien se ha mudado.",
    primary: "Ver la obra",
    secondary: "Escribir a Mara",
    cardTitle: "Obra con andamios",
    cardBody: "Cuatro visitas, una por estación. En la tercera, los vecinos empezaron a dejarme café.",
    specimenHeading: "Pies de foto, en pequeño",
    specimenBody: "Primero el lugar, después el año.",
    label: "Notas del camino",
    placeholder: "nombre@example.com",
    helper: "Una carta cada vez que termino una serie. Unas cinco al año.",
  },
};

/** Words of the portfolio itself (Decor.tsx). */
export const page = {
  en: { nav: ["Work", "About", "Contact"], courtyard: "Courtyard housing", brick: "Brick studies", site: "Site under scaffold" },
  es: { nav: ["Obra", "Sobre mí", "Contacto"], courtyard: "Viviendas con patio", brick: "Estudios de ladrillo", site: "Obra con andamios" },
};
