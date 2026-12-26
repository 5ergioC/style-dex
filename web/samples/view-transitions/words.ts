import type { TemplateWords, Words } from "../words";

export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Flambé vase",
    heroLead: "Blue running glaze over a gold ground, thrown and fired once.",
    primary: "Add to bag",
    secondary: "Ask the potter",
    cardTitle: "Journal: a hot week in March",
    cardBody: "The kiln ran forty degrees over. We lost eleven bowls and got the best blue we have ever had.",
    specimenHeading: "Price tags, written by hand",
    specimenBody: "Clay, glaze, height, and who threw it.",
    label: "Tell me when the kiln opens",
    placeholder: "name@example.com",
    helper: "One message per firing, about every six weeks.",
  },
  es: {
    heroTitle: "Jarrón flambé",
    heroLead: "Esmalte azul que corre sobre un fondo dorado, torneado y cocido una sola vez.",
    primary: "Agregar a la bolsa",
    secondary: "Preguntar al taller",
    cardTitle: "Diario: una semana caliente de marzo",
    cardBody: "El horno se pasó cuarenta grados. Perdimos once cuencos y salió el mejor azul que hemos tenido.",
    specimenHeading: "Etiquetas escritas a mano",
    specimenBody: "Barro, esmalte, altura y quién lo torneó.",
    label: "Avísame cuando abran el horno",
    placeholder: "nombre@example.com",
    helper: "Un mensaje por hornada, cada seis semanas más o menos.",
  },
};

type Piece = { name: string; lead: string };
type ShopWords = { nav: string; back: string; all: string; open: string; pieces: { stoneware: Piece; flambe: Piece; rooster: Piece } };

/** The shop around the template (Decor.tsx). The middle vase is the template's own title and lead. */
export const shop: Words<ShopWords> = {
  en: {
    nav: "Vases · Bowls · Journal · Bag (1)",
    back: "All vases",
    all: "Vases, three left from this firing",
    open: "Open",
    pieces: {
      stoneware: { name: "Stoneware vase", lead: "Flowers carved right through the wall, under a pale green glaze that pooled in the leaves." },
      flambe: { name: "Flambé vase", lead: "Blue running glaze over a gold ground, thrown and fired once." },
      rooster: { name: "Rooster vase", lead: "A rooster in brown slip among yellow flowers, on the last of our blue." },
    },
  },
  es: {
    nav: "Jarrones · Cuencos · Diario · Bolsa (1)",
    back: "Todos los jarrones",
    all: "Jarrones, quedan tres de esta hornada",
    open: "Abrir",
    pieces: {
      stoneware: { name: "Jarrón de gres", lead: "Flores caladas en la pared, bajo un esmalte verde pálido que se quedó en las hojas." },
      flambe: { name: "Jarrón flambé", lead: "Esmalte azul que corre sobre un fondo dorado, torneado y cocido una sola vez." },
      rooster: { name: "Jarrón del gallo", lead: "Un gallo en engobe marrón entre flores amarillas, sobre lo último de nuestro azul." },
    },
  },
};
