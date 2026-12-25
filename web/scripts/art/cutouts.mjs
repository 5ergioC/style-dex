// Weirdcore's winged eye, cut out badly with scissors: a white rim that never quite follows the shape.
export function wingedEye() {
  const feathers = (count, length, y, spread, color) =>
    Array.from({ length: count }, (_, i) => {
      const t = i / (count - 1);
      const angle = -38 + t * spread;
      const reach = length * (1 - 0.42 * t);
      return `<g transform="translate(${212 - t * 26} ${y + t * 34}) rotate(${-angle})"><path d="M0 0 C${-reach * 0.35} -17 ${-reach * 0.8} -14 ${-reach} 3 C${-reach * 0.8} 15 ${-reach * 0.35} 15 0 9Z" fill="${color}" stroke="#8f8a80" stroke-width="1.6"/><path d="M-6 3 L${-reach * 0.9} 3" stroke="#a9a498" stroke-width="1.2"/></g>`;
    }).join("");
  const wing = feathers(9, 200, 128, 62, "#e9e6dc") + feathers(7, 128, 132, 58, "#f8f6ef");
  const veins = Array.from({ length: 12 }, (_, i) => {
    const side = i % 2 ? 1 : -1;
    const y = 122 + (i % 6) * 11;
    return `<path d="M${300 + side * 84} ${y} q${-side * 14} ${(i % 3) * 4 - 4} ${-side * 32} ${(i % 4) * 3 - 5}" stroke="#c77" stroke-width="1.3" fill="none"/>`;
  }).join("");
  const rays = Array.from({ length: 40 }, (_, i) => {
    const a = (i / 40) * Math.PI * 2;
    return `<path d="M${300 + Math.cos(a) * 19} ${150 + Math.sin(a) * 19} L${300 + Math.cos(a) * 40} ${150 + Math.sin(a) * 40}" stroke="${i % 2 ? "#9db7c6" : "#33566b"}" stroke-width="2.4"/>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="300" viewBox="0 0 600 300">
    <defs><radialGradient id="ball" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#ece4dc"/><stop offset="1" stop-color="#b99c92"/></radialGradient></defs>
    <path d="M8 92 L70 40 L150 52 L214 84 L262 70 L340 72 L388 86 L452 48 L540 38 L594 98 L560 160 L486 214 L402 226 L338 236 L262 232 L190 222 L112 212 L44 160Z" fill="#fff"/>
    ${wing}<g transform="matrix(-1 0 0 1 600 0)">${wing}</g>
    <path d="M204 152 Q252 84 304 84 Q356 86 396 150 Q350 214 300 214 Q248 212 204 152Z" fill="url(#ball)" stroke="#5e4a44" stroke-width="4"/>
    ${veins}<circle cx="300" cy="150" r="43" fill="#5d8399" stroke="#1d2b33" stroke-width="5"/>${rays}<circle cx="300" cy="150" r="20" fill="#08090b"/><path d="M280 128 h18 v14 h-18z" fill="#fff"/><circle cx="318" cy="168" r="5" fill="#fff" fill-opacity=".8"/>
    <path d="M200 150 Q250 74 304 74 Q360 76 400 148 Q352 98 302 97 Q250 98 200 150Z" fill="#c9a394" stroke="#5e4a44" stroke-width="3"/>
  </svg>`;
}
