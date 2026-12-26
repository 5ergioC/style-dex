import type { TemplateWords, Words } from "../words";

/** Studio Halden, a two-person studio whose index is a list of names: the pictures come with the cursor. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Four projects, made slowly.",
    heroLead: "Studio Halden is two people and one long table. We print, photograph and draw for clients who can wait until Thursday.",
    primary: "Start a project",
    secondary: "Visit the table",
    cardTitle: "Concrete Year",
    cardBody: "One building site, photographed every Monday from the same window. By October the building had covered the view.",
    specimenHeading: "Semibold, set tight",
    specimenBody: "Four percent closer than it comes.",
    label: "Write to us",
    placeholder: "you@example.com",
    helper: "Here the cursor goes back to being a cursor.",
  },
  es: {
    heroTitle: "Cuatro proyectos hechos sin prisa.",
    heroLead: "Studio Halden son dos personas y una mesa larga. Imprimimos, fotografiamos y dibujamos para clientes que pueden esperar hasta el jueves.",
    primary: "Empezar un proyecto",
    secondary: "Visitar la mesa",
    cardTitle: "Concrete Year",
    cardBody: "Una obra fotografiada cada lunes desde la misma ventana. En octubre el edificio ya había tapado la vista.",
    specimenHeading: "Seminegrita, bien junta",
    specimenBody: "Un cuatro por ciento más cerrada de lo normal.",
    label: "Escríbenos",
    placeholder: "tu@ejemplo.com",
    helper: "Aquí el cursor vuelve a ser un cursor.",
  },
};

export type Project = { name: string; note: string; image: string };

/** Project names are names, so they stay the same in every language. */
const projects = (notes: [string, string, string, string]): Project[] =>
  ["Northline", "Concrete Year", "Field Coats", "Aster"].map((name, i) => ({ name, note: notes[i], image: `/sample-img/custom-cursor-${i + 1}.webp` }));

export const studio: Words<{ index: string; info: string; list: string; view: string; projects: Project[] }> = {
  en: { index: "Index", info: "Info", list: "Projects", view: "VIEW", projects: projects(["Identity, 2025", "Book, 2024", "Campaign, 2024", "Website, 2023"]) },
  es: { index: "Índice", info: "Info", list: "Proyectos", view: "VER", projects: projects(["Identidad, 2025", "Libro, 2024", "Campaña, 2024", "Sitio web, 2023"]) },
};
