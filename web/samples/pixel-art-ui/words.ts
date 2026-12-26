import type { TemplateWords, Words } from "../words";

/** Quest Log, a small role-playing game with one bridge and one slime. */
export const template: Words<TemplateWords> = {
  en: {
    heroTitle: "Quest ♥ Log",
    heroLead: "A slime blocks the bridge!\nWhat will RUNA do?",
    primary: "Play now",
    secondary: "Load",
    cardTitle: "Save 1: Mossy Bridge",
    cardBody: "Level 4. Runa carries a wooden sword, two apples and a letter she has not opened. The slime only wants to be asked nicely.",
    specimenHeading: "Letters for small screens",
    specimenBody: "Eight pixels tall, no curves.",
    label: "Keep my save file",
    placeholder: "runa@quest.example",
    helper: "We send a password you can copy onto paper.",
  },
  es: {
    heroTitle: "Quest ♥ Log",
    heroLead: "¡Un slime bloquea el puente!\n¿Qué hará RUNA?",
    primary: "Jugar",
    secondary: "Cargar",
    cardTitle: "Partida 1: Puente Musgoso",
    cardBody: "Nivel 4. Runa lleva una espada de madera, dos manzanas y una carta que no ha abierto. El slime solo quiere que se lo pidan con cariño.",
    specimenHeading: "Letras para pantallas chicas",
    specimenBody: "Ocho píxeles de alto, sin curvas.",
    label: "Guardar mi partida",
    placeholder: "runa@quest.example",
    helper: "Te enviamos una clave para copiar en papel.",
  },
};

/** Words drawn by the decor. */
export const page: Words<{ hp: string; mp: string; gold: string; menu: { fight: string; items: string; magic: string; run: string } }> = {
  en: { hp: "HP", mp: "MP", gold: "GOLD", menu: { fight: "FIGHT", items: "ITEMS", magic: "MAGIC", run: "RUN" } },
  es: { hp: "PV", mp: "PM", gold: "ORO", menu: { fight: "LUCHAR", items: "OBJETOS", magic: "MAGIA", run: "HUIR" } },
};
