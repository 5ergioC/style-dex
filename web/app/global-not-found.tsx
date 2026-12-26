import type { Metadata } from "next";
import "./globals.css";
import { themeScript } from "@/lib/theme";

/**
 * The site-wide 404. A static host serves this one file for every missing URL in both languages, so it
 * speaks both (each block carries its own lang) and links to both homes.
 */
export const metadata: Metadata = { title: "404 · Stylonym", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <main className="wrap not-found">
          <p className="not-found-code">404</p>
          <section lang="es">
            <h1>Esta página no existe</h1>
            <p>
              Puede que el enlace esté mal escrito o que la página se haya movido. <a href="/es/">Ir a los estilos</a>
            </p>
          </section>
          <section lang="en">
            <h2>This page does not exist</h2>
            <p>
              The link may be mistyped or the page may have moved. <a href="/en/">Go to the styles</a>
            </p>
          </section>
        </main>
      </body>
    </html>
  );
}
