import type { TemplateWords, Words } from "../words";

/** BZZZT!, the zine of a music scene that owns one amplifier. This is the issue in which it dies. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Who killed the amp?",
    heroLead: "Three bands, one amplifier. On Friday it went bzzzt halfway through a song about soup. We asked everybody who was there. Everybody blames the drummer.",
    primary: "Read the evidence",
    secondary: "Confess",
    cardTitle: "Knees, live at the laundrette",
    cardBody:
      "Nine songs in eleven minutes. Somebody's washing was still going round, so we got the spin cycle as a tenth. The singer fell off dryer no. 4 and finished the set from the floor, which was warm. Then the manager turned the lights on and everybody folded towels. Best night of the year. I still have a sock that isn't mine.",
    specimenHeading: "Rub-down letters, one sheet",
    specimenBody: "No E left. Use a 3.",
    label: "Send us your address",
    placeholder: "you@yourhouse.example",
    helper: "The e-mail one. No. 8 comes out when the stapler comes back.",
  },
  es: {
    heroTitle: "¿Quién mató al ampli?",
    heroLead: "Tres bandas, un amplificador. El viernes hizo bzzzt a mitad de una canción sobre sopa. Les preguntamos a todos los que estaban. Todos culpan al baterista.",
    primary: "Ver las pruebas",
    secondary: "Confesar",
    cardTitle: "Knees, en vivo en la lavandería",
    cardBody:
      "Nueve canciones en once minutos. La ropa de alguien seguía dando vueltas, así que el centrifugado fue la décima. El cantante se cayó de la secadora n.º 4 y terminó desde el piso, que estaba tibio. Después el encargado prendió la luz y todos doblamos toallas. La mejor noche del año. Todavía tengo una media que no es mía.",
    specimenHeading: "Letras transferibles, una hoja",
    specimenBody: "Ya no hay E. Usa un 3.",
    label: "Mándanos tu dirección",
    placeholder: "tu@tucasa.example",
    helper: "La de correo electrónico. El n.º 8 sale cuando devuelvan la grapadora.",
  },
};

type Gig = { day: string; who: string; where: string; off?: boolean };

/** In typed text, a word between slashes is struck over with x's. */
export const page: Words<{ issue: string; about: string; signed: string; gigs: Gig[]; tapes: { name: string; note: string }[]; swap: string; cut: string }> = {
  en: {
    issue: "No. 7",
    about: "the paper of a scene with one /amplifire/ amplifier",
    signed: "Written by Mo, who was /dancing/ standing near the exit",
    gigs: [
      { day: "Fri 3", who: "Wet Sergeant + Knees", where: "laundrette, bring coins" },
      { day: "Sat 11", who: "Four Cows One Plug", where: "scout hut, they will shout", off: true },
      { day: "Sun 19", who: "Everybody", where: "bus shelter, until someone complains" },
    ],
    tapes: [
      { name: "Wet Sergeant, «Sit»", note: "Six songs, all called Sit. The /third/ fourth is the good one." },
      { name: "Four Cows One Plug, demo", note: "Forty minutes of a fridge. I have played it twice a day since." },
    ],
    swap: "Swap your zine for ours: BZZZT!, above the chip shop, 12 Cooper St. Ring twice, the bell is also dead.",
    cut: "cut here, or tear it, we don't mind",
  },
  es: {
    issue: "N.º 7",
    about: "el papel de una escena con un solo /anplificador/ amplificador",
    signed: "Lo escribió Mo, que estaba /bailando/ parado cerca de la salida",
    gigs: [
      { day: "Vie 3", who: "Wet Sergeant + Knees", where: "lavandería, lleva monedas" },
      { day: "Sáb 11", who: "Four Cows One Plug", where: "salón comunal, van a gritar", off: true },
      { day: "Dom 19", who: "Todo el mundo", where: "parada del bus, hasta que alguien se queje" },
    ],
    tapes: [
      { name: "Wet Sergeant, «Sit»", note: "Seis canciones, todas se llaman Sit. La buena es la /tercera/ cuarta." },
      { name: "Four Cows One Plug, demo", note: "Cuarenta minutos de una nevera. Desde entonces la pongo dos veces al día." },
    ],
    swap: "Cambia tu fanzine por el nuestro: BZZZT!, arriba de la pollería, Cooper St. 12. Timbra dos veces, el timbre también murió.",
    cut: "corta por aquí, o rasga, nos da igual",
  },
};
