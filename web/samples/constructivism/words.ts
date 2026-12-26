import type { TemplateWords, Words } from "../words";

/** Books for all: the city library's open day. Line breaks set the title's three lines and the lead's red first line. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Books\nfor\nall",
    heroLead: "Saturday 10:00\nReading room, print workshop, talks",
    primary: "Come along",
    secondary: "See the programme",
    cardTitle: "Print workshop",
    cardBody: "Set your own name in wood type and pull it on the old press. Wear something you can get ink on.",
    specimenHeading: "Late fees: zero",
    specimenBody: "Bring the book back. Nobody will ask.",
    label: "Get a library card",
    placeholder: "you@example.com",
    helper: "Free, for everybody, from age zero.",
  },
  es: {
    heroTitle: "Libros\npara\ntodos",
    heroLead: "Sábado 10:00\nSala de lectura, taller de impresión, charlas",
    primary: "Quiero ir",
    secondary: "Ver el programa",
    cardTitle: "Taller de impresión",
    cardBody: "Compón tu nombre con tipos de madera e imprímelo en la prensa vieja. Ven con ropa que se pueda manchar.",
    specimenHeading: "Multas: cero",
    specimenBody: "Devuelve el libro. Nadie va a preguntar.",
    label: "Saca tu carné",
    placeholder: "tu@ejemplo.com",
    helper: "Gratis, para todo el mundo, desde los cero años.",
  },
};

/** The words on the diagonal bar. */
export const page: Words<{ bar: string }> = {
  en: { bar: "City library · Open day" },
  es: { bar: "Biblioteca · Puertas abiertas" },
};
