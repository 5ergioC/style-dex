import type { TemplateWords, Words } from "../words";

/** An afternoon with a paint program and a Roman emperor. */
export const template: Words<TemplateWords> = {
  en: {
    heroTitle: "Save changes to \"untitled\" before closing?",
    heroLead: "You spent forty minutes on his hair.",
    primary: "Yes",
    secondary: "No",
    cardTitle: "Note Pad",
    cardBody: "Feed the cat. Give the modem back. Ask Ines how she got a grey sky out of black dots and patience.",
    specimenHeading: "Bitmap type, drawn by hand",
    specimenBody: "Black or white. Nothing in between.",
    label: "Send the picture to:",
    placeholder: "ines@office.example",
    helper: "It goes out as soon as nobody is on the phone.",
  },
  es: {
    heroTitle: "¿Guardar los cambios de \"sin título\" antes de cerrar?",
    heroLead: "Llevas cuarenta minutos en ese peinado.",
    primary: "Sí",
    secondary: "No",
    cardTitle: "Bloc de notas",
    cardBody: "Darle comida al gato. Devolver el módem. Preguntarle a Inés cómo sacó un cielo gris con puntos negros y paciencia.",
    specimenHeading: "Letra de mapa de bits, hecha a mano",
    specimenBody: "Negro o blanco. Nada en el medio.",
    label: "Enviar el dibujo a:",
    placeholder: "ines@oficina.example",
    helper: "Sale en cuanto nadie esté usando el teléfono.",
  },
};

/** Words drawn by the decor. */
export const page: Words<{ menu: string[]; disk: string; window: string; pictures: string }> = {
  en: { menu: ["File", "Edit", "Goodies", "Font", "Style"], disk: "System", window: "untitled", pictures: "Pictures" },
  es: { menu: ["Archivo", "Edición", "Extras", "Letra", "Estilo"], disk: "Sistema", window: "sin título", pictures: "Imágenes" },
};
