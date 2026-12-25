// Scene MySpace: invented scene kids for the profile picture and the Top 8. One drawing with swappable hair,
// streaks, ground, accessory and side; nobody real is portrayed.
const LINE = "#0a0a0a";

const ACCESSORY = {
  bow: `<g transform="translate(168 52) rotate(18)"><path d="M0 0 C-14 -22 -36 -20 -34 0 C-36 20 -14 22 0 0 C14 -22 36 -20 34 0 C36 20 14 22 0 0Z" fill="#ff1493" stroke="${LINE}" stroke-width="3"/><circle r="8" fill="#fff" stroke="${LINE}" stroke-width="3"/><circle cx="-3" cy="-1" r="1.8"/><circle cx="3" cy="-1" r="1.8"/></g>`,
  star: `<path d="M168 34 l7 15 16 2 -12 11 3 16 -14 -8 -14 8 3 -16 -12 -11 16 -2z" fill="#1fe0b3" stroke="${LINE}" stroke-width="3"/>`,
  beanie: `<path d="M50 84 C50 22 88 4 122 4 C160 4 194 26 194 84 C150 66 96 66 50 84Z" fill="#ff1493" stroke="${LINE}" stroke-width="4"/><path d="M46 90 C94 64 150 64 198 90 L196 72 C150 50 94 50 48 72Z" fill="#fff" stroke="${LINE}" stroke-width="4"/>`,
  none: "",
};

export function sceneKid({ hair = "#17131a", streak = "#ff1493", ground = "#ff1493", skin = "#ffe3d6", shade = "#f3b7ad", eye = "#1fe0b3", accessory = "bow", flip = false, dots = false }) {
  const pattern = dots
    ? Array.from({ length: 49 }, (_, i) => `<circle cx="${(i % 7) * 40 + (Math.floor(i / 7) % 2) * 20}" cy="${Math.floor(i / 7) * 40}" r="7" fill="#0a0a0a"/>`).join("")
    : Array.from({ length: 64 }, (_, i) => (((i % 8) + Math.floor(i / 8)) % 2 ? `<rect x="${(i % 8) * 30}" y="${Math.floor(i / 8) * 30}" width="30" height="30" fill="#0a0a0a"/>` : "")).join("");
  return `<g ${flip ? 'transform="matrix(-1 0 0 1 240 0)"' : ""}>
    <rect width="240" height="240" fill="${ground}"/>${pattern}
    <!-- teased hair behind, with spiky ends -->
    <path d="M122 12 C66 6 34 48 36 100 C36 130 28 152 12 172 L36 166 L18 196 L46 184 L34 218 L62 200 L58 236 L186 236 L180 202 L208 218 L194 186 L224 196 L204 166 L230 170 C212 150 206 130 206 100 C208 46 176 14 122 12Z" fill="${hair}" stroke="${LINE}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M46 130 C44 156 34 172 22 190 L46 180 L40 208 L62 192 C56 170 54 150 56 128Z M196 130 C198 156 206 172 218 188 L196 180 L200 208 L182 192 C188 170 188 150 186 128Z" fill="${streak}"/>
    <!-- neck, striped shirt -->
    <path d="M100 176 L100 214 L144 214 L144 176Z" fill="${shade}"/>
    <path d="M44 240 C50 214 78 206 102 204 C112 218 134 218 144 204 C170 206 196 214 202 240Z" fill="#0a0a0a"/><path d="M60 224 C96 236 150 236 188 224" fill="none" stroke="#ff1493" stroke-width="7"/>
    <!-- face -->
    <path d="M66 96 C62 136 80 166 100 180 Q122 194 144 180 C166 166 182 136 178 96 C172 56 72 56 66 96Z" fill="${skin}" stroke="${LINE}" stroke-width="3"/>
    <!-- eye with heavy liner -->
    <path d="M132 118 Q148 98 172 112 Q170 138 152 140 Q138 138 132 118Z" fill="#fff"/><circle cx="153" cy="121" r="13" fill="${eye}"/><circle cx="153" cy="121" r="6.5" fill="${LINE}"/><circle cx="148" cy="115" r="4" fill="#fff"/>
    <path d="M126 122 Q146 90 180 106 L190 98 L184 114 Q180 112 174 116 Q148 102 126 122Z" fill="${LINE}"/><path d="M136 134 Q150 148 168 136 L176 142 Q152 158 136 134Z" fill="${LINE}"/>
    <path d="M138 92 Q156 82 176 92" fill="none" stroke="${LINE}" stroke-width="3"/>
    <path d="M118 142 l-4 9 l7 2" fill="none" stroke="${shade}" stroke-width="3"/><path d="M108 164 Q122 170 138 160" fill="none" stroke="#b01e5c" stroke-width="4" stroke-linecap="round"/><circle cx="116" cy="170" r="3.4" fill="#c4ccd6" stroke="${LINE}" stroke-width="1.4"/>
    <path d="M156 148 l5 5 m0 -5 l-5 5" stroke="#ff1493" stroke-width="2.5"/>
    <!-- the fringe: one long sweep over the other eye -->
    <path d="M178 58 C140 34 76 38 56 86 C46 116 52 150 72 178 C76 170 78 160 78 150 C84 162 92 170 102 174 C98 160 98 148 102 138 C108 148 116 152 124 152 C116 120 140 92 186 86 C190 74 188 66 178 58Z" fill="${hair}" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M168 62 C126 52 84 70 72 108 C66 130 70 152 76 162 C80 120 104 84 168 62Z" fill="${streak}"/>
    <path d="M176 72 C138 74 108 98 102 136" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="4"/>
    ${ACCESSORY[accessory]}
  </g>`;
}

const svg = (width, height, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${body}</svg>`;

export const profilePicture = () => svg(240, 240, sceneKid({ dots: true, accessory: "bow" }));

/** Eight friends side by side, 240px each. */
export function topEight() {
  const friends = [
    { hair: "#ffe08a", streak: "#17131a", ground: "#1fe0b3", accessory: "star" },
    { hair: "#17131a", streak: "#1fe0b3", ground: "#ffffff", accessory: "none", flip: true, skin: "#8d5a3f", shade: "#6b3f2b" },
    { hair: "#ff1493", streak: "#17131a", ground: "#ffd6ea", accessory: "none", dots: true },
    { hair: "#17131a", streak: "#ffffff", ground: "#ff1493", accessory: "beanie", skin: "#c98d6a", shade: "#a56b4a", flip: true },
    { hair: "#f4f4ff", streak: "#ff1493", ground: "#1fe0b3", accessory: "bow", dots: true },
    { hair: "#5c2a1a", streak: "#ff1493", ground: "#ffffff", accessory: "star", flip: true, skin: "#f3c9a8", shade: "#d79c7c" },
    { hair: "#17131a", streak: "#ff1493", ground: "#ffd6ea", accessory: "none", skin: "#5e3a28", shade: "#43281b", dots: true },
    { hair: "#1fe0b3", streak: "#17131a", ground: "#ff1493", accessory: "beanie", flip: true },
  ];
  return svg(1920, 240, friends.map((friend, i) => `<svg x="${i * 240}" width="240" height="240" viewBox="0 0 240 240">${sceneKid(friend)}</svg>`).join(""));
}
