// The signal officer of the PC-98 sample: an original character, drawn by hand as paths in art pixels.
// Four drawings share one coordinate system (1 unit = 1 art pixel): `base` says what each area is made of,
// `tone` how much light it gets, `ink` where the outlines run, and `detail` holds small marks already in
// palette colours. pc-98.mjs turns them into sixteen colours.
export const FIGURE = { width: 258, height: 288 };

/** What an area is made of: its colour ramp from dark to light, its outline colour, its rim light. */
export const PARTS = {
  skin: ["plum wine rose skin white", "wine", "rose"],
  hair: ["ink deep cyan white", "ink", "cyan"],
  coat: ["plum rust ochre gold white", "plum", "cyan"],
  knit: ["ink navy blue sea sky", "ink", "sky"],
  phone: ["plum wine pink rose white", "plum", "rose"],
  lips: ["wine pink skin", "wine", "pink"],
  eye: ["navy blue sky white", "ink", "white"],
  iris: ["ink deep cyan white", "ink", "white"],
  brass: ["rust ochre gold white", "plum", "white"],
};
const names = Object.keys(PARTS);
const id = (part) => `rgb(255,${names.indexOf(part) * 16 + 8},0)`;
const grey = (t) => `rgb(${Array(3).fill(Math.round(t * 255)).join(",")})`;
const n = (v) => Math.round(v * 100) / 100;

const FACE = "M88 60 C85 74 83.500 84 84 92 C84 95 82.500 98 82 102 C81.500 107 83 112 85 117 C87.500 127 93 137 99.500 144 C102 147 106.500 148 110 146.500 C122 141 136 131 143 121 C149 112 153 98 153 82 L150 58 C130 40 104 42 88 60 Z";
const NECK = "M118 140 C119 152 118 162 112 172 L132 190 L166 170 C156 164 152 156 151 146 L149 112 Z";
const ROLL = "M106 172 C104 160 112 154 120 156 C132 160 144 158 154 150 C160 152 163 162 162 172 C146 184 120 184 106 172 Z";
const HAIR_BACK = "M92 44 C104 26 134 17 156 28 C178 38 188 62 186 86 C185 100 188 110 193 120 C196 128 201 133 207 136 C200 138 194 136 190 132 C191 142 196 150 203 155 C194 156 187 152 183 146 C183 155 186 163 191 168 C181 166 174 158 171 150 L146 110 L100 60 Z M84 74 C78 88 75 99 75 112 C75 121 71 129 65 134 C72 135 78 131 81 126 C82 133 80 139 76 144 C84 141 88 134 88 128 L86 96 Z";
const HAIR_FRONT = "M152 33 C134 18 104 22 90 40 C79 53 74 70 74 88 C74 103 78 116 71 130 C79 124 84 112 84.500 100 C85 90 87 82 91 74 C91 80 92 86 94 91 C98 85 101 78 102.500 69 C101.500 79 101.500 89 103 99 C108 90 112 80 113 68 C114 76 116 82 119.500 88 C123 82 124.500 75 124 67 C127 79 132 91 141 104 C142 97 142 90 141 82 C145 95 148 110 143 131 C152 120 157 107 158 94 C163 108 162 118 158 130 C168 118 173 102 172 88 C172 64 167 45 152 33 Z";
const COAT = "M116 166 C104 170 84 175 68 183 C52 190 43 202 38 218 C32 238 28 258 27 288 L252 288 C251 262 246 222 218 193 C204 183 184 177 164 168 L140 196 Z";
const KNIT = "M113 172 L160 172 C158 190 152 206 146 222 L138 288 L112 288 L112 222 C108 204 106 188 107 172 Z";
const LAPEL_FAR = "M113 160 C104 164 94 172 87 182 L80 206 L99 204 L95 215 L121 246 C118 222 112 200 108 180 Z";
const LAPEL_NEAR = "M154 156 C166 160 178 168 187 180 L196 208 L176 207 L181 219 L145 248 C148 224 154 200 158 178 Z";
const SLEEVE = "M187 288 C176 262 168 232 163 200 C161 190 160 180 162 172 C170 163 186 160 196 165 C200 180 206 194 214 206 C224 222 236 238 249 251 L252 288 Z";
const SLEEVE_EDGE = "M187 288 C176 262 168 232 163 200 C161 190 160 180 162 172 C170 163 186 160 196 165 C200 180 206 194 214 206 C224 222 236 238 249 251";
const CUFF = "M160 173 C168 162 186 158 197 163 L198 174 C188 169 172 172 163 183 Z";
const HAND = "M170 100 C180 101 187 108 188 119 C190 134 190 149 194 166 C186 160 172 162 165 170 C166 158 164 148 160 136 L166 116 Z";
const PHONE = "M144 84 L149 71 C155 65 167 66 172 74 C175 81 174 89 170 93 L165 95 C162 109 156 124 149 136 L152 142 C152 151 144 158 134 158 L124 155 L120 145 L130 134 L138 131 C145 121 150 108 153 96 L146 91 Z";
const ARM_FAR = "M38 218 C32 238 26 256 30 268 C35 280 50 285 68 285 L160 283 L158 258 C130 262 100 262 74 252 Z";
const ARM_FAR_EDGE = "M38 218 C32 238 26 256 30 268 C35 280 50 285 68 285 L160 283 M158 258 C130 262 100 262 74 252 C68 246 64 238 62 228";
const CUFF_FAR = "M152 256 L166 254 L170 284 L155 286 Z";
const PALM_FAR = "M166 256 C174 251 182 250 188 252 L192 280 C184 284 176 285 170 283 Z";

/** A finger as an outline around a few joints: [x, y, radius] from knuckle to tip. */
function finger(joints) {
  const left = [];
  const right = [];
  joints.forEach(([x, y, r], k) => {
    const a = joints[Math.max(0, k - 1)];
    const b = joints[Math.min(joints.length - 1, k + 1)];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const nx = (-(b[1] - a[1]) / len) * r;
    const ny = ((b[0] - a[0]) / len) * r;
    left.push([x + nx, y + ny]);
    right.unshift([x - nx, y - ny]);
  });
  const [tx, ty, tr] = joints.at(-1);
  const [px, py] = joints.at(-2);
  const len = Math.hypot(tx - px, ty - py);
  const tip = [tx + ((tx - px) / len) * tr * 1.5, ty + ((ty - py) / len) * tr * 1.5];
  const through = (points) => points.map(([x, y]) => `L${n(x)} ${n(y)}`).join(" ");
  return `M${n(left[0][0])} ${n(left[0][1])} ${through(left.slice(1))} Q${n(tip[0])} ${n(tip[1])} ${n(right[0][0])} ${n(right[0][1])} ${through(right.slice(1))} Z`;
}
// Holding the handset: the little finger first, so that each finger overlaps the one below it.
const HOLD = [
  [[172, 137, 4.200], [162, 136, 4.300], [154, 132.500, 3.700], [149, 129, 2.700]],
  [[176, 129, 4.700], [164, 127.500, 4.800], [154, 123.500, 4.300], [147.500, 119.500, 3]],
  [[178, 119, 5], [165, 117, 5.200], [155, 112.500, 4.600], [148, 108, 3.200]],
  [[175, 108, 4.900], [165, 104.500, 4.900], [157, 99, 4.200], [152, 93, 2.900]],
];
// The other hand, closed round the raised forearm.
const GRIP = [
  [[184, 279, 3.800], [196, 279, 3.700], [205, 277, 3], [209, 275, 2.400]],
  [[185, 272, 4.200], [198, 271, 4], [208, 268, 3.300], [213, 265.500, 2.600]],
  [[185, 264, 4.400], [199, 262, 4.100], [209, 258, 3.400], [214, 255, 2.600]],
  [[184, 256, 4.200], [197, 253, 3.900], [206, 248.500, 3.200], [210, 245, 2.500]],
];

const fill = (d, colour) => `<path d="${d}" fill="${colour}"/>`;
const stroke = (d, width, colour = "#000") => `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
/** Shadow with a hatched fringe: a band of the in-between tone around a hard shape. */
const cast = (d, tone, fringe, width = 5) => stroke(d, width, grey(fringe)) + fill(d, grey(tone));
/** Limits a drawing to one shape. */
let clips = 0;
const within = (shape, body) => `<clipPath id="c${++clips}"><path d="${shape}"/></clipPath><g clip-path="url(#c${clips})">${body}</g>`;

const EYE_NEAR = "M107.500 102 C109 97 113.500 93.500 120 93 C126 93 130 95.500 132 99.500 C130.500 106 126 110 119.500 110.500 C113 110.500 108.500 107.500 107.500 102 Z";
const EYE_FAR = "M86.500 101 C87 96.500 90 93.500 94 93.500 C97 94 98.500 96.500 98.500 100 C98 106 95.500 110 92 110 C88.500 109.500 87 106.500 86.500 101 Z";
const IRIS_NEAR = (colour) => `<ellipse cx="117.500" cy="100.500" rx="7.200" ry="10" fill="${colour}"/>`;
const IRIS_FAR = (colour) => `<ellipse cx="91.500" cy="100.500" rx="4.300" ry="9.800" fill="${colour}"/>`;
const LIPS = "M95.500 131.500 C97.500 130 99 130.300 100 130.800 C102 130 105 130 108 131.300 C105 134.500 102 135.300 100 135 C97.500 134.500 96.500 133 95.500 131.500 Z";
const BUTTONS = [[157, 236], [160, 254]];

const base = [
  fill(HAIR_BACK, id("hair")), fill(COAT, id("coat")), fill(NECK, id("skin")), fill(KNIT, id("knit")), fill(ROLL, id("knit")),
  fill(LAPEL_FAR, id("coat")), fill(LAPEL_NEAR, id("coat")), fill(FACE, id("skin")),
  fill(EYE_NEAR, id("eye")), fill(EYE_FAR, id("eye")),
  within(EYE_NEAR, `${IRIS_NEAR(id("iris"))}`),
  within(EYE_FAR, `${IRIS_FAR(id("iris"))}`),
  fill(LIPS, id("lips")), fill(HAIR_FRONT, id("hair")),
  ...BUTTONS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.200" fill="${id("brass")}"/>`),
  fill(PHONE, id("phone")), fill(HAND, id("skin")), ...HOLD.map((j) => fill(finger(j), id("skin"))),
  fill(ARM_FAR, id("coat")), fill(SLEEVE, id("coat")), fill(CUFF, id("knit")), fill(CUFF_FAR, id("knit")),
  fill(PALM_FAR, id("skin")), ...GRIP.map((j) => fill(finger(j), id("skin"))),
].join("");

const LIT = 0.76;
const HALF = 0.63;
const SHADE = 0.5;
const DEEP = 0.25;

const faceTone = [
  fill(FACE, grey(LIT)),
  // Side plane, away from the lamp.
  cast("M154 76 L141 92 C143 104 140 114 133 122 C126 130 118 137 109 142 C107 144 106 146 106 149 C120 148 144 136 150 119 C154 106 156 94 154 76 Z", SHADE, HALF, 4),
  // Cast by the fringe, following its locks.
  cast("M86 54 L84 90 C87 88 89 84 91 80 C92 87 93 91 95 95 C98 91 101 86 103 82 C102 92 102 98 104 103 C109 95 112 86 114 77 C116 84 118 89 120.500 92 C123 88 125 83 126 78 C129 90 134 99 142 109 L156 56 Z", SHADE, HALF, 1.500),
  // Nose: one small shadow under the tip. Chin and lower lip.
  fill("M92 121 C94 122.500 97 122.500 99 120.500 C98.500 124 96 125.500 92.500 124 Z", grey(SHADE)),
  fill("M99 137.500 C101.500 138.500 104 138 106 137 C104 140 101 140 99 137.500 Z", grey(HALF)),
  fill(EYE_NEAR, grey(1)), fill(EYE_FAR, grey(1)),
  within(EYE_NEAR, fill("M104 88 H134 V98.500 C126 96 114 96 104 100 Z", grey(0.66))), within(EYE_FAR, fill("M84 88 H101 V98 C96 96 91 96 84 99 Z", grey(0.66))),
  // Tall irises: dark above, light below, a large highlight on the lamp side.
  within(EYE_NEAR, `${IRIS_NEAR(grey(0.34))}<ellipse cx="117.500" cy="99" rx="3.600" ry="5.600" fill="${grey(0)}"/><path d="M109 88 H126 V97.500 C121 95.500 114 95.500 109 98 Z" fill="${grey(0)}"/><path d="M111.500 104 C113 111 122 111 123.500 104 C120 107 115 107 111.500 104 Z" fill="${grey(0.68)}"/>`),
  within(EYE_FAR, `${IRIS_FAR(grey(0.34))}<ellipse cx="91.500" cy="99" rx="2.200" ry="5.400" fill="${grey(0)}"/><path d="M85 88 H97 V97.500 C94 95.500 90 95.500 85 98 Z" fill="${grey(0)}"/><path d="M88 104 C89 111 94 111 95 104 C93 107 90 107 88 104 Z" fill="${grey(0.68)}"/>`),
  `<rect x="112" y="97" width="4" height="4" fill="${grey(1)}"/><rect x="88" y="97" width="3" height="3" fill="${grey(1)}"/><rect x="121" y="104" width="2" height="2" fill="${grey(1)}"/><rect x="93" y="104" width="1" height="2" fill="${grey(1)}"/>`,
  fill(LIPS, grey(0.5)), fill("M100 133 h3 v1 h-3 Z", grey(1)),
].join("");

/** Light across the crown: a curved band whose edges run up and down the strands, which all leave the parting. */
const PARTING = [142, 8];
const SPIKES = [0.45, 0.9, 0.3, 1, 0.55, 0.2, 0.8, 0.4, 0.95, 0.35, 0.7, 0.3];
function shine(from, to, up, down) {
  const steps = 24;
  const point = (k, reach) => {
    const t = from + ((to - from) * k) / steps;
    // Quadratic from the far temple, over the crown, to the near ear.
    const x = (1 - t) ** 2 * 79 + 2 * t * (1 - t) * 106 + t ** 2 * 158;
    const y = (1 - t) ** 2 * 72 + 2 * t * (1 - t) * 39 + t ** 2 * 62;
    const taper = Math.sin((Math.PI * (k + 0.6)) / (steps + 1.2)) ** 0.6;
    const len = Math.hypot(x - PARTING[0], y - PARTING[1]);
    const r = (reach * taper) / len;
    return `${n(x + (x - PARTING[0]) * r)} ${n(y + (y - PARTING[1]) * r)}`;
  };
  const top = [];
  const bottom = [];
  for (let k = 0; k <= steps; k++) {
    top.push(point(k, k % 2 ? -up * SPIKES[(k >> 1) % 12] : 0));
    bottom.unshift(point(k, k % 2 ? 2 : 2 + down * SPIKES[((k >> 1) + 5) % 12]));
  }
  return `M${top.join(" L")} L${bottom.join(" L")} Z`;
}
const hairTone = [
  fill(HAIR_FRONT, grey(0.04)),
  within(HAIR_FRONT, fill(shine(0.02, 0.98, 9, 25), grey(0.34)) + fill(shine(0.08, 0.88, 5, 15), grey(0.68)) + fill(shine(0.24, 0.66, 2, 6), grey(1))),
  // Lit edges of the locks.
  fill("M78 84 C77 100 80 112 75 123 C81 114 82.500 104 82 92 Z M104 74 C103.500 82 103.500 88 104 93 C106.500 87 108 81 109 74 C107 79 106 83 105 86 Z M127 72 C130 82 134 90 139.500 98 C139 94 139 91 138.500 88 C134 84 130 79 127 72 Z M146 88 C149 100 150 112 147 122 C152 113 154 103 153 92 Z M163 80 C167 92 167 106 162 118 C163 104 163 92 160 82 Z", grey(0.36)),
].join("");

const tone = [
  `<rect width="258" height="288" fill="${grey(LIT)}"/>`,
  fill(HAIR_BACK, grey(0.04)),
  fill("M174 54 C184 72 183 96 191 118 C195 128 200 133 205 135 C194 133 185 124 180 108 C177 94 178 74 172 60 Z M181 130 C185 142 191 150 200 154 C190 153 182 147 179 136 Z M79 100 C79 112 77 122 72 130 C75 118 75 110 77 98 Z", grey(0.36)),
  stroke("M179 68 C183 82 182 96 187 110", 1.300, grey(0.68)),
  // Coat body: the lamp lights the far shoulder; the near side turns away.
  cast("M163 168 C184 177 206 183 220 193 C244 212 252 240 258 256 L258 288 L150 288 L145 248 Z", SHADE, HALF, 4),
  cast("M97 172 C84 180 74 190 70 204 C66 218 67 234 74 250 L62 256 C54 244 52 230 55 216 C60 200 72 186 88 176 Z", SHADE, HALF, 4),
  cast("M84 210 C84 224 88 238 98 250 L84 252 C76 240 76 224 78 212 Z M100 222 C104 234 112 246 120 252 L108 256 C102 246 100 234 100 222 Z", SHADE, HALF, 3),
  fill("M44 212 C40 226 40 240 45 252 L36 262 C32 246 36 226 44 212 Z", grey(HALF)),
  fill("M62 188 L78 180 L70 190 Z M50 200 L60 192 L54 206 Z", grey(1)),
  fill(NECK, grey(SHADE)), cast("M120 143 C132 138 142 131 149 121 L152 150 C142 158 128 160 116 156 Z", DEEP, 0.38, 3),
  fill(ROLL, grey(0.36)), cast("M124 158 C136 162 148 159 155 151 L164 172 C150 182 136 182 128 180 Z", 0.15, 0.26, 3), fill("M107 170 C106 163 110 158 116 157 C113 164 113 171 116 177 Z", grey(0.7)),
  fill(KNIT, grey(0.24)), fill("M107 172 C120 184 146 184 162 172 L161 182 C146 191 122 191 108 180 Z", grey(0.06)), fill("M109 178 L118 182 L124 288 L112 288 L112 222 Z", grey(0.4)),
  fill(LAPEL_FAR, grey(LIT)), fill("M113 161 C104 165 95 173 89 183 L86 195 C94 180 104 171 113 165 Z", grey(1)),
  cast("M108 180 C103 186 101 196 104 208 L121 246 L121 236 C117 216 112 198 108 180 Z", HALF, 0.7, 2),
  fill(LAPEL_NEAR, grey(SHADE)), cast("M158 180 C167 188 173 198 175 208 L181 219 L145 248 C148 224 154 202 158 180 Z", DEEP, 0.38, 3), fill("M160 160 C170 164 180 172 186 182 L190 195 C182 180 172 170 158 165 Z", grey(LIT)),
  ...BUTTONS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.200" fill="${grey(0.3)}"/><circle cx="${x - 1}" cy="${y - 1}" r="2" fill="${grey(1)}"/>`),
  faceTone, hairTone,
  // Handset.
  fill(PHONE, grey(0.5)), cast("M172 74 C175 81 174 89 170 93 L165 95 C162 109 156 124 149 136 L152 142 C152 151 144 158 134 158 L131 154 C140 151 145 146 145 140 L143 134 C151 123 157 108 160 94 C168 90 169 80 167 70 Z", 0.24, 0.38, 2),
  fill("M144 84 L149 71 L153 73 L149 84 L151 92 L146 91 Z M120 145 L130 134 L133 137 L125 146 L128 156 L124 155 Z", grey(0.12)),
  stroke("M156 72 C153 76 153 82 154 88 M154 101 C151 111 146 121 141 129 M134 140 C131 143 130 147 131 151", 1.400, grey(1)),
  // Raised hand and forearm.
  fill(HAND, grey(LIT)), cast("M180 104 C186 114 190 144 194 166 C189 162 184 161 180 161 C183 142 182 122 175 108 Z", SHADE, HALF, 4),
  fill("M168 150 C171 154 176 157 182 158 L181 162 C174 162 169 164 166 168 Z", grey(HALF)),
  ...HOLD.map((joints) => within(finger(joints), fill(finger(joints), grey(LIT)) + stroke(joints.map(([x, y, r], k) => `${k ? "L" : "M"}${x + 1} ${y + r}`).join(" "), 3.400, grey(SHADE)))),
  ...HOLD.map(([[x, y]]) => fill(`M${x - 3} ${y - 3} l5 1 l1 5 l-5 -2 Z`, grey(HALF))),
  // Folds of the far arm, lit from below by the lamp on the desk.
  fill(ARM_FAR, grey(LIT)), cast("M28 262 C38 276 60 277 90 275 C116 273 140 273 162 270 L162 288 L60 288 C40 286 30 278 28 262 Z", SHADE, HALF, 4),
  cast("M74 252 C84 262 98 267 112 268 L104 272 C90 271 76 264 68 252 Z M112 260 C120 266 132 268 146 267 L140 271 C128 271 116 268 108 261 Z M40 232 C42 246 50 258 62 264 L52 266 C42 260 37 248 38 236 Z", SHADE, HALF, 2.500),
  cast("M46 279 C60 283 90 282 120 279 L118 288 L56 288 Z", DEEP, 0.38, 2),
  fill("M78 253 C90 259 110 263 128 262 L112 265 C98 264 86 260 78 253 Z", grey(1)),
  fill(SLEEVE, grey(LIT)),
  cast("M196 165 C200 180 206 194 214 206 C224 222 240 240 258 252 L258 290 L226 290 C224 262 208 236 196 212 C189 198 186 182 187 166 Z", SHADE, HALF, 4),
  cast("M212 222 C220 238 234 254 258 266 L258 290 L236 290 C234 266 222 246 212 222 Z", DEEP, 0.38, 3),
  cast("M163 184 C170 191 181 193 192 186 L199 196 C192 198 187 196 184 199 C180 204 172 203 165 198 L172 198 C168 194 165 190 163 184 Z M203 204 C196 216 186 224 172 228 L170 221 C182 219 194 211 200 200 Z", SHADE, HALF, 2.500),
  cast("M212 226 C206 240 194 250 181 254 L177 243 C184 246 190 244 194 240 C200 236 206 230 208 222 Z", SHADE, HALF, 2.500),
  fill("M200 206 L190 216 L176 222 L190 220 Z M208 228 L200 238 L188 246 L204 242 Z M168 186 L175 191 L184 190 L176 194 Z", grey(DEEP)),
  fill("M165 176 L177 184 L187 183 L176 187 Z M168 210 L176 214 L188 208 L178 217 Z M178 236 L186 238 L194 232 L187 241 Z M203 246 L210 240 L214 246 Z", grey(1)),
  fill(CUFF, grey(0.4)), fill("M161 175 C168 165 178 162 186 162 C176 166 169 172 164 182 Z", grey(0.75)),
  fill(CUFF_FAR, grey(0.5)), fill("M154 274 L169 272 L170 286 L155 287 Z", grey(0.25)),
  fill(PALM_FAR, grey(LIT)), fill("M168 279 C178 282 186 280 192 277 L192 283 L170 285 Z", grey(SHADE)),
  ...GRIP.map((joints) => within(finger(joints), fill(finger(joints), grey(LIT)) + stroke(joints.map(([x, y, r], k) => `${k ? "L" : "M"}${x} ${y + r}`).join(" "), 3, grey(SHADE)))),
].join("");

/** Drawn in order with their fills, so nearer shapes hide the lines behind them. */
const inked = (d) => `<path d="${d}" fill="#fff" stroke="#000" stroke-width="1" stroke-linejoin="round"/>`;
const hide = (d) => fill(d, "#fff");
const ink = [
  inked(HAIR_BACK), inked(COAT), inked(NECK), inked(KNIT), inked(ROLL), stroke("M112 168 C124 174 144 173 158 163", 1),
  inked(LAPEL_FAR), inked(LAPEL_NEAR), stroke("M145 248 C146 262 146 276 147 288 M121 246 C122 262 121 276 120 288 M97 172 C84 182 76 190 72 200", 1),
  inked(FACE),
  // Brows, lashes, lids, nose, mouth.
  stroke("M107 84.500 C113 80 123 79.500 133 84", 1.800), stroke("M86.500 82.500 C89.500 80.500 94 81 98 84.500", 1.500),
  stroke("M106 101.500 C108.500 96 113.500 92.500 120 92 C126.500 92 131 94.500 135 99", 2.900), stroke("M131 95.500 L136.500 96.500", 1.600),
  stroke("M86 99.500 C87 95.500 90 92.700 94 92.700 C97 93.200 99 95.500 99.500 98.500", 2.500),
  stroke("M111 90 C116.500 87.500 124 87.700 130.500 91", 0.900),
  stroke("M113 111.500 C118 112.500 124 111.500 128.500 107.500", 1), stroke("M89 111 C91.500 112 94.500 111.300 96.500 109", 1),
  stroke("M94 115.500 C93 118 91.500 120 91.500 121.500 C92 123 93.500 123.300 95 123", 1),
  stroke("M95 131.800 C97.500 130.900 99 132.400 101 132 C103.500 131.500 105.500 132 108.500 131", 1),
  inked(HAIR_FRONT),
  ...BUTTONS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.200" fill="#fff" stroke="#000" stroke-width="1"/>`),
  inked(PHONE), stroke("M152 71 C148 78 148 86 151 92 M133 136 C127 140 125 147 129 156 M152 95 C157 97 162 97 166 94 M137 131 C142 131 146 133 150 137", 1),
  inked(HAND), ...HOLD.map((j) => inked(finger(j))), hide("M172 102.500 C180 103 186 109 187 119 L189 148 L168 148 L168 140 L174 139 L181 128 L181 113 Z"),
  hide(ARM_FAR), stroke(ARM_FAR_EDGE, 1), stroke("M74 252 C84 262 98 267 112 268 M112 260 C120 266 132 268 142 268 M40 236 C42 248 50 258 60 263", 0.900),
  hide(SLEEVE), stroke(SLEEVE_EDGE, 1), stroke("M172 199 C182 203 188 197 197 194 M173 228 C186 225 197 216 203 205 M183 254 C195 250 206 241 212 228 M214 206 C216 222 226 244 242 262", 0.900),
  inked(CUFF), stroke("M165 169 L168 178 M170 165 L173 174 M176 163 L179 172 M182 162 L185 170 M188 162 L191 171 M193 163 L195 172", 0.800),
  inked(CUFF_FAR), stroke("M157 256 L160 285 M161 255 L165 285", 0.800),
  inked(PALM_FAR), ...GRIP.map((j) => inked(finger(j))), hide("M176 254 L187 253 L189 280 L176 281 Z"),
].join("");

const C = { ink: "#111122", wine: "#882255", pink: "#ff3366", rose: "#dd7766", skin: "#ffccaa", deep: "#116677", cyan: "#44ddcc", rust: "#995533", ochre: "#dd9944", gold: "#ffdd88", white: "#ffffff", plum: "#441144", navy: "#222255" };
/** Coiled cord from the mouthpiece down behind the crossed arm. */
const CORD = Array.from({ length: 29 }, (_, k) => {
  const t = k / 28;
  return [n(128 - 13 * Math.sin(t * 2.4) + 9 * t), n(158 + t * 101)];
});
const cord = CORD.map(([x, y]) => stroke(`M${x - 3} ${y - 1.500} L${x + 3} ${y + 1.500}`, 3.400, C.plum)).join("") + CORD.map(([x, y], k) => stroke(`M${x - 2.500} ${y - 1.200} L${x + 2.500} ${y + 1.200}`, 1.300, k % 9 < 5 ? C.pink : C.wine) + fill(`M${x - 2} ${y - 1.500} h1 v1 h-1 Z`, C.rose)).join("");
/** Marks already in palette colours: strands (kept inside the hair by pc-98.mjs), stitching, a collar pin, a mole. */
const detail = [
  cord,
  stroke("M151 35 C142 42 136 52 134 62 M149 34 C134 34 122 46 117 60 M146 32 C126 29 108 44 101 62 M140 29 C118 26 97 42 88 64 M153 37 C158 50 161 64 160 80 M155 38 C164 50 168 66 168 84", 1, C.deep),
  stroke("M92 176 C88 186 86 196 84 203 M100 208 L118 238", 1, C.ochre).replace("/>", ' stroke-dasharray="2 2"/>'),
  stroke("M184 184 L191 204 M176 216 L150 238", 1, C.gold).replace("/>", ' stroke-dasharray="2 2"/>'),
  `<path d="M93 188 h4 v4 h-4 Z M96 193 h2 v5 h-2 Z" fill="${C.wine}"/><path d="M94 189 h2 v2 h-2 Z" fill="${C.white}"/>`,
  `<path d="M107 118 h1 v1 h-1 Z" fill="${C.wine}"/>`,
].join("");

const svg = (body, crisp) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="258" height="288" viewBox="0 0 258 288" ${crisp ? 'shape-rendering="crispEdges"' : ""}>${body}</svg>`);

export const drawings = { base: svg(base, true), tone: svg(tone, true), ink: svg(`<rect width="258" height="288" fill="#fff"/>${ink}`, false), detail: svg(detail, true) };
