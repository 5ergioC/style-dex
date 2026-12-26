import type { TemplateWords, Words } from "../words";

/** Hum Audio sells one speaker, in fired clay. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Pebble One",
    heroLead: "A room speaker in fired clay. Drag to turn it around.",
    primary: "Add to cart",
    secondary: "Hear it at home",
    cardTitle: "Why clay",
    cardBody: "Clay is heavy and does not ring, so you hear the record and not the box. Each body is fired for two days at 1,100 °C. No two come out the same colour.",
    specimenHeading: "24 cm tall, 3.8 kg",
    specimenBody: "One driver, one cable, nothing to assemble.",
    label: "Tell me when it is back",
    placeholder: "you@yourhouse.example",
    helper: "We fire 40 a week. One e-mail when yours is out of the kiln.",
  },
  es: {
    heroTitle: "Pebble One",
    heroLead: "Un parlante de barro cocido para la sala. Arrástralo para darle la vuelta.",
    primary: "Agregar al carrito",
    secondary: "Probarlo en casa",
    cardTitle: "Por qué barro",
    cardBody: "El barro pesa y no resuena: se oye el disco y no la caja. Cada pieza pasa dos días en el horno a 1.100 °C. No hay dos del mismo color.",
    specimenHeading: "24 cm de alto, 3,8 kg",
    specimenBody: "Un altavoz, un cable, nada que armar.",
    label: "Avísenme cuando haya",
    placeholder: "tu@tucasa.example",
    helper: "Horneamos 40 por semana. Un solo correo, cuando el tuyo salga del horno.",
  },
};

export const shop: Words<{ nav: string[]; hint: string; turn: string; clay: string; clays: string[] }> = {
  en: { nav: ["Speakers", "Support", "Cart (0)"], hint: "Drag to orbit", turn: "Turn the speaker", clay: "Clay", clays: ["Terracotta", "Bottle green", "Raw white"] },
  es: { nav: ["Parlantes", "Soporte", "Carrito (0)"], hint: "Arrastra para girar", turn: "Girar el parlante", clay: "Barro", clays: ["Terracota", "Verde botella", "Blanco crudo"] },
};
