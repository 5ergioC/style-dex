import type { Locale } from "@/lib/i18n";

/** Texts of the mixer's own controls. The words of each page are in data/wireframes. */
const en = {
  ui: {
    title: "Mix a wireframe with a style",
    lead: "Choose how the page is arranged and how it looks, see both together, and take the result with you.",
    wireframe: "1. Page", style: "2. Style", search: "Search a style", noStyles: "No style has that name.",
    basic: "Other styles ({n})", basicNote: "Here they lend their colors, type and borders. Their own drawings and effects are still missing.",
    basicStyle: "This style only lends its colors, type and borders here. Its own drawings and effects are missing.",
    width: "Width", wide: "Computer", phone: "Phone", preview: "Preview", full: "Full screen", close: "Close",
    copy: "Copy brief for my agent", html: "Copy HTML", copied: "Copied", failed: "Copy failed",
    htmlNote: "A starting point: replace the texts and the drawn pictures with yours, turn the menus and lists into links, and connect the form.",
    first: "First screen", firstPage: "As in the wireframe", firstStyle: "As the style does it",
    firstNoStyle: "This style has no first screen of its own here yet.", firstNoPage: "This page always keeps its own order: people come back to it to work.",
    firstPhone: "On a phone the page is still one column.",
    page: "Page to build: {name}. Grid of 12 columns and {rows} rows; one column on a phone, in this order:",
    best: "Recommended", goodFit: "One of the best pages for {style}.",
    poorFit: "This page may not look as good in {style}. It suits these better:", avoid: "When to avoid this style",
  },
  brand: "Your brand",
};

const es: typeof en = {
  ui: {
    title: "Combina un wireframe con un estilo",
    lead: "Elige cómo se ordena la página y cómo se ve, mira las dos cosas juntas y llévate el resultado.",
    wireframe: "1. Página", style: "2. Estilo", search: "Buscar un estilo", noStyles: "Ningún estilo se llama así.",
    basic: "Otros estilos ({n})", basicNote: "Aquí prestan sus colores, letra y bordes. Todavía faltan sus dibujos y efectos propios.",
    basicStyle: "Aquí este estilo solo presta sus colores, letra y bordes. Faltan sus dibujos y efectos propios.",
    width: "Ancho", wide: "Computador", phone: "Teléfono", preview: "Vista previa", full: "Pantalla completa", close: "Cerrar",
    copy: "Copiar brief para mi agente", html: "Copiar HTML", copied: "Copiado", failed: "No se pudo copiar",
    htmlNote: "Un punto de partida: cambia los textos y las imágenes dibujadas por los tuyos, convierte los menús y las listas en enlaces y conecta el formulario.",
    first: "Primera pantalla", firstPage: "Como en el wireframe", firstStyle: "Como lo hace el estilo",
    firstNoStyle: "Aquí este estilo todavía no tiene una primera pantalla propia.", firstNoPage: "Esta página siempre conserva su orden: la gente vuelve a ella para trabajar.",
    firstPhone: "En teléfono la página sigue siendo una sola columna.",
    page: "Página que hay que construir: {name}. Retícula de 12 columnas y {rows} filas; en teléfono, una sola columna en este orden:",
    best: "Recomendado", goodFit: "Una de las mejores páginas para {style}.",
    poorFit: "Es posible que esta página no se vea tan bien en {style}. Le van mejor:", avoid: "Cuándo evitar este estilo",
  },
  brand: "Tu marca",
};

export const copyFor = (locale: Locale): typeof en => (locale === "es" ? es : en);
