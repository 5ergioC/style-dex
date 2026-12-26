import type { TemplateWords, Words } from "../words";

/** Night Drive, a band on tour along an empty coast road. */
export const template: Words<TemplateWords> = {
  en: {
    heroTitle: "Outrun",
    heroLead: "Nine songs for an empty coast road, played with the lights off. The tour starts where the sun gets stuck.",
    primary: "Tickets",
    secondary: "Play side A",
    cardTitle: "Stop 4: the drive-in",
    cardBody: "Bring the car. We play on the roof of the snack bar and you tune in on 88.9. Headlights are the applause, so charge the battery.",
    specimenHeading: "Dashboard lettering",
    specimenBody: "It leans because it is late.",
    label: "Save me a parking spot",
    placeholder: "driver@nightdrive.example",
    helper: "Doors open at dusk. We write once, with the map.",
  },
  es: {
    heroTitle: "Outrun",
    heroLead: "Nueve canciones para una carretera costera vacía, tocadas con las luces apagadas. La gira empieza donde el sol se queda atascado.",
    primary: "Entradas",
    secondary: "Oír el lado A",
    cardTitle: "Parada 4: el autocine",
    cardBody: "Trae el carro. Tocamos en el techo de la cafetería y tú sintonizas el 88.9. Los aplausos son con las luces altas, así que carga la batería.",
    specimenHeading: "Letras de tablero",
    specimenBody: "Se inclinan porque van tarde.",
    label: "Guárdame un lugar",
    placeholder: "tu@nightdrive.example",
    helper: "Abrimos al anochecer. Escribimos una vez, con el mapa.",
  },
};

/** Words drawn by the decor. */
export const page: Words<{ nav: string }> = {
  en: { nav: "Tour · Music · Merch" },
  es: { nav: "Gira · Música · Tienda" },
};
