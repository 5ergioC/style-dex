import type { ReactNode } from "react";
import "../globals.css";
import { themeScript } from "@/lib/theme";

import { brandMetadata } from "@/lib/brand";
import { getMessages, DEFAULT_LOCALE } from "@/lib/i18n";

const m = getMessages(DEFAULT_LOCALE).meta;
export const metadata = { ...brandMetadata(DEFAULT_LOCALE, m.title, m.description, m.ogAlt), title: "Stylonym", description: m.description, alternates: { canonical: "/" } };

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
