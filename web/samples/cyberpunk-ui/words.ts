import type { TemplateWords, Words } from "../words";

/** NEON//GRID, a courier game set in the rain. */
export const template: Words<TemplateWords> = {
  en: {
    heroTitle: "Night city runner",
    heroLead: "Deliver the package across six districts before the network goes dark.",
    primary: "Play free",
    secondary: "Trailer",
    cardTitle: "Job 014: umbrella man",
    cardBody: "He waits under the orange sign and will not give a name. The case is cold to the touch. Do not open it, do not scan it and do not take the train: the gates log everyone.",
    specimenHeading: "Signs you can read at a run",
    specimenBody: "Yellow is a job. Magenta is trouble.",
    label: "Get the next drop point",
    placeholder: "runner@neon.example",
    helper: "One message per job. It deletes itself at dawn.",
  },
  es: {
    heroTitle: "Night city runner",
    heroLead: "Entrega el paquete cruzando seis distritos antes de que se apague la red.",
    primary: "Jugar gratis",
    secondary: "Tráiler",
    cardTitle: "Encargo 014: el del paraguas",
    cardBody: "Espera bajo el letrero naranja y no va a dar su nombre. El maletín está frío al tacto. No lo abras, no lo escanees y no tomes el tren: los torniquetes registran a todos.",
    specimenHeading: "Letreros que se leen corriendo",
    specimenBody: "Amarillo es trabajo. Magenta es problema.",
    label: "Recibe el próximo punto de entrega",
    placeholder: "runner@neon.example",
    helper: "Un mensaje por encargo. Se borra solo al amanecer.",
  },
};

/** Words drawn by the decor. */
export const page: Words<{ season: string; nav: string; hud: { district: string; signal: string; strong: string; uplink: string } }> = {
  en: { season: "Season 03 live", nav: "Missions · Crew · Store", hud: { district: "District", signal: "Signal", strong: "Strong", uplink: "Uplink" } },
  es: { season: "Temporada 03 en vivo", nav: "Misiones · Equipo · Tienda", hud: { district: "Distrito", signal: "Señal", strong: "Fuerte", uplink: "Enlace" } },
};
