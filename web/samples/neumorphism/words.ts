import type { TemplateWords, Words } from "../words";

/** The home panel of the photo: one room, its music and its switches. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Living room",
    heroLead: "3 speakers, 1 lamp on",
    primary: "Play here",
    secondary: "All off",
    cardTitle: "Good night, at 23:30",
    cardBody: "Lamp off, blinds down, music fading over ten minutes. The hallway light stays on for the cat.",
    specimenHeading: "Panel lettering",
    specimenBody: "Dark enough to read from the sofa.",
    label: "Share this room with",
    placeholder: "name@example.com",
    helper: "They can use the switches, not change the schedule.",
  },
  es: {
    heroTitle: "Sala",
    heroLead: "3 parlantes, 1 lámpara encendida",
    primary: "Sonar aquí",
    secondary: "Apagar todo",
    cardTitle: "Buenas noches, a las 23:30",
    cardBody: "Lámpara apagada, persianas abajo y la música que baja en diez minutos. La luz del pasillo se queda para el gato.",
    specimenHeading: "Letra del panel",
    specimenBody: "Se lee bien desde el sofá.",
    label: "Compartir esta sala con",
    placeholder: "nombre@ejemplo.com",
    helper: "Podrán usar los botones, no cambiar los horarios.",
  },
};

type Device = { name: string; on: string; off: string };

export const home: Words<{
  playing: string;
  paused: string;
  back: string;
  list: string;
  previous: string;
  next: string;
  play: string;
  pause: string;
  position: string;
  search: string;
  /** Speakers, lamp, blinds, heating. */
  devices: Device[];
  count: (speakers: number, lamps: number) => string;
  tracks: { name: string; by: string }[];
}> = {
  en: {
    playing: "Now playing",
    paused: "Paused",
    back: "Back",
    list: "Queue",
    previous: "Previous",
    next: "Next",
    play: "Play",
    pause: "Pause",
    position: "Position in the song",
    search: "Search rooms and devices",
    devices: [
      { name: "Speakers", on: "Playing", off: "Silent" },
      { name: "Lamp", on: "40%", off: "Off" },
      { name: "Blinds", on: "Open", off: "Closed" },
      { name: "Heating", on: "21 °C", off: "Off until 18:00" },
    ],
    count: (speakers, lamps) => `${speakers || "No"} speakers, ${lamps || "no"} lamp on`,
    tracks: [
      { name: "Slow Tide", by: "Harbour Lights" },
      { name: "Kettle Song", by: "Aunt Marrow" },
      { name: "Third Stair", by: "The Quiet Lift" },
    ],
  },
  es: {
    playing: "Sonando",
    paused: "En pausa",
    back: "Volver",
    list: "Lista",
    previous: "Anterior",
    next: "Siguiente",
    play: "Reproducir",
    pause: "Pausar",
    position: "Posición en la canción",
    search: "Buscar cuartos y aparatos",
    devices: [
      { name: "Parlantes", on: "Sonando", off: "Callados" },
      { name: "Lámpara", on: "40%", off: "Apagada" },
      { name: "Persianas", on: "Abiertas", off: "Cerradas" },
      { name: "Calefacción", on: "21 °C", off: "Hasta las 18:00" },
    ],
    count: (speakers, lamps) => `${speakers || "Sin"} parlantes, ${lamps ? "1 lámpara encendida" : "lámpara apagada"}`,
    tracks: [
      { name: "Slow Tide", by: "Harbour Lights" },
      { name: "Kettle Song", by: "Aunt Marrow" },
      { name: "Third Stair", by: "The Quiet Lift" },
    ],
  },
};
