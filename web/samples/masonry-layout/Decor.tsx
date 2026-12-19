import css from "./decor.module.css";

/** Three fixed-width columns of photo pins with mixed aspect ratios (CC0, see ATTRIBUTION.md). */
const COLUMNS: { src: string; ratio: string }[][] = [
  [
    { src: "/sample-img/flowers-sill.webp", ratio: "3 / 4" },
    { src: "/sample-img/ceramics.webp", ratio: "1 / 1" },
  ],
  [
    { src: "/sample-img/cat-pet.webp", ratio: "4 / 3" },
    { src: "/sample-img/library-books.webp", ratio: "3 / 5" },
  ],
  [
    { src: "/sample-img/sneakers.webp", ratio: "1 / 1" },
    { src: "/sample-img/desert-canyons.webp", ratio: "3 / 4" },
  ],
];

/**
 * Masonry sample: a small wall of pins beside the hero, three equal columns with staggered heights that run
 * off the bottom under a fade, the way a masonry feed continues. Static.
 */
export function MasonryWallDecor() {
  return (
    <div className={css.wall} aria-hidden="true">
      {COLUMNS.map((column, index) => (
        <div key={index} className={css.column}>
          {column.map((pin) => (
            <span key={pin.src} className={css.pin} style={{ aspectRatio: pin.ratio, backgroundImage: `url("${pin.src}")` }} />
          ))}
        </div>
      ))}
    </div>
  );
}
