import type { Locale } from "@/lib/i18n";
import type { PageWireframe } from "./pages";

/** Texts of the prototype. The page's own words say what belongs in each place, so nothing here is a made-up company. */
type Copy = {
  ui: { title: string; lead: string; wireframe: string; style: string; dressed: string; basic: string; width: string; wide: string; phone: string; preview: string; copy: string; copied: string; failed: string; basicNote: string; page: string };
  names: Record<PageWireframe["slug"], string>;
  brand: string;
  nav: string[];
  blocks: Record<string, { title?: string; text?: string; price?: string; action?: string; items?: string[] }>;
};

const en: Copy = {
  ui: {
    title: "Mix a wireframe with a style",
    lead: "Prototype. Choose how the page is arranged, choose how it looks, and see both together.",
    wireframe: "1. Wireframe", style: "2. Style", dressed: "Dressed for this prototype", basic: "Colors, type and borders only",
    width: "Width", wide: "Computer", phone: "Phone", preview: "Preview",
    copy: "Copy brief for my agent", copied: "Copied", failed: "Copy failed",
    basicNote: "This style only lends its colors, type and borders here. Its own drawings and effects are missing.",
    page: "Page to build: {name}. Grid of 12 columns and {rows} rows; one column on a phone, in this order:",
  },
  names: { landing: "Landing page", store: "Shop", portfolio: "Portfolio" },
  brand: "Your brand",
  nav: ["Work", "Prices", "Contact"],
  blocks: {
    landingTitle: { title: "Say what you offer in one line" },
    landingLead: { text: "One or two sentences about who it is for and what changes for them." },
    landingActions: { items: ["Main action", "See more"] },
    reason1: { title: "First reason", text: "What it does, in words your customer would use." },
    reason2: { title: "Second reason", text: "A fact you can prove: a number, a deadline, a guarantee." },
    reason3: { title: "Third reason", text: "The doubt most people have, and your answer." },
    signup: { title: "Leave your email", action: "Send" },
    storeTitle: { title: "Name of the collection" },
    storeTags: { items: ["All", "New", "On sale", "Gifts"] },
    ...Object.fromEntries([1, 2, 3, 4, 5, 6].map((n) => [`product${n}`, { title: `Product ${n}`, price: "$00", action: "Add" }])),
    portfolioTitle: { title: "Your name and what you do" },
    portfolioLead: { text: "Where you work, for whom, and what you are looking for now." },
    project1: { title: "Main project" },
    project2: { title: "Second project" },
    project3: { title: "Third project" },
    portfolioAbout: { text: "A short paragraph about how you work and what you care about." },
    portfolioActions: { items: ["Write to me", "Download CV"] },
  },
};

const es: Copy = {
  ui: {
    title: "Combina un wireframe con un estilo",
    lead: "Prototipo. Elige cómo se ordena la página, elige cómo se ve y mira las dos cosas juntas.",
    wireframe: "1. Wireframe", style: "2. Estilo", dressed: "Vestidos para este prototipo", basic: "Solo colores, letra y bordes",
    width: "Ancho", wide: "Computador", phone: "Teléfono", preview: "Vista previa",
    copy: "Copiar brief para mi agente", copied: "Copiado", failed: "No se pudo copiar",
    basicNote: "Aquí este estilo solo presta sus colores, letra y bordes. Faltan sus dibujos y efectos propios.",
    page: "Página que hay que construir: {name}. Retícula de 12 columnas y {rows} filas; en teléfono, una sola columna en este orden:",
  },
  names: { landing: "Landing", store: "Tienda", portfolio: "Portafolio" },
  brand: "Tu marca",
  nav: ["Trabajo", "Precios", "Contacto"],
  blocks: {
    landingTitle: { title: "Di qué ofreces en una línea" },
    landingLead: { text: "Una o dos frases sobre para quién es y qué le cambia." },
    landingActions: { items: ["Acción principal", "Ver más"] },
    reason1: { title: "Primera razón", text: "Qué hace, con las palabras que usaría tu cliente." },
    reason2: { title: "Segunda razón", text: "Un dato que puedas probar: una cifra, un plazo, una garantía." },
    reason3: { title: "Tercera razón", text: "La duda que casi todos tienen y tu respuesta." },
    signup: { title: "Deja tu correo", action: "Enviar" },
    storeTitle: { title: "Nombre de la colección" },
    storeTags: { items: ["Todo", "Nuevo", "En oferta", "Regalos"] },
    ...Object.fromEntries([1, 2, 3, 4, 5, 6].map((n) => [`product${n}`, { title: `Producto ${n}`, price: "$00", action: "Añadir" }])),
    portfolioTitle: { title: "Tu nombre y lo que haces" },
    portfolioLead: { text: "Dónde trabajas, para quién y qué buscas ahora." },
    project1: { title: "Proyecto principal" },
    project2: { title: "Segundo proyecto" },
    project3: { title: "Tercer proyecto" },
    portfolioAbout: { text: "Un párrafo corto sobre cómo trabajas y qué te importa." },
    portfolioActions: { items: ["Escríbeme", "Descargar CV"] },
  },
};

export const copyFor = (locale: Locale): Copy => (locale === "es" ? es : en);
