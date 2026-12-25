import type { TemplateWords, Words } from "../words";

/** Replaces the shared template texts on this style's own page. The compare page keeps the shared ones. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "One machined heart, five pairs of hands",
    heroLead: "Volume 07 is open. The same rib cage went out to five artists: 46 vertebrae, 5 arteries, one oxblood pump. No two came back alike.",
    primary: "Open volume 07",
    secondary: "Get the desktops",
    cardTitle: "Log 14.11.2001",
    cardBody: "Two of our three render machines have died, so plate 07.03 took nine nights. Volume 08 moves to March. Send cable ties.",
    specimenHeading: "Shell lettering",
    specimenBody: "Stamped, never set.",
    label: "Dispatch list",
    placeholder: "name@example.com",
    helper: "One message per volume, nothing in between.",
  },
  es: {
    heroTitle: "Un corazón mecanizado, cinco pares de manos",
    heroLead: "El volumen 07 está abierto. La misma caja torácica pasó por cinco artistas: 46 vértebras, 5 arterias, una bomba color sangre de buey. No volvieron dos iguales.",
    primary: "Abrir volumen 07",
    secondary: "Bajar los fondos",
    cardTitle: "Bitácora 14.11.2001",
    cardBody: "Murieron dos de nuestras tres máquinas de render y la placa 07.03 tardó nueve noches. El volumen 08 pasa a marzo. Manden amarras.",
    specimenHeading: "Letra de carcasa",
    specimenBody: "Troquelada a mano.",
    label: "Lista de envíos",
    placeholder: "nombre@example.com",
    helper: "Un mensaje por volumen y nada entre medio.",
  },
};

type ShellWords = {
  nav: string[];
  lab: string;
  sheet: string;
  index: string;
  desktops: string;
  plates: string[];
  parts: { pump: string; rib: string; loom: string };
  track: string;
  current: string;
  total: string;
  colophon: string;
};

/** Words milled into the shell itself (Decor.tsx). */
export const shell: Words<ShellWords> = {
  en: {
    nav: ["Volumes", "Tests", "Crew", "Desktops", "Links", "Contact"],
    lab: "Form laboratory",
    sheet: "Plates, volume 07",
    index: "Volume index",
    desktops: "Desktops",
    plates: ["Valve study", "Loom", "Manifold", "Underside", "Apex"],
    parts: { pump: "Pump", rib: "Rib", loom: "Loom" },
    track: "Cold forming",
    current: "open",
    total: "Plates so far",
    colophon: "Built for 1024 x 768 and a patient modem",
  },
  es: {
    nav: ["Volúmenes", "Pruebas", "Equipo", "Fondos", "Enlaces", "Contacto"],
    lab: "Laboratorio de forma",
    sheet: "Placas, volumen 07",
    index: "Índice de volúmenes",
    desktops: "Fondos",
    plates: ["Estudio de válvula", "Mazo", "Colector", "Por debajo", "Ápice"],
    parts: { pump: "Bomba", rib: "Costilla", loom: "Mazo" },
    track: "Forjado en frío",
    current: "abierto",
    total: "Placas hasta hoy",
    colophon: "Hecho para 1024 x 768 y un módem con paciencia",
  },
};
