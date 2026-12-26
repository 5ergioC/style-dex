import type { TemplateWords, Words } from "../words";

/** Weeknight Kitchen, an invented recipe site for people who get home late. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Weeknight Kitchen",
    heroLead: "Dinner for people who get home at seven. Most of it takes one pan, and you can skip the coriander.",
    primary: "Plan my week",
    secondary: "Pick one for me",
    cardTitle: "Cooked four times first",
    cardBody: "Once to see if it works, twice to fix it, and once by someone who doesn't like cooking. Then we wash up.",
    specimenHeading: "The printed cookbook",
    specimenBody: "Titles you can read from the stove.",
    label: "Friday shopping list",
    placeholder: "name@example.com",
    helper: "Five dinners, one trip to the shop.",
  },
  es: {
    heroTitle: "Cocina entre semana",
    heroLead: "Cenas para quienes llegan a casa a las siete. Casi todo sale en una sola sartén, y el cilantro es opcional.",
    primary: "Planear mi semana",
    secondary: "Elige por mí",
    cardTitle: "Cada receta, cuatro veces",
    cardBody: "Una para ver si funciona, dos para corregirla y una más en manos de alguien que odia cocinar. Después lavamos los platos.",
    specimenHeading: "El recetario impreso",
    specimenBody: "Títulos que se leen desde la estufa.",
    label: "La lista del viernes",
    placeholder: "nombre@example.com",
    helper: "Cinco cenas, una sola ida al mercado.",
  },
};

export type Tag = "quick" | "vegetarian" | "breakfast" | "baking";
type Recipe = { photo: string; tags: Tag[]; kind: string; name: string; time: string; serves: string };

export const page: Words<{ search: string; all: string; tags: Record<Tag, string>; none: string; recipes: Recipe[] }> = {
  en: {
    search: "Search 1,240 recipes",
    all: "All",
    tags: { quick: "Under 30 min", vegetarian: "Vegetarian", breakfast: "Breakfast", baking: "Baking" },
    none: "Nothing on this page. Try eggs.",
    recipes: [
      { photo: "greens", tags: ["quick", "vegetarian"], kind: "Vegetarian", name: "Charred greens with lemon and seeds", time: "20 min", serves: "Serves 2" },
      { photo: "strawberries", tags: ["baking", "vegetarian"], kind: "Baking", name: "Strawberry olive oil cake", time: "1 h 10 min", serves: "Serves 8" },
      { photo: "breakfast", tags: ["breakfast"], kind: "Breakfast", name: "Sunday pancakes for a crowd", time: "35 min", serves: "Serves 6" },
    ],
  },
  es: {
    search: "Busca entre 1240 recetas",
    all: "Todas",
    tags: { quick: "Menos de 30 min", vegetarian: "Vegetariano", breakfast: "Desayuno", baking: "Horno" },
    none: "Aquí no hay nada. Prueba con huevos.",
    recipes: [
      { photo: "greens", tags: ["quick", "vegetarian"], kind: "Vegetariano", name: "Verdes asados con limón y semillas", time: "20 min", serves: "2 porciones" },
      { photo: "strawberries", tags: ["baking", "vegetarian"], kind: "Horno", name: "Pastel de fresas y aceite de oliva", time: "1 h 10 min", serves: "8 porciones" },
      { photo: "breakfast", tags: ["breakfast"], kind: "Desayuno", name: "Panqueques de domingo para muchos", time: "35 min", serves: "6 porciones" },
    ],
  },
};
