import type { ReactNode } from "react";
import "../globals.css";
import { themeScript } from "@/lib/theme";

export const metadata = { title: "StyleDex" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
