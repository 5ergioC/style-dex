import type { Locale } from "@/lib/i18n";

/** Texts of the mixer's own controls. The words of each page are in data/wireframes. */
const en = {
  ui: {
    title: "Mix a wireframe with a style",
    lead: "Choose how the page is arranged and how it looks, see both together, and take the result with you.",
    wireframe: "1. Page", style: "2. Style", search: "Search a style", noStyles: "No style has that name.",
    basic: "Other styles ({n})", basicNote: "Here they lend their colours, type and borders. Their own drawings and effects are still missing.",
    basicStyle: "This style only lends its colours, type and borders here. Its own drawings and effects are missing.",
    width: "Width", wide: "Computer", phone: "Phone", preview: "Preview", full: "Full screen", close: "Close",
    copy: "Copy brief for my agent", html: "Copy HTML", copied: "Copied", failed: "Copy failed",
    htmlNote: "A starting point: replace the texts and the drawn pictures with yours, turn the menus and lists into links, and connect the form.",
    first: "First screen", firstPage: "As in the wireframe", firstStyle: "As the style does it",
    firstNoStyle: "This style is a way of moving or reacting, so it does not order the first screen.", firstNoPage: "This page always keeps its own order: people come back to it to work.",
    firstPhone: "On a phone the page is still one column.",
    best: "Recommended", goodFit: "One of the best pages for {style}.",
    poorFit: "This page may not look as good in {style}. It suits these better:", avoid: "When to avoid this style", see: "See the page",
    tries: {
      "custom-cursor": "Try it: move the mouse over the page. It needs a mouse, and stays still if your device asks for less motion.",
      "magnetic-button": "Try it: bring the mouse near a button. It needs a mouse, and stays still if your device asks for less motion.",
      "scroll-driven-animation": "Try it: scroll down and back up, better in full screen. It stays still if your device asks for less motion.",
      "smooth-scroll": "Try it: turn the wheel over the page, better in full screen. It stays still if your device asks for less motion.",
      "view-transitions": "Try it: press a picture. It stays still if your device asks for less motion.",
      "webgl-image-distortion": "Try it: move the mouse over a picture, or touch it. It stays still if your device asks for less motion.",
    } as Record<string, string>,
  },
  brief: {
    page: "Page to build: {name}",
    grid: "On a computer the page is a grid of {columns} columns and {rows} rows. The rows give order and proportion, not an exact height: they grow with their content, and a row that no block uses is blank space.",
    phone: "On a phone everything goes in one column, in the order of this list, even where a picture comes first on a computer.",
    words: "The words in quotes say what goes in each place. Replace them with the real content; if there is none, make it plain that it is sample text.",
    precedence: "This list decides which blocks there are and where they go. The style below decides how they look. Where the two disagree, follow the list: do not add a block because the style mentions it.",
    columnSpan: { one: "column {span}", other: "columns {span}" }, rowSpan: { one: "row {span}", other: "rows {span}" }, centered: "centred",
    title: "title", text: "text", figure: "large number", price: "price", action: "button", image: "picture", source: "source",
    field: "email field with the button \"{action}\"", bars: "{n} bars, with no made-up values", columns: "columns {list}, {n} rows",
    forms: { circle: "a circle", block: "a rectangle", triangle: "a triangle" },
    roles: {
      nav: "Top bar with the brand and links", title: "Page title", text: "Text", actions: "Buttons, the first is the main one", tags: "Filters, the first is chosen",
      image: "Picture", panel: "Panel", prose: "Running text", quote: "Quote", list: "List of links", menu: "Side menu, the first is the current page",
      chart: "Bar chart", table: "Table", shape: "Decorative shape without text, only on a computer",
    },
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
    firstNoStyle: "Este estilo es una forma de moverse o de reaccionar, así que no ordena la primera pantalla.", firstNoPage: "Esta página siempre conserva su orden: la gente vuelve a ella para trabajar.",
    firstPhone: "En teléfono la página sigue siendo una sola columna.",
    best: "Recomendado", goodFit: "Una de las mejores páginas para {style}.",
    poorFit: "Es posible que esta página no se vea tan bien en {style}. Le van mejor:", avoid: "Cuándo evitar este estilo", see: "Ver la página",
    tries: {
      "custom-cursor": "Pruébalo: mueve el mouse sobre la página. Necesita mouse, y se queda quieto si tu equipo pide menos movimiento.",
      "magnetic-button": "Pruébalo: acerca el mouse a un botón. Necesita mouse, y se queda quieto si tu equipo pide menos movimiento.",
      "scroll-driven-animation": "Pruébalo: baja y vuelve a subir, mejor en pantalla completa. Se queda quieto si tu equipo pide menos movimiento.",
      "smooth-scroll": "Pruébalo: gira la rueda sobre la página, mejor en pantalla completa. Se queda quieto si tu equipo pide menos movimiento.",
      "view-transitions": "Pruébalo: toca una imagen. Se queda quieto si tu equipo pide menos movimiento.",
      "webgl-image-distortion": "Pruébalo: mueve el mouse sobre una imagen, o tócala. Se queda quieto si tu equipo pide menos movimiento.",
    },
  },
  brief: {
    page: "Página que hay que construir: {name}",
    grid: "En computador la página es una retícula de {columns} columnas y {rows} filas. Las filas dan orden y proporción, no una altura exacta: crecen con su contenido, y una fila que ningún bloque usa es espacio en blanco.",
    phone: "En teléfono todo va en una sola columna, en el orden de esta lista, aunque en computador una imagen vaya primero.",
    words: "Las palabras entre comillas dicen qué va en cada lugar. Cámbialas por el contenido real; si no lo hay, deja claro que es texto de muestra.",
    precedence: "Esta lista decide qué bloques hay y dónde van. El estilo que sigue decide cómo se ven. Si los dos no coinciden, sigue la lista: no agregues un bloque porque el estilo lo mencione.",
    columnSpan: { one: "columna {span}", other: "columnas {span}" }, rowSpan: { one: "fila {span}", other: "filas {span}" }, centered: "centrado",
    title: "título", text: "texto", figure: "número grande", price: "precio", action: "botón", image: "imagen", source: "fuente",
    field: "campo de correo con el botón \"{action}\"", bars: "{n} barras, sin valores inventados", columns: "columnas {list}, {n} filas",
    forms: { circle: "un círculo", block: "un rectángulo", triangle: "un triángulo" },
    roles: {
      nav: "Barra superior con la marca y enlaces", title: "Título de la página", text: "Texto", actions: "Botones, el primero es el principal", tags: "Filtros, el primero está elegido",
      image: "Imagen", panel: "Panel", prose: "Texto corrido", quote: "Cita", list: "Lista de enlaces", menu: "Menú lateral, el primero es la página actual",
      chart: "Gráfica de barras", table: "Tabla", shape: "Forma decorativa sin texto, solo en computador",
    },
  },
  brand: "Tu marca",
};

export const copyFor = (locale: Locale): typeof en => (locale === "es" ? es : en);
