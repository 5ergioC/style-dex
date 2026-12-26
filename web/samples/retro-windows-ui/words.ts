import type { TemplateWords, Words } from "../words";

/** A family computer in 1998, copying the holiday photos to a floppy disk. */
export const template: Words<TemplateWords> = {
  en: {
    heroTitle: "Copying...",
    heroLead: "Copying \"Photos 1998\" to A:\\\n3 minutes remaining",
    primary: "Cancel",
    secondary: "Skip file",
    cardTitle: "readme.txt - Notepad",
    cardBody: "If you found this disk, it belongs to Marta. The beach photos are in here, all of them sideways. Please do not open budget.xls. It is mostly snacks.",
    specimenHeading: "MS Sans Serif, 8 point",
    specimenBody: "Every letter fits the pixel grid.",
    label: "Send a copy to:",
    placeholder: "marta@home.example",
    helper: "Disk full? Try one photo at a time.",
  },
  es: {
    heroTitle: "Copiando...",
    heroLead: "Copiando \"Fotos 1998\" a A:\\\nQuedan 3 minutos",
    primary: "Cancelar",
    secondary: "Omitir",
    cardTitle: "leeme.txt - Bloc de notas",
    cardBody: "Si encontraste este disquete, es de Marta. Aquí están las fotos de la playa, todas de lado. Por favor no abras gastos.xls: casi todo son galletas.",
    specimenHeading: "MS Sans Serif, 8 puntos",
    specimenBody: "Cada letra cabe en la cuadrícula de píxeles.",
    label: "Enviar una copia a:",
    placeholder: "marta@casa.example",
    helper: "¿Disquete lleno? Prueba con una foto a la vez.",
  },
};

/** Words drawn by the decor. */
export const page: Words<{ folder: string; menu: string[]; files: { name: string; kind: "folder" | "doc" }[]; objects: string; network: string }> = {
  en: {
    folder: "C:\\My Documents",
    menu: ["File", "Edit", "View", "Help"],
    files: [
      { name: "Letters", kind: "folder" },
      { name: "Photos 1998", kind: "folder" },
      { name: "School", kind: "folder" },
      { name: "budget.xls", kind: "doc" },
      { name: "readme.txt", kind: "doc" },
      { name: "essay.doc", kind: "doc" },
      { name: "Games", kind: "folder" },
    ],
    objects: "7 object(s)",
    network: "Network",
  },
  es: {
    folder: "C:\\Mis documentos",
    menu: ["Archivo", "Edición", "Ver", "Ayuda"],
    files: [
      { name: "Cartas", kind: "folder" },
      { name: "Fotos 1998", kind: "folder" },
      { name: "Escuela", kind: "folder" },
      { name: "gastos.xls", kind: "doc" },
      { name: "leeme.txt", kind: "doc" },
      { name: "ensayo.doc", kind: "doc" },
      { name: "Juegos", kind: "folder" },
    ],
    objects: "7 objeto(s)",
    network: "Red",
  },
};
