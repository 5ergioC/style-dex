import type { TemplateWords, Words } from "../words";

/** Atelier Nuit prints silk scarves from photographs and old botanical plates. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Spring\ncollection",
    heroLead: "Six pictures, printed on silk. Drag across one to pull the next through it.",
    primary: "See the scarves",
    secondary: "Order a swatch",
    cardTitle: "Printed at night",
    cardBody: "Silk stretches in the sun, so we print after ten, when the workshop is cold. Each scarf hangs until morning. If the white of the petals has gone yellow, we start again.",
    specimenHeading: "90 × 90 cm, silk twill",
    specimenBody: "Hems rolled by hand, about an hour each.",
    label: "A letter when summer is ready",
    placeholder: "you@yourdesk.example",
    helper: "Two letters a year. This one is about flowers, the next one about water.",
  },
  es: {
    heroTitle: "Colección\nprimavera",
    heroLead: "Seis imágenes impresas en seda. Arrastra sobre una para hacer pasar la siguiente.",
    primary: "Ver los pañuelos",
    secondary: "Pedir una muestra",
    cardTitle: "Se imprime de noche",
    cardBody: "La seda se estira con el sol, así que imprimimos después de las diez, con el taller frío. Cada pañuelo cuelga hasta la mañana. Si el blanco de los pétalos se puso amarillo, empezamos de nuevo.",
    specimenHeading: "90 × 90 cm, sarga de seda",
    specimenBody: "Dobladillo a mano, cerca de una hora cada uno.",
    label: "Una carta cuando llegue el verano",
    placeholder: "tu@tumesa.example",
    helper: "Dos cartas al año. Esta es sobre flores; la próxima, sobre agua.",
  },
};

export const page: Words<{ nav: string[]; drag: string; next: string; pictures: string[] }> = {
  en: {
    nav: ["Collection", "Stories", "Shop"],
    drag: "DRAG",
    next: "Next picture",
    pictures: ["White flowers on lavender grey", "Roses and butterflies, an old print", "One white flower, close", "Strawberries in a clay bowl", "A white flower out of focus", "A butterfly over the roses, detail"],
  },
  es: {
    nav: ["Colección", "Historias", "Tienda"],
    drag: "ARRASTRA",
    next: "Imagen siguiente",
    pictures: ["Flores blancas sobre gris lavanda", "Rosas y mariposas, un grabado antiguo", "Una flor blanca, de cerca", "Fresas en un cuenco de barro", "Una flor blanca desenfocada", "Una mariposa sobre las rosas, detalle"],
  },
};
