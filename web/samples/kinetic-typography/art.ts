import css from "./kinetic.module.css";

/**
 * Kinetic typography logic shared by the boxed sample (Decor.tsx) and the full-screen demo
 * (samples/demos/kinetic-typography): splitting text into letters, the pointer swell and the
 * off-screen pause. KineticText.tsx renders the same structure in React.
 */

export type SplitWord = { chars: string[]; start: number };

/** How much a letter may grow under the pointer (1 = no change). */
const MAX_SWELL = 1.45;

/** Words with the running index of their first letter, so the stagger flows across the whole line. */
export function splitWords(text: string): SplitWord[] {
  let index = 0;
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => {
      const chars = Array.from(word);
      const entry = { chars, start: index };
      index += chars.length;
      return entry;
    });
}

/**
 * Splits `element`'s text into word and letter spans, in place (for markup this code does not render, such as the
 * sample template's title). The full text stays for screen readers in a visually hidden span; the letters are
 * aria-hidden. Returns a function that puts the original nodes back, so the owner's DOM is left as it was.
 */
export function splitInto(element: HTMLElement, text: string): () => void {
  const original = [...element.childNodes];
  const doc = element.ownerDocument;
  const spoken = doc.createElement("span");
  spoken.className = "visually-hidden";
  spoken.textContent = text;
  const shown = doc.createElement("span");
  shown.setAttribute("aria-hidden", "true");
  splitWords(text).forEach((word, w) => {
    if (w > 0) shown.append(" ");
    const wordNode = doc.createElement("span");
    wordNode.className = css.word;
    word.chars.forEach((char, c) => {
      const charNode = doc.createElement("span");
      charNode.className = css.char;
      charNode.style.setProperty("--i", String(word.start + c));
      charNode.textContent = char;
      wordNode.append(charNode);
    });
    shown.append(wordNode);
  });
  element.replaceChildren(spoken, shown);
  element.classList.add(css.rise);
  return () => {
    element.classList.remove(css.rise);
    element.replaceChildren(...original);
  };
}

/** The letter spans inside `container`. */
export const lettersIn = (container: ParentNode) => [...container.querySelectorAll<HTMLElement>(`.${css.char}`)];

type Point = { x: number; y: number };

/** Letter centres in page coordinates, so scrolling does not invalidate them. */
export function measureCentres(letters: HTMLElement[]): Point[] {
  return letters.map((letter) => {
    const box = letter.getBoundingClientRect();
    return { x: box.left + box.width / 2 + window.scrollX, y: box.top + box.height / 2 + window.scrollY };
  });
}

/** Sets each letter's swell (`--sw`) from its distance to the focus point (page coordinates). `reach` is in px. */
export function applySwell(letters: HTMLElement[], centres: Point[], focus: Point, reach: number) {
  letters.forEach((letter, i) => {
    const centre = centres[i];
    if (!centre) return;
    const distance = Math.hypot(centre.x - focus.x, (centre.y - focus.y) * 1.6);
    const swell = 1 + (MAX_SWELL - 1) * Math.exp(-((distance / reach) ** 2));
    letter.style.setProperty("--sw", swell.toFixed(3));
  });
}

export function clearSwell(letters: HTMLElement[]) {
  for (const letter of letters) letter.style.removeProperty("--sw");
}

/**
 * Pointer swell over `area`: letters near a mouse or pen pointer grow, and `--kx` (-1 at the left edge, 1 at the
 * right) is written on `area` for a skew. Touch and reduced motion get the still type. One update per frame.
 * `getLetters` and `reachOf` (the swell radius in px) are read on entry, so letters added later (a replay) are
 * picked up. Returns a cleanup.
 */
export function trackSwell(area: HTMLElement, getLetters: () => HTMLElement[], reachOf: () => number): () => void {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  let letters: HTMLElement[] = [];
  let centres: Point[] = [];
  let reach = 100;
  let pointer: (Point & { clientX: number }) | null = null;
  let frame = 0;

  const reset = () => {
    pointer = null;
    clearSwell(letters);
    area.style.removeProperty("--kx");
  };
  const update = () => {
    frame = 0;
    if (!pointer) return;
    // Read before writing, so the frame never forces a second layout.
    const box = area.getBoundingClientRect();
    applySwell(letters, centres, pointer, reach);
    const kx = ((pointer.clientX - box.left) / box.width) * 2 - 1;
    area.style.setProperty("--kx", Math.max(-1, Math.min(1, kx)).toFixed(3));
  };
  const onEnter = (event: PointerEvent) => {
    if (event.pointerType === "touch" || reduce.matches) return;
    letters = getLetters();
    centres = measureCentres(letters);
    reach = reachOf();
  };
  const onMove = (event: PointerEvent) => {
    if (event.pointerType === "touch" || reduce.matches) return;
    // Entered before the letters existed, or they were replaced since (a replay): pick up the current ones.
    if (!letters[0]?.isConnected) onEnter(event);
    pointer = { x: event.pageX, y: event.pageY, clientX: event.clientX };
    if (!frame) frame = requestAnimationFrame(update);
  };
  const onLeave = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    reset();
    letters = [];
  };
  const onResize = () => {
    if (!letters.length) return;
    centres = measureCentres(letters);
    reach = reachOf();
  };

  area.addEventListener("pointerenter", onEnter);
  area.addEventListener("pointermove", onMove, { passive: true });
  area.addEventListener("pointerleave", onLeave);
  window.addEventListener("resize", onResize);
  reduce.addEventListener("change", onLeave);
  return () => {
    area.removeEventListener("pointerenter", onEnter);
    area.removeEventListener("pointermove", onMove);
    area.removeEventListener("pointerleave", onLeave);
    window.removeEventListener("resize", onResize);
    reduce.removeEventListener("change", onLeave);
    onLeave();
  };
}

/** Adds the shared `paused` class to `element` while it is off screen, so its letter and marquee loops stop. */
export function pauseOffscreen(element: HTMLElement): () => void {
  const observer = new IntersectionObserver(([entry]) => {
    element.classList.toggle(css.paused, !entry.isIntersecting);
  });
  observer.observe(element);
  return () => {
    observer.disconnect();
    element.classList.remove(css.paused);
  };
}
