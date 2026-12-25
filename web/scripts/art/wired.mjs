// Lain web art: somebody awake at a monitor. An original character (long pale hair over one eye, striped
// scarf, work headphones), lit from below by the screen. Colour split and scan lines are added in CSS.
export function wiredPortrait() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 560" width="960" height="1120">
  <defs>
    <linearGradient id="skin" x1=".1" y1="1" x2=".75" y2="0"><stop offset="0" stop-color="#dff4ff"/><stop offset=".45" stop-color="#9fb9dc"/><stop offset="1" stop-color="#4a4a86"/></linearGradient>
    <linearGradient id="hair" x1="0" y1="1" x2=".5" y2="0"><stop offset="0" stop-color="#cfe6f4"/><stop offset=".5" stop-color="#8d95c4"/><stop offset="1" stop-color="#3a3768"/></linearGradient>
    <linearGradient id="strand" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#eefaff"/><stop offset=".6" stop-color="#a5add6"/><stop offset="1" stop-color="#56528c"/></linearGradient>
    <linearGradient id="back" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#4c4a80"/><stop offset="1" stop-color="#17152c"/></linearGradient>
    <radialGradient id="glow" cx=".3" cy="1" r=".9"><stop offset="0" stop-color="#2f5f8f"/><stop offset=".6" stop-color="#1a1a38"/><stop offset="1" stop-color="#050509"/></radialGradient>
    <linearGradient id="cloth" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a7ba6"/><stop offset=".5" stop-color="#27264d"/><stop offset="1" stop-color="#0c0b18"/></linearGradient>
    <linearGradient id="iris" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#15142c"/><stop offset=".55" stop-color="#7a2f4a"/><stop offset="1" stop-color="#e58aa0"/></linearGradient>
  </defs>
  <rect width="480" height="560" fill="url(#glow)"/>
  <!-- cables on the wall -->
  <g fill="none" stroke="#050509" stroke-width="5"><path d="M-10 70 C120 130 260 60 500 120"/><path d="M-10 110 C160 180 300 90 500 170"/><path d="M400 -10 C380 120 460 220 440 330"/></g>
  <!-- hair behind the shoulders -->
  <path d="M242 52 C146 48 104 126 104 222 C104 330 92 430 66 560 L420 560 C398 440 388 330 384 222 C380 120 338 54 242 52Z" fill="url(#back)"/>
  <!-- neck, scarf, coat -->
  <path d="M204 356 L204 440 L286 440 L286 350Z" fill="#5a5f98"/>
  <path d="M0 560 C10 486 70 456 160 436 L330 436 C420 456 470 490 480 560Z" fill="url(#cloth)"/>
  <path d="M150 424 C190 396 300 392 340 420 C354 446 344 474 326 484 C270 504 210 504 164 488 C142 474 138 446 150 424Z" fill="#7a2f4a"/>
  <path d="M170 412 C174 440 172 470 168 490 L190 496 C194 464 194 432 190 404Z M228 398 C232 432 232 470 228 501 L252 502 C256 466 254 430 250 396Z M292 400 C298 430 298 466 292 494 L314 488 C320 460 318 428 310 405Z" fill="#c9a9b4"/>
  <path d="M150 424 C190 452 300 452 340 420 C338 436 300 462 244 462 C196 462 156 444 150 424Z" fill="#2a1026" fill-opacity=".45"/>
  <!-- face, turned a little to the light -->
  <path d="M148 214 C146 282 158 326 192 358 Q222 386 240 388 Q262 385 292 356 C326 322 338 278 336 214 C332 140 154 140 148 214Z" fill="url(#skin)"/>
  <path d="M240 388 Q262 385 292 356 C326 322 338 278 336 214 L320 240 C318 300 290 348 240 388Z" fill="#3c3a72" fill-opacity=".75"/>
  <path d="M150 206 C200 236 290 236 334 200 L334 172 L150 176Z" fill="#33305f" fill-opacity=".7"/>
  <!-- the visible eye: heavy lid, the screen reflected in it -->
  <path d="M166 262 Q184 238 208 240 Q226 244 230 266 Q222 290 200 292 Q178 290 166 262Z" fill="#e8f6ff"/>
  <ellipse cx="201" cy="266" rx="17" ry="24" fill="url(#iris)"/>
  <ellipse cx="201" cy="263" rx="7" ry="11" fill="#07060f"/>
  <path d="M188 252 l13 -3 l0 11 l-13 3Z" fill="#dffbff"/><path d="M206 278 l7 -1 l0 5 l-7 1Z" fill="#dffbff" fill-opacity=".8"/>
  <path d="M160 266 Q178 234 208 235 Q230 238 238 262 Q222 248 206 248 Q182 248 170 264Z" fill="#0c0a1c"/>
  <path d="M160 266 l-9 -5 M165 258 l-8 -8" stroke="#0c0a1c" stroke-width="3.5"/>
  <path d="M182 290 Q200 299 218 288" fill="none" stroke="#3a3768" stroke-width="2.5"/>
  <path d="M172 232 Q194 220 224 229" fill="none" stroke="#3a3768" stroke-width="2.5"/>
  <path d="M164 214 Q190 204 222 212" fill="none" stroke="#2b2952" stroke-width="5"/>
  <path d="M186 302 Q200 308 214 301" fill="none" stroke="#5b5f9a" stroke-width="2" stroke-opacity=".7"/>
  <!-- the other eye, mostly behind hair -->
  <path d="M262 262 Q284 236 314 258 Q304 288 284 290 Q268 288 262 262Z" fill="#8f9cc8"/><ellipse cx="287" cy="266" rx="14" ry="21" fill="#1c1832"/><path d="M256 264 Q284 228 320 260 Q288 246 256 264Z" fill="#0c0a1c"/>
  <path d="M244 304 l6 18 l-10 3" fill="none" stroke="#3f3f7c" stroke-width="3"/>
  <path d="M220 350 Q240 347 260 350" fill="none" stroke="#3a2348" stroke-width="4"/><path d="M230 361 Q240 364 250 361" fill="none" stroke="#5b5f9a" stroke-width="2.5"/>
  <!-- hair in front: a parting on the left, one long sheet across the right eye -->
  <path d="M206 58 C140 66 110 128 110 214 C110 306 104 396 84 500 C112 480 130 440 140 392 C150 340 146 284 150 236 C156 194 178 150 214 112Z" fill="url(#hair)"/>
  <path d="M200 62 C188 110 210 160 236 206 C252 244 256 300 250 352 C272 320 280 288 280 250 C290 296 292 344 284 400 C308 370 318 330 320 290 C332 356 338 430 364 504 C382 420 386 316 380 220 C374 116 316 44 200 62Z" fill="url(#hair)"/>
  <g fill="none" stroke="url(#strand)" stroke-linecap="round"><path d="M126 200 C124 290 124 370 104 462" stroke-width="5"/><path d="M144 180 C136 260 142 330 126 410" stroke-width="3"/><path d="M232 98 C254 150 272 200 280 250" stroke-width="4"/><path d="M262 92 C304 150 318 220 320 290" stroke-width="4"/><path d="M296 98 C346 160 350 300 358 430" stroke-width="6"/><path d="M222 120 C236 160 250 190 256 236" stroke-width="2.5"/></g>
  <g fill="none" stroke="#24213f" stroke-width="2.5" stroke-linecap="round"><path d="M206 66 C196 110 214 160 238 206"/><path d="M280 250 C278 200 262 150 240 108"/><path d="M320 290 C322 220 308 160 280 104"/><path d="M174 130 C154 176 150 200 150 236"/><path d="M344 190 C352 260 352 360 360 450"/></g>
  <!-- headphones and their cable -->
  <path d="M112 236 C96 110 150 30 244 30 C338 30 394 110 378 236" fill="none" stroke="#08070f" stroke-width="20"/>
  <path d="M106 226 C96 116 148 34 236 30" fill="none" stroke="#7aa3c8" stroke-width="4"/>
  <rect x="88" y="214" width="42" height="92" rx="16" fill="#0a0912"/><rect x="94" y="222" width="12" height="76" rx="6" fill="#59cfff" fill-opacity=".75"/>
  <rect x="362" y="214" width="38" height="92" rx="16" fill="#0a0912"/>
  <path d="M108 304 C104 380 176 420 150 560" fill="none" stroke="#08070f" stroke-width="7"/><path d="M106 304 C102 380 174 420 148 560" fill="none" stroke="#59cfff" stroke-width="1.6" stroke-opacity=".7"/>
  </svg>`;
  return { svg, width: 480 };
}
