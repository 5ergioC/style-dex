import type { TemplateWords, Words } from "../words";

export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Small kitchens, big shelves: twelve ideas",
    heroLead: "Saved by 41 people this week, one of them from a boat.",
    primary: "Save",
    secondary: "Open",
    cardTitle: "Weekend packing list for two nights",
    cardBody: "One pair of shoes. You will want two. Take one.",
    specimenHeading: "Lettering to steal",
    specimenBody: "Shop signs, tins and one bus ticket.",
    label: "Send me new pins",
    placeholder: "name@example.com",
    helper: "Sundays, ten at most.",
  },
  es: {
    heroTitle: "Cocinas chicas, repisas grandes: doce ideas",
    heroLead: "La guardaron 41 personas esta semana, una de ellas desde un barco.",
    primary: "Guardar",
    secondary: "Abrir",
    cardTitle: "Equipaje de fin de semana para dos noches",
    cardBody: "Un par de zapatos. Vas a querer dos. Lleva uno.",
    specimenHeading: "Letras para copiar",
    specimenBody: "Rótulos, latas y un boleto de bus.",
    label: "Mándame pines nuevos",
    placeholder: "nombre@example.com",
    helper: "Los domingos, diez como mucho.",
  },
};

type WallWords = {
  search: string;
  /** What the search says when nothing matches. */
  none: string;
  /** Caption (may be empty) and the words that find each pin. */
  pins: Record<"canyon" | "books" | "sneakers" | "ceramics" | "flowers" | "cafe" | "dunes" | "cat", { caption?: string; tags: string }>;
};

export const wall: Words<WallWords> = {
  en: {
    search: "Search ideas",
    none: "Nothing pinned under that yet. Try cat, desert or plants.",
    pins: {
      canyon: { caption: "Canyon trail notes", tags: "desert travel mountain hike" },
      books: { tags: "library books couple shelves reading" },
      sneakers: { tags: "clothes shoes sneakers hat packing travel" },
      ceramics: { tags: "kitchen pottery ceramics shelves bowls" },
      flowers: { caption: "Spring sill", tags: "plants flowers window pots" },
      cafe: { tags: "cafe coffee table lamps friends" },
      dunes: { caption: "Dune walks", tags: "desert sand travel hike" },
      cat: { caption: "Window seat", tags: "cat paws pet animal" },
    },
  },
  es: {
    search: "Buscar ideas",
    none: "Todavía no hay nada con eso. Prueba gato, desierto o plantas.",
    pins: {
      canyon: { caption: "Apuntes del cañón", tags: "desierto viaje montaña caminata" },
      books: { tags: "biblioteca libros pareja repisas lectura" },
      sneakers: { tags: "ropa zapatos zapatillas tenis sombrero equipaje viaje" },
      ceramics: { tags: "cocina cerámica loza repisas cuencos" },
      flowers: { caption: "Repisa en primavera", tags: "plantas flores ventana macetas" },
      cafe: { tags: "café mesa lámparas amigos" },
      dunes: { caption: "Paseo por las dunas", tags: "desierto arena viaje caminata" },
      cat: { caption: "Puesto de ventana", tags: "gato patas mascota animal" },
    },
  },
};
