import type { TemplateWords, Words } from "../words";

/** Film 35 shows old prints on a rooftop. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Late summer\nscreenings",
    heroLead: "Eight Fridays of films older than the people who show them, on the roof of the old bakery. It starts when it is dark enough.",
    primary: "See the programme",
    secondary: "Become a member",
    cardTitle: "Friday double bill",
    cardBody: "Two restored prints on the rooftop, blankets provided, doors at 20:30.",
    specimenHeading: "35 mm, 24 frames a second",
    specimenBody: "Reel change at minute 19. Good time for a beer.",
    label: "Rain list",
    placeholder: "you@row-f.example",
    helper: "If it rains we write by six and show it on Saturday.",
  },
  es: {
    heroTitle: "Cine de verano\nen la azotea",
    heroLead: "Ocho viernes de películas más viejas que quienes las proyectan, en el techo de la antigua panadería. Empieza cuando ya está oscuro.",
    primary: "Ver el programa",
    secondary: "Hacerse socio",
    cardTitle: "Viernes, función doble",
    cardBody: "Dos copias restauradas en la azotea. Hay cobijas. Puertas a las 20:30.",
    specimenHeading: "35 mm, 24 cuadros por segundo",
    specimenBody: "Cambio de rollo en el minuto 19. Buen momento para una cerveza.",
    label: "Aviso de lluvia",
    placeholder: "tu@fila-f.example",
    helper: "Si llueve, escribimos antes de las seis y la pasamos el sábado.",
  },
};

/** The headline with its slanted words between asterisks, as the photo sets it. */
export const page: Words<{ nav: string; title: string }> = {
  en: { nav: "Programme · Venue · Members", title: "Late *summer*\nscreenings" },
  es: { nav: "Programa · Lugar · Socios", title: "Cine de *verano*\nen la azotea" },
};
