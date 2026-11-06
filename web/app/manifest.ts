import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/** Web app manifest with the brand icons (copies of brand/png in web/public). */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "StyleDex",
    short_name: "StyleDex",
    description: "A catalog of web design styles with specific names, live samples and briefs your AI agent can use.",
    start_url: "/",
    display: "browser",
    background_color: "#fafaf9",
    theme_color: "#111111",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
