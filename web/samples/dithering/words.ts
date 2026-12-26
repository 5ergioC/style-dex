import type { TemplateWords, Words } from "../words";

/** Bitpet, a small tool that dithers pictures, and its cat. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Two colours\nare enough",
    heroLead: "Ordered and error-diffusion dithering for photos, video and 3D, right in the browser.",
    primary: "Drop an image",
    secondary: "Back to the cat",
    cardTitle: "Where did the greys go?",
    cardBody: "There are none. Every pixel is dark or light, and your eye mixes them. Come closer and the cat falls apart into dots.",
    specimenHeading: "2 colours, 1 bit",
    specimenBody: "A whole cat in less than 8 KB.",
    label: "Send me the palettes",
    placeholder: "you@yourbox.example",
    helper: "Twelve pairs of colours in one e-mail. No cat pictures. All right, one.",
  },
  es: {
    heroTitle: "Dos colores\nnos bastan",
    heroLead: "Tramado ordenado y por difusión de error para fotos, video y 3D, directo en el navegador.",
    primary: "Suelta una imagen",
    secondary: "Volver al gato",
    cardTitle: "¿Dónde quedaron los grises?",
    cardBody: "No hay. Cada píxel es oscuro o claro, y tu ojo los mezcla. Acércate y el gato se deshace en puntos.",
    specimenHeading: "2 colores, 1 bit",
    specimenBody: "Un gato entero en menos de 8 KB.",
    label: "Mándenme las paletas",
    placeholder: "tu@tucaja.example",
    helper: "Doce pares de colores en un correo. Sin fotos de gatos. Bueno, una.",
  },
};

export const page: Words<{ nav: string; methods: string; cat: string; yours: string; error: string }> = {
  en: { nav: "PALETTES · EXPORT · DOCS", methods: "Dithering method", cat: "A cat looking up, in two colours", yours: "Your picture, in two colours", error: "That file is not a picture this browser can read." },
  es: { nav: "PALETAS · EXPORTAR · DOCS", methods: "Método de tramado", cat: "Un gato que mira hacia arriba, en dos colores", yours: "Tu imagen, en dos colores", error: "Ese archivo no es una imagen que este navegador pueda leer." },
};
