import css from "./decor.module.css";

/**
 * Silicon dreams decor: one ray-traced still (scripts/art/silicon.mjs). It is a picture and not live 3D: that
 * is how most people saw these scenes, and it costs nothing under reduced motion. Below it the floor goes on
 * as plain tiles behind the solid panels.
 */
export function SiliconDreamsDecor() {
  return (
    <div className={css.world} aria-hidden="true">
      <i className={css.scene} />
    </div>
  );
}
