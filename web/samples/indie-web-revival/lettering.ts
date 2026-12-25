// Written by scripts/art/indie-web-revival.py. Do not edit by hand.

/** Headings in pixel type: [top, width, height, text] inside words-<locale>.png, in CSS pixels. */
export const HEADINGS = {
  "en": {
    "nav": [
      0,
      120,
      24,
      "my house"
    ],
    "now": [
      28,
      124,
      24,
      "right now"
    ],
    "drawer": [
      56,
      272,
      30,
      "The Good Drawer"
    ],
    "log": [
      90,
      182,
      38,
      "porch log"
    ],
    "guests": [
      132,
      134,
      24,
      "guestbook"
    ],
    "rules": [
      160,
      202,
      30,
      "House Rules"
    ],
    "ring": [
      194,
      242,
      24,
      "The Nightshift Ring"
    ],
    "wall": [
      222,
      302,
      38,
      "good neighbors"
    ]
  },
  "es": {
    "nav": [
      0,
      96,
      20,
      "mi casa"
    ],
    "now": [
      24,
      164,
      20,
      "ahora mismo"
    ],
    "drawer": [
      48,
      226,
      32,
      "El cajón bueno"
    ],
    "log": [
      84,
      330,
      38,
      "diario del porche"
    ],
    "guests": [
      126,
      188,
      20,
      "libro de visitas"
    ],
    "rules": [
      150,
      262,
      30,
      "Reglas de la casa"
    ],
    "ring": [
      184,
      222,
      20,
      "El anillo nocturno"
    ],
    "wall": [
      208,
      306,
      30,
      "buenos vecinos"
    ]
  }
} as const;

/** The 88x31 buttons, top to bottom as they stand in buttons.png; each row has three frames. */
export const BUTTONS = [
  "Not Your Sweater",
  "Porch Light Club",
  "Snail Mail Society",
  "Ministry of Fog",
  "Toast Index",
  "bog.zone",
  "One (1) Rock",
  "Radio Búho FM",
  "I love lichen",
  "Night Library",
  "Only Birds",
  "Club de Sopa",
  "Tide Table",
  "Hand Made",
  "Knit Wits",
  "Reviewed by Cat",
  "Moon",
  "Rain Diary",
  "Beetle Parking",
  "Ghost in Room 9",
  "Worm Facts",
  "Spoon Museum",
  "Mushroom Swap",
  "Outdoors",
  "Siesta Web Ring"
] as const;

/** Pixel icons, left to right as they stand in icons.png. */
export const ICONS = ["door", "log", "drawer", "crawler", "boot", "letter", "moon", "cellar", "face", "ear", "cup", "bulb", "owl", "cap", "snail", "heart"] as const;
