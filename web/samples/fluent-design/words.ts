import type { TemplateWords, Words } from "../words";

/** The settings window of the photo. Its switches do what they say to this very desktop. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Personalisation",
    heroLead: "Accent colour, taken from the wallpaper",
    primary: "Change",
    secondary: "Reset",
    cardTitle: "Night light is on",
    cardBody: "Colours stay warmer until 07:00. The lake will look the same, your eyes will not.",
    specimenHeading: "Segoe UI Variable",
    specimenBody: "Text size 100%. Letters get sturdier as they get smaller.",
    label: "Find my device",
    placeholder: "name@example.com",
    helper: "If this PC gets lost, we write here first.",
  },
  es: {
    heroTitle: "Personalización",
    heroLead: "Color de énfasis, tomado del fondo",
    primary: "Cambiar",
    secondary: "Volver",
    cardTitle: "Luz nocturna activada",
    cardBody: "Los colores se quedan cálidos hasta las 07:00. El lago se verá igual, tus ojos no.",
    specimenHeading: "Segoe UI Variable",
    specimenBody: "Tamaño de texto 100%. La letra engorda un poco cuando se achica.",
    label: "Encontrar mi equipo",
    placeholder: "nombre@ejemplo.com",
    helper: "Si este PC se pierde, escribimos aquí primero.",
  },
};

export const desktop: Words<{
  app: string;
  nav: string[];
  clear: [string, string];
  dark: [string, string];
  quick: string;
  tiles: string[];
  brightness: string;
  volume: string;
}> = {
  en: {
    app: "Settings",
    nav: ["System", "Personalisation", "Apps", "Accounts", "Privacy"],
    clear: ["Transparency effects", "Windows and surfaces appear translucent"],
    dark: ["Dark mode", "Apps follow the system setting"],
    quick: "Quick settings",
    tiles: ["Wi-Fi", "Bluetooth", "Airplane", "Focus", "Night light", "Cast"],
    brightness: "Brightness",
    volume: "Volume",
  },
  es: {
    app: "Configuración",
    nav: ["Sistema", "Personalización", "Aplicaciones", "Cuentas", "Privacidad"],
    clear: ["Efectos de transparencia", "Las ventanas se ven translúcidas"],
    dark: ["Modo oscuro", "Las aplicaciones siguen al sistema"],
    quick: "Ajustes rápidos",
    tiles: ["Wi-Fi", "Bluetooth", "Avión", "Enfoque", "Luz nocturna", "Transmitir"],
    brightness: "Brillo",
    volume: "Volumen",
  },
};
