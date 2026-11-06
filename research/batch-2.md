# Tanda 2: selección propuesta

**Estado: aprobada por Sergio; las 31 entradas están escritas en `data/styles/` (2026-11-05).** Las preguntas 2 y 3 se aplicaron con la respuesta recomendada; ver "Resultado" al final.

Fuente de candidatos: los 62 de `research/census.json` que aún no están en `data/styles/`. Criterios (de `docs/decisions.md`): distintos entre sí, al menos un ejemplo real vivo y mostrable en CSS o en un componente React pequeño. Se partió de la semilla de 31 slugs de la petición y se confirmó o reemplazó cada uno con evidencia.

Cómo se comprobó (2026-11-05):
- Los 93 `example_urls` de los 62 candidatos responden **HTTP 200** con curl. Eso prueba que el enlace vive, **no** que muestre el estilo: la confirmación visual de cada ejemplo (y su `checked_at`) se hace al escribir la entrada, como en la tanda 1.
- Para los candidatos sin ejemplo en el censo busqué candidatos nuevos y comprobé solo que responden 200. Van marcados **por abrir**.

## Selección: 31 estilos

### Patrones de layout (6)

| Slug | Confianza censo | Ejemplos (estado) | Notas |
|---|---|---|---|
| `scrollytelling` | high | NYT Snow Fall (2012); The Pudding, song repetition | Dos ejemplos de producción. |
| `masonry-layout` | high | WebKit demos grid3 photos y newspaper; masonry.desandro.com | `display: grid-lanes` es experimental (MDN); la muestra necesita un respaldo con columnas o JS. |
| `split-screen-layout` | medium | stoutcollective.com | **Solo un ejemplo vivo** (otros tres del censo fallaron en la fase A). Buscar un segundo al escribir la entrada. |
| `infinite-canvas` | high | tldraw.dev; excalidraw.com | Patrón de producto, no de sitio de marketing (decisión 9). Muestra como componente React con pan y zoom. |
| `card-based-layout` | high | Material 3 cards; MDN layout cookbook | Ambos son documentación con demos; buscar un sitio de producción. |
| `broken-grid-layout` | medium | marble.com.au; lmchabot.com | Ejemplos tomados de HubSpot; absorbe "asymmetric" y "overlapping layers". |

### Interacciones (5)

| Slug | Confianza | Ejemplos | Notas |
|---|---|---|---|
| `custom-cursor` | medium | codrops/AnimatedCustomCursor (MIT); fuzionix/curzr | Repos con demo; al escribir, enlazar la demo en vivo y no solo el repo. |
| `view-transitions` | high | codrops/astro-shop-view-transitions; codrops/MorphingPageTransition | Entrada de técnica (decisión 10). |
| `magnetic-button` | medium | codrops/MagneticButtons (MIT); codrops/3DGridContentPreview (MIT) | La inspiración en Cuberto sigue [sin verificar]. |
| `smooth-scroll` | medium | lenis.darkroom.engineering | Un ejemplo. Se distingue de `scroll-driven-animation` (aquella anima con la posición del scroll; esta suaviza el scroll en sí). |
| `parallax-scrolling` | medium | Keith Clark, pure CSS parallax; Prinzhorn/skrollr | `name.es` "efecto parallax" ya decidido (respuesta 6). |

### Estilos de época (11)

| Slug | Confianza | Ejemplos | Notas |
|---|---|---|---|
| `frutiger-aero` | high | khang-nd/7.css | 7.css recrea Windows 7 (Aero), que es solo una parte del estilo. **Buscar un ejemplo que muestre el estilo completo** (cielos, agua, burbujas). |
| `material-design` | medium | m3.material.io | Separado de `material-you` (decisión 6). m3.material.io documenta M3; buscar un ejemplo de Material 1/2. |
| `material-you` | high | m3.material.io; Android Developers, Wear design language | Absorbe Material 3 Expressive como alias. |
| `fluent-design` | high | fluent2.microsoft.design | Un ejemplo. |
| `classic-mac-ui` | medium | system.css (sitio y repo) | |
| `web-1-0-geocities` | medium | spacejam.com/1996; geocities.restorativland.org | Space Jam 1996 es un sitio original que sigue vivo. |
| `retro-windows-ui` | medium | 98.css (sitio y repo); XP.css | |
| `synthwave-outrun` | medium | robb0wen/synthwave-vscode (repo); **por abrir**: daisyUI synthwave-outrun trend page; demo CSS de drjulsgilliam (GitHub Pages) | El censo solo tiene un tema de VS Code. Los dos candidatos nuevos responden 200 pero son demos. |
| `pixel-art-ui` | medium | NES.css (sitio y repo) | |
| `anti-design` | medium | **por abrir**: superthingcoffee.com, bryantcodes.art, weatherishappening.com, tinytracks.app | El censo no tenía ejemplos. Los cuatro salen de la página "Anti-Design" de Design Styles Showcase (sin autor ni licencia declarados). Relación con `brutalism`: par más amplio, no padre (coverage.md, respuesta 5). |
| `maximalism-web` | low | **por abrir**: teardwn.com, monomono.studio | El censo no tenía ejemplos. Ambos salen de la etiqueta "maximalist" de One Page Love. Si ninguno muestra el estilo al abrirlo, se cae. |

### Movimientos artísticos (4)

| Slug | Confianza | Ejemplos | Notas |
|---|---|---|---|
| `art-nouveau` | low | daisyUI art-nouveau demo | Solo una demo, ningún ejemplo de producción verificado. |
| `psychedelic` | low | daisyUI psychedelic trend page | Solo una página de catálogo. |
| `mid-century-modern` | low | daisyUI mid-century-modern demo | Solo una demo. |
| `collage` | medium | awwwards.com/sites/seated; daisyUI collage | **Reemplaza a `surrealism`.** |

Los tres primeros pasan el criterio solo con demos de daisyUI, igual que algunos ejemplos de la tanda 1 (De Stijl, Bauhaus). Al escribir las entradas busco un ejemplo de producción para cada uno; si no aparece, la entrada lo dice.

### Efectos (5)

| Slug | Confianza | Ejemplos | Notas |
|---|---|---|---|
| `glitch-effect` | medium | three.js postprocessing glitch; codrops/CSSGlitchEffect | Ojo con fotosensibilidad (WCAG 2.3.1). |
| `kinetic-typography` | medium | codrops/KineticTypePageTransition (MIT); codrops/RepetitiveTypography (MIT) | |
| `particle-effects` | high | particles.js; tsParticles | |
| `duotone` | medium | jmperezperez.com, duotone con blend modes | Un artículo con CodePen incrustado; buscar un sitio de producción. |
| `dithering` | low | shaders.paper.design; niccolofanton/dithering-shader (MIT) | Distinto de `halftone` (trama ordenada o difusión de error con pocos colores, frente a puntos de tamaño variable). Hay que quitar el alias "dithering" de la nota de `halftone` si se aprueba. |

## Cambio respecto a la semilla

| Sale | Entra | Motivo |
|---|---|---|
| `surrealism` | `collage` | El censo no tiene ningún ejemplo web de surrealismo, y la búsqueda del 2026-11-05 solo dio fragmentos (un sitio de moda de 2012, fichas de DesignRush) sin abrir. `collage` tiene un sitio en Awwwards y una demo, un origen fechable (papier collé, 1912) y se muestra con CSS (capas, rotaciones, recortes). |

Los otros 30 de la semilla se confirman, con las reservas marcadas arriba.

## Reservas (si cae alguno al abrir los ejemplos)

Todos con 2 o más ejemplos que responden 200: `terminal-crt-ui` (terminalcss.xyz, cool-retro-term), `ascii-rendering` (play.ertdfgcvb.xyz, three.js ASCII), `text-scramble` (GSAP ScrambleText, use-scramble), `marquee` (codrops CSSMarqueeMenu y MarqueeMenu), `svg-morph` (codrops MorphingBackgroundShapes, g-harel/blobs), `gooey-effect` (codrops CreativeGooeyEffects, GooeyCursor), `indie-web-revival` (neocities.org, 32bit.cafe, personalsit.es).

## Fuera de esta tanda

Los otros 31 candidatos del censo (62 menos los 31 elegidos) esperan a una tanda 3: `ascii-rendering`, `cassette-futurism`, `chat-first-layout`, `dada`, `dark-mode`, `editorial-layout`, `flat-2-0`, `full-bleed-layout`, `glass-refraction-shader`, `gooey-effect`, `gradient-border-glow`, `human-scribble`, `indie-web-revival`, `japanese-minimalism`, `linocut`, `lottie-animation`, `marquee`, `mcbling`, `metro`, `micro-interactions`, `punk-zine`, `scrapbook`, `spotlight-hover`, `streamline-moderne`, `surrealism`, `svg-morph`, `terminal-crt-ui`, `text-scramble`, `variable-font-animation`, `watercolor`, `webgl-image-distortion`.
## Resultado (2026-11-05)

Ejemplos abiertos en el navegador el 2026-11-05. Cambios respecto a la tabla de arriba:

- **Ningún estilo se cayó**; no hizo falta usar reservas.
- `scrollytelling`: The Pudding se descartó (la parte abierta es un artículo con gráficos, no scrollytelling); entra la demo sticky-side de Scrollama (MIT).
- `broken-grid-layout`: marble.com.au hoy tiene un diseño centrado convencional y se descartó. Queda **un solo ejemplo** (lmchabot.com).
- `split-screen-layout`: sigue con **un solo ejemplo** (stoutcollective.com); la búsqueda no dio otro verificado.
- `frutiger-aero`: entra The Frutiger Aero Archive, que muestra el estilo completo (césped, cielo, paneles brillantes).
- `material-design`: entra m2.material.io (pautas de Material 2, aún en línea).
- `view-transitions`: entra la colección de demos de Bramus (view-transitions.chrome.dev, Apache-2.0).
- `anti-design`: weatherishappening.com encaja bien; superthingcoffee.com, solo en parte. bryantcodes.art no cargó y tinytracks.app no se abrió.
- `maximalism-web`: teardwn.com encaja; monomono.studio se descartó (un único patrón de tipografía repetida). Queda **un solo ejemplo**.
- `synthwave-outrun`, `art-nouveau`, `psychedelic`, `mid-century-modern`: solo demos de daisyUI, que son la misma plantilla recoloreada y dan una señal débil. La entrada lo dice.
- `glitch-effect`: la demo de CSSGlitchEffect devuelve 404; el ejemplo de three.js se abre tras un aviso de fotosensibilidad y no se vio el efecto.
- `dithering`: `year_start` queda vacío. El 2025 del censo solo fecha una recuperación en la web.
- `masonry-layout` (2009) y `retro-windows-ui` (1995) ganan `year_start` con fuente. `psychedelic`, `kinetic-typography`, `duotone`, `card-based-layout`, `split-screen-layout`, `broken-grid-layout`, `infinite-canvas` y `maximalism-web` quedan sin año, con el motivo en `origin.notes`.

## Preguntas para Sergio (respondidas)

1. ¿Apruebas los 31? **Recomendado: sí**, con el cambio `surrealism` → `collage`.
2. `anti-design` y `maximalism-web` dependen de ejemplos que aún no abrí. Si al abrirlos no muestran el estilo, ¿los cambio por reservas sin volver a preguntar? **Recomendado: sí**, por `terminal-crt-ui` y `ascii-rendering`, anotándolo en el informe.
3. `art-nouveau`, `psychedelic` y `mid-century-modern` solo tienen demos de daisyUI. ¿Basta una demo como ejemplo? **Recomendado: sí, como en la tanda 1**, con la limitación escrita en la entrada.
