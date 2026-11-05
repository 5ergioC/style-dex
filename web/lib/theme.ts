export const THEME_KEY = "styledex-theme";

/** Inline, render-blocking script so a saved theme applies before first paint. */
export const themeScript = `try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
