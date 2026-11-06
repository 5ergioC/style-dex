# Tanda 3: selección propuesta

**Estado: aprobada por Sergio el 2026-11-06, con las cuatro respuestas recomendadas.** Entradas escritas; ver "Resultado" al final.

Candidatos: 5 del censo sin entrada (scrapbook, surrealism, editorial-layout, ascii-rendering, webgl-image-distortion) y 8 nuevos propuestos por Sergio (cybercore, luxury-typography, conceptual-sketch, ethereal, bohemian, victorian, wabi-sabi, paper-fold-texture). Criterios de `docs/decisions.md`: estilos distintos entre sí, con al menos un ejemplo real en vivo y que se puedan mostrar con CSS o con un componente React pequeño.

Cómo se comprobó (2026-11-06):
- Los ejemplos marcados **abierto** se cargaron en el navegador integrado de la app (Chrome no estaba conectado) y se miraron en captura de pantalla o leyendo su texto.
- Las definiciones vienen de las páginas de daisyUI UI trends, leídas el 2026-11-06. Cada una cita sus propias referencias (Aesthetics Wiki, CARI, The Met, V&A, Vogue, MoMA), que **no** abrí.
- Las búsquedas de ejemplos usaron búsqueda web, las etiquetas de One Page Love y el catálogo de Oversight Supply. Oversight (supply.madebyoversight.com) es un mercado de 192 plantillas de Webflow y Framer: no tiene etiquetas de estilo y no aportó ningún ejemplo útil.

## Selección: 5 entradas firmes y 2 condicionales

| Slug propuesto | Kinds | Ejemplos (estado) | Fuente de la definición | Notas |
|---|---|---|---|---|
| `editorial-layout` | layout-pattern | **abierto**: readvisions.com (revista *Visions*: titular de exhibición enorme, columnas, ilustración); **abierto**: labs.jensimmons.com (Experimental Layout Lab); por abrir: demo *newspaper* de WebKit (requiere grid-lanes) | daisyUI *Editorial Design*: es un campo profesional, no un movimiento; viene de la prensa y entra en la web desde los años noventa | Patrón de maquetación: columnas, pull quotes, pies de foto, ritmo. Sin `year_start` (no hay un año de origen). |
| `quiet-luxury` (absorbe `luxury-typography`) | visual-style | **abierto**: therow.com (foto en blanco y negro, tipografía pequeña con mucho espaciado, márgenes amplios; la etiqueta es **inferencia mía**, ninguna fuente abierta llama así al sitio) | daisyUI *Quiet Luxury*: la etiqueta se dispara en 2023 en la prensa de moda (cita Vogue y Euronews) | Ver "Solapamientos". `year_start` 2023 solo si al escribir la entrada abro Vogue o Euronews. |
| `hand-drawn-ui` (absorbe `conceptual-sketch` y `human-scribble` del censo) | visual-style, technique | **abierto**: drawably.dev (25 controles dibujados a mano que se vuelven a trazar en cada montaje; npm `drawably` 0.4.2, MIT); **abierto**: notion.com/product/ai (personajes dibujados a mano en el hero); **abierto, parcial**: makegarden.uk (logotipo escrito a mano; resto sobrio) | daisyUI *Hand-Drawn UI*: es una categoría de técnica, no un movimiento fechado; enlaza con Arts and Crafts. DesignRush 2026, tendencia 5 "Human Scribble" (censo) | Nombre canónico: `hand-drawn-ui`, más amplio que "conceptual sketch". |
| `ascii-rendering` | effect, technique | **abierto**: play.ertdfgcvb.xyz (editor en vivo de animaciones en caracteres ASCII; play.core, Apache-2.0, 2020); por abrir: ejemplo de three.js `effects / ascii` | Censo; three.js trae `AsciiEffect` como ejemplo oficial | `year_start` 2020 sería solo el mínimo de play.core; el arte ASCII es mucho más antiguo. Lo decidiré con fuente al escribir. |
| `webgl-image-distortion` | effect, interaction | **abierto**: demo *Liquid Distortion* de Codrops (carga; la distorsión se ve al mover el puntero); falta un sitio en producción | Censo (repos de Codrops, 2017) | Débil: solo hay demos. Busco un sitio real al escribir la entrada; si no aparece, lo digo en la entrada. |
| `cybercore` (**condicional**) | visual-style | **ninguno** todavía | daisyUI *Cybercore*: es una estética de recuperación surgida hacia 2020 (Pinterest, TikTok) que mezcla Y2K, anime, azul eléctrico, cromo y símbolos celestes; reconoce que sus límites son inestables | Se solapa mucho con `y2k`. **Propuesta**: entra solo si encuentro un sitio vivo; si no, se queda como alias de `y2k`. |
| `wabi-sabi` (**condicional**) | visual-style | **ninguno** de producción; sin abrir: el artículo "The Elegance of Imperfection" de A List Apart y el tema WabiPress de WordPress (demo) | daisyUI *Wabi-Sabi*: estética japonesa ligada a la ceremonia del té (siglos XV–XVI); advierte que el uso comercial la simplifica | **Propuesta**: entra si encuentro un sitio en producción (artesanía, cerámica, hostelería); si no, se aplaza. |

## Descartados

| Candidato | Motivo |
|---|---|
| `scrapbook` | Es una variante de `collage` (pegatinas, cinta adhesiva). **Propuesta**: añadirla como alias de `collage`, sin entrada propia. |
| `surrealism` | Segunda búsqueda sin ningún ejemplo web; daisyUI no tiene página para este estilo. Igual que en la tanda 2. |
| `ethereal` | No hay definición con fuente: solo blogs y bancos de imágenes. Lo que describen (degradados suaves, desenfoque, translucidez) ya lo cubren `aurora-ui`, `glassmorphism` y `shader-mesh-gradient`. "Ethereal" en Oversight es solo el nombre de una plantilla SaaS (no la abrí). |
| `bohemian` | Solo aparecen plantillas de boda y guías de paleta; no encontré ningún sitio web real con el estilo. |
| `victorian` | No hay sitios reales, solo listados de fuentes y guías de estilo. Si te interesa la línea ornamental oscura, daisyUI tiene *Gothic / Neo-Gothic* (gótico medieval y neogótico de los siglos XVIII–XIX), un candidato mejor documentado para una tanda futura. |
| `paper-fold-texture` | No hay evidencia de una tendencia: solo bancos de texturas y tutoriales de Photoshop. El acabado de papel ya está en `grain-noise-texture`, `collage` y `risograph`. Los dos ejemplos que probé de la etiqueta *paper* de One Page Love no cargaron o no mostraban el acabado. |

## Solapamientos y nombres canónicos

- **editorial-layout frente a quiet-luxury.** Son ejes distintos. Editorial es una forma de maquetar: columnas, ritmo, pull quotes y pies de foto. Quiet luxury es un estilo visual: paleta contenida, serif refinada o grotesca fina, mucho espacio y detalle de material. La "tipografía de lujo" (serif de alto contraste tipo Didot o Bodoni) entra como rasgo y alias de `quiet-luxury`. Una entrada `luxury-typography` aparte duplicaría las dos.
- **hand-drawn-ui** reúne `conceptual-sketch` (la propuesta de Sergio) y `human-scribble` (censo, DesignRush 2026).
- **cybercore frente a y2k:** ver arriba.

## Librerías (punto 8)

**Vanta** (`tengbao/vanta`). Verificado el 2026-11-06:
- **Licencia:** npm `vanta` 0.5.24 declara MIT. La API de GitHub **también devuelve MIT**, al contrario de lo que decía el encargo; lo dejo anotado para que lo compruebes.
- **Mantenimiento:** el último push al repositorio es del 2024-03-03 y la última versión en npm, 0.5.24, se publicó el 2022-09-16. vantajs.com usa three.js r134. Es un riesgo de mantenimiento que anotaré en cada entrada.
- **Efectos que lista vantajs.com:** Birds, Fog, Waves, Clouds, Clouds2, Globe, Net, Cells, Trunk, Topology, Dots, Rings, Halo.
- **Dónde encaja:**
  - `particle-effects` (Net, Dots, Birds);
  - `webgl-3d-scene` (Waves, Globe, Rings, Halo);
  - `aurora-ui` (Fog).

**react-bits** (`DavidHDev/react-bits`):
- **Licencia:** el LICENSE.md, leído el 2026-11-06, es "MIT + Commons Clause License Condition v1.0". Prohíbe vender o redistribuir los componentes en sí. Solo lo usaré como referencia, sin copiar código.
- **Dónde encaja**, según los componentes que lista reactbits.dev el 2026-11-06:

| Estilo | Componentes de react-bits |
|---|---|
| `custom-cursor` | Blob Cursor, Target Cursor, Splash Cursor, Ghost Cursor, Glow Cursor |
| `magnetic-button` | Magnet |
| `glitch-effect` | Glitch Text, Letter Glitch |
| `dithering` | Dither (fondo), Dither Veil |
| `halftone` | Halftone Reveal |
| `particle-effects` | Particles, Click Spark |
| `aurora-ui` | Aurora, Soft Aurora |
| `kinetic-typography` | Split Text, Scroll Velocity, Text Pressure, Variable Proximity |
| `masonry-layout` | Masonry |
| `glassmorphism` / `liquid-glass` | Glass Surface, Fluid Glass |
| `liquid-metal` (ya tiene Liquid Chrome) | Metallic Paint, Molten Metal |
| `grain-noise-texture` | Noise, Grainient |
| `bento-box-grid` | Magic Bento |
| `scroll-driven-animation` | Scroll Reveal, Scroll Float, Scroll Stack |
| `ascii-rendering` (nueva) | ASCII Text, Gradient ASCII |
| `webgl-image-distortion` (nueva) | Ripple Distortion, Grid Distortion |

Solo he verificado que estos componentes existen por su nombre en la lista. Antes de añadirlos a `tech.libraries` abriré cada página para confirmar que muestran el efecto.

## Preguntas para Sergio (respondidas)

1. ¿Apruebas las 5 entradas firmes (`editorial-layout`, `quiet-luxury`, `hand-drawn-ui`, `ascii-rendering`, `webgl-image-distortion`)? **Recomendado: sí.**
2. ¿Aceptas la regla condicional para `cybercore` y `wabi-sabi`: entran solo si encuentro un sitio en producción que muestre el estilo, y si no, cybercore pasa a alias de `y2k` y wabi-sabi se aplaza? **Recomendado: sí.**
3. ¿`scrapbook` pasa a alias de `collage`, sin entrada propia? **Recomendado: sí.**
4. ¿Añado Vanta y react-bits a `tech.libraries` de las entradas existentes de la tabla, como referencia y con su licencia y el riesgo de mantenimiento anotados? **Recomendado: sí**, después de abrir cada página de componente.

## Resultado (2026-11-06)

- **6 entradas nuevas** en `data/styles/`: `editorial-layout`, `quiet-luxury`, `hand-drawn-ui`, `ascii-rendering`, `webgl-image-distortion` y `cybercore`.
- **cybercore entra.** Lo justifica rei-music.neocities.org: un sitio personal en vivo con marcos cian brillantes, título cromado y una ilustración de estilo anime. El sitio se llama a sí mismo "NeoY2K", así que la entrada tiene `derived_from: y2k`.
- **wabi-sabi se aplaza.** El único candidato encontrado fue basho-byy-shivangi.vercel.app. Se declara wabi-sabi en el texto, pero visualmente es otra cosa (botones de píldora, fotos inclinadas) y su catálogo dice "No collections available". No cuenta como sitio en producción.
- **scrapbook** pasa a alias de `collage` (respuesta 3).
- **Fechas (`year_start`):**
  - `quiet-luxury` 2023: Euronews (2023-06-26) fecha el auge de la etiqueta.
  - `webgl-image-distortion` 2017: es un mínimo (repositorio de Codrops).
  - `cybercore` 2020: aproximado, según una fuente secundaria (daisyUI).
  - `editorial-layout`, `hand-drawn-ui` y `ascii-rendering` quedan vacíos, con el motivo en sus notas.
- **Librerías (respuesta 4):**
  - Abrí 30 páginas de componentes de React Bits el 2026-11-06 y leí la descripción de cada una; todas coinciden con el efecto esperado.
  - Añadí React Bits a 14 entradas existentes y a 2 nuevas, siempre como referencia y con la licencia MIT + Commons Clause.
  - Vanta.js entra en `particle-effects` (NET, DOTS, BIRDS), `webgl-3d-scene` (WAVES, GLOBE, RINGS, HALO) y `aurora-ui` (FOG), con el riesgo de mantenimiento anotado en `tech.notes`.
  - En `dithering` solo añadí Dither; Dither Veil no lo comprobé.
- **Sin verificar:**
  - El WebGL de 14islands.com no se dibujó en el navegador usado; el efecto se documenta con la página de elemento de Awwwards.
  - therow.com como ejemplo de lujo silencioso es lectura mía.
  - Las fuentes que citan las páginas de daisyUI no se abrieron.
