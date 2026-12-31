import type { Motion } from "./play";

/** Pressing a picture opens it large: the browser moves the same picture from one place to the other (View Transitions API). Without the API it changes at once. */
const motion: Motion = (page) => {
  const pictures = [...page.querySelectorAll<HTMLElement>('[data-mix="image"]')];
  let close: ((animate: boolean) => void) | null = null;

  const change = (from: HTMLElement, to: () => HTMLElement, animate: boolean) => {
    if (!animate || !document.startViewTransition) return void to();
    from.style.setProperty("view-transition-name", "picture");
    let arrived = from;
    const { finished } = document.startViewTransition(() => {
      from.style.removeProperty("view-transition-name");
      arrived = to();
      arrived.style.setProperty("view-transition-name", "picture");
    });
    const clear = () => arrived.style.removeProperty("view-transition-name");
    finished.then(clear, clear);
  };
  const open = (picture: HTMLElement, button: HTMLElement) => {
    const covered = [...page.children] as HTMLElement[];
    const layer = document.createElement("div");
    layer.dataset.open = "";
    const large = picture.cloneNode(true) as HTMLElement;
    const back = large.querySelector("button")!;
    back.setAttribute("aria-expanded", "true");
    const words = document.createElement("div");
    // In a card, its own words. Alone, the title of the page.
    const card = picture.closest('[data-block="panel"]');
    for (const node of card ? card.children : page.querySelectorAll('[data-block="title"] > *')) {
      if (node === picture || node.matches('button, [data-mix="field"]')) continue;
      const text = document.createElement("p");
      text.textContent = node.textContent;
      words.append(text);
    }
    layer.append(large, words);
    const keys = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // Only this closes, not the window that the page may be in.
      event.preventDefault();
      event.stopPropagation();
      close?.(true);
    };
    change(
      picture,
      () => {
        // As near as it fits to where the picture was.
        const [outer, box] = [page.getBoundingClientRect(), picture.getBoundingClientRect()];
        page.append(layer);
        for (const node of covered) node.inert = true;
        const room = outer.height - layer.offsetHeight;
        layer.style.top = `${Math.max(0, Math.min(room, box.top - outer.top + box.height / 2 - layer.offsetHeight / 2))}px`;
        back.focus({ preventScroll: true });
        layer.scrollIntoView({ block: "nearest", behavior: "instant" });
        return large;
      },
      true,
    );
    layer.addEventListener("click", () => close?.(true));
    document.addEventListener("keydown", keys, { capture: true });
    close = (animate) => {
      close = null;
      document.removeEventListener("keydown", keys, { capture: true });
      change(
        large,
        () => {
          layer.remove();
          for (const node of covered) node.inert = false;
          button.focus({ preventScroll: true });
          return picture;
        },
        animate,
      );
    };
  };

  const buttons = pictures.map((picture) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.opens = "";
    button.setAttribute("aria-label", (picture.parentElement!.querySelector("h1, h2, h3, h4") ?? page.querySelector("h1, h3"))!.textContent!);
    button.setAttribute("aria-expanded", "false");
    button.addEventListener("click", () => close || open(picture, button));
    picture.removeAttribute("aria-hidden");
    picture.append(button);
    return button;
  });
  return () => {
    close?.(false);
    buttons.forEach((button) => button.remove());
    pictures.forEach((picture) => picture.setAttribute("aria-hidden", "true"));
  };
};
export default motion;
