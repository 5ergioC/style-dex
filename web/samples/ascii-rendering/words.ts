import type { TemplateWords, Words } from "../words";

/** asciify, a renderer that draws with characters. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Any image,\nas text",
    heroLead: "A tiny renderer that turns photos, video and 3D scenes into characters, in the terminal or the browser.",
    primary: "Try your own image",
    secondary: "back to the bust",
    cardTitle: "Ten characters are enough",
    cardBody: "A full stop is almost black. An @ is almost white. Between them there are eight more, and that is every grey this lady has.",
    specimenHeading: "72 columns, 52 rows",
    specimenBody: "She is about 1,900 years old and fits in 4 KB.",
    label: "New versions by e-mail",
    placeholder: "you@localhost.example",
    helper: "Plain text, obviously.",
  },
  es: {
    heroTitle: "Tu imagen,\nen texto",
    heroLead: "Un programa diminuto que convierte fotos, video y escenas 3D en caracteres, en la terminal o en el navegador.",
    primary: "Probar con tu imagen",
    secondary: "volver al busto",
    cardTitle: "Alcanza con diez caracteres",
    cardBody: "Un punto es casi negro. Una @ es casi blanca. Entre los dos hay ocho más, y esos son todos los grises que tiene esta señora.",
    specimenHeading: "72 columnas, 52 filas",
    specimenBody: "Tiene unos 1.900 años y cabe en 4 KB.",
    label: "Versiones nuevas por correo",
    placeholder: "tu@localhost.example",
    helper: "En texto plano, claro.",
  },
};

export const page: Words<{ nav: string[]; bust: string; yours: string; error: string }> = {
  en: { nav: ["docs", "examples", "github"], bust: "Marble bust of a Roman woman, drawn with characters", yours: "Your picture, drawn with characters", error: "asciify: that file is not a picture" },
  es: { nav: ["docs", "ejemplos", "github"], bust: "Busto de mármol de una mujer romana, dibujado con caracteres", yours: "Tu imagen, dibujada con caracteres", error: "asciify: ese archivo no es una imagen" },
};
