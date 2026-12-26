import type { TemplateWords, Words } from "../words";

/** Milano 81, a shop of lamps that do not match anything. */
export const template: Words<TemplateWords> = {
  en: {
    heroTitle: "Loud lamps for quiet rooms",
    heroLead: "Laminate, terrazzo and neon in limited runs of fifty.",
    primary: "Shop the drop",
    secondary: "See the rugs",
    cardTitle: "Lamp no. 12, Big Nose",
    cardBody: "A green cone, a yellow ball and one leg too many. It lights a corner, starts arguments and comes with a spare bulb.",
    specimenHeading: "Letters for the window",
    specimenBody: "Bigger than the lamp, if they fit.",
    label: "Tell me when it is back",
    placeholder: "you@milano81.example",
    helper: "Fifty of each. Then we break the mould.",
  },
  es: {
    heroTitle: "Lámparas ruidosas, cuartos callados",
    heroLead: "Laminado, terrazo y neón en series limitadas de cincuenta.",
    primary: "Ver la colección",
    secondary: "Ver alfombras",
    cardTitle: "Lámpara n.º 12, Narizota",
    cardBody: "Un cono verde, una bola amarilla y una pata de más. Ilumina un rincón, provoca discusiones y trae un bombillo de repuesto.",
    specimenHeading: "Letras para la vitrina",
    specimenBody: "Más grandes que la lámpara, si caben.",
    label: "Avísenme cuando vuelva",
    placeholder: "tu@milano81.example",
    helper: "Cincuenta de cada una. Después rompemos el molde.",
  },
};

/** Words drawn by the decor. */
export const page: Words<{ nav: string; tag: string }> = {
  en: { nav: "Shop · Lamps · Rugs · Cart (2)", tag: "NEW!" },
  es: { nav: "Tienda · Lámparas · Alfombras · Carrito (2)", tag: "¡NUEVO!" },
};
