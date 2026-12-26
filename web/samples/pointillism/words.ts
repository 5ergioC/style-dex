import type { TemplateWords, Words } from "../words";

/** A museum room about Seurat's Circus Sideshow. */
export const template: Words<Partial<TemplateWords>> = {
  en: {
    heroTitle: "Painting with dots of light",
    heroLead: "Seurat set pure colours side by side and let the eye mix them. Step back and the dots become a crowd at night.",
    primary: "Zoom into the canvas",
    secondary: "Audio guide",
    cardTitle: "Stand here, then there",
    cardBody: "From one metre it is orange and blue. From four it is gaslight. The bench is at four metres for a reason.",
    specimenHeading: "The trombone player",
    specimenBody: "Nobody in the crowd is looking at him.",
    label: "Get the audio guide",
    placeholder: "you@example.com",
    helper: "Eleven minutes, one painting.",
  },
  es: {
    heroTitle: "Pintar con puntos de luz",
    heroLead: "Seurat puso colores puros uno al lado del otro y dejó que el ojo los mezclara. Aléjate y los puntos se vuelven una multitud de noche.",
    primary: "Acercarse al lienzo",
    secondary: "Audioguía",
    cardTitle: "Párate aquí, luego allá",
    cardBody: "A un metro es naranja y azul. A cuatro es luz de gas. Por algo la banca está a cuatro metros.",
    specimenHeading: "El del trombón",
    specimenBody: "Nadie del público lo está mirando.",
    label: "Recibe la audioguía",
    placeholder: "tu@ejemplo.com",
    helper: "Once minutos, una sola pintura.",
  },
};

/** Menu, caption and the hint beside it. */
export const page: Words<{ brand: string; nav: string[]; caption: string; hint: string }> = {
  en: { brand: "Neo-Impressionism", nav: ["Room 4", "Audio guide"], caption: "Georges Seurat, Circus Sideshow, 1887–88", hint: "Move over the painting to bring the dots closer." },
  es: { brand: "Neoimpresionismo", nav: ["Sala 4", "Audioguía"], caption: "Georges Seurat, Parada de circo, 1887–88", hint: "Pasa sobre la pintura para acercar los puntos." },
};
