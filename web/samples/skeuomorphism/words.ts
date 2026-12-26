import type { TemplateWords, Words } from "../words";

/** The kitchen radio of the photo, on its walnut sideboard, with the papers that came in the box. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "98.6 MHz",
    heroLead: "Jazz Nights · 22:14",
    primary: "Scan",
    secondary: "Memory",
    cardTitle: "Before you switch it on",
    cardBody: "Let the case warm up to the room. Turn the volume knob all the way down, then slowly to the right. It clicks once, that is normal.",
    specimenHeading: "Model 7, serial plate",
    specimenBody: "Assembled and tuned by hand.",
    label: "Guarantee card",
    placeholder: "name@example.com",
    helper: "Two years on the parts, five on the walnut.",
  },
  es: {
    heroTitle: "98.6 MHz",
    heroLead: "Noches de Jazz · 22:14",
    primary: "Buscar",
    secondary: "Memoria",
    cardTitle: "Antes de encenderlo",
    cardBody: "Deja que la caja tome la temperatura del cuarto. Baja el volumen del todo y súbelo despacio. Suena un clic, es normal.",
    specimenHeading: "Modelo 7, placa de serie",
    specimenBody: "Armado y ajustado a mano.",
    label: "Tarjeta de garantía",
    placeholder: "nombre@ejemplo.com",
    helper: "Dos años para las piezas, cinco para el nogal.",
  },
};

/** Stations by frequency. The first one is what the radio plays when it is delivered. */
export const radio: Words<{
  band: string;
  volume: string;
  tuning: string;
  power: string;
  tag: string;
  off: string;
  static: string;
  stations: { at: number; name: string }[];
}> = {
  en: {
    band: "FM STEREO",
    volume: "Volume",
    tuning: "Tuning",
    power: "Power",
    tag: "Model 7, walnut edition",
    off: "off",
    static: "· · · only rain · · ·",
    stations: [
      { at: 98.6, name: "Jazz Nights" },
      { at: 102.4, name: "Dance Kitchen" },
      { at: 106.8, name: "Requests till dawn" },
      { at: 89.2, name: "Harbour weather" },
      { at: 93.4, name: "Slow piano" },
    ],
  },
  es: {
    band: "FM ESTÉREO",
    volume: "Volumen",
    tuning: "Sintonía",
    power: "Encendido",
    tag: "Modelo 7, edición nogal",
    off: "apagado",
    static: "· · · solo lluvia · · ·",
    stations: [
      { at: 98.6, name: "Noches de Jazz" },
      { at: 102.4, name: "Cocina bailable" },
      { at: 106.8, name: "Complacencias" },
      { at: 89.2, name: "El clima del puerto" },
      { at: 93.4, name: "Piano lento" },
    ],
  },
};
