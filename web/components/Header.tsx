"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { THEME_KEY } from "@/lib/theme";
import { skinFor } from "@/lib/skins";
import { Logo } from "./Logo";
import { useTriedStyle } from "./TryStyle";

type Props = {
  locale: string;
  locales: { code: string; label: string }[];
  labels: {
    gallery: string;
    compare: string;
    pick: string;
    language: string;
    theme: string;
    themeSystem: string;
    themeLight: string;
    themeDark: string;
    main: string;
    home: string;
  };
  /** Inline brand mark markup (brandMark() on the server). */
  markSvg: string;
};

type Theme = "system" | "light" | "dark";

function ThemeSelect({ labels }: { labels: Props["labels"] }) {
  const [theme, setTheme] = useState<Theme>("system");

  useEffect(() => {
    const current = document.documentElement.dataset.theme;
    if (current === "light" || current === "dark") setTheme(current);
  }, []);

  function change(next: Theme) {
    setTheme(next);
    if (next === "system") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = next;
    try {
      if (next === "system") localStorage.removeItem(THEME_KEY);
      else localStorage.setItem(THEME_KEY, next);
    } catch {
      /* storage unavailable */
    }
  }

  return (
    <label>
      <span className="visually-hidden">{labels.theme}</span>
      <select className="select" value={theme} onChange={(e) => change(e.target.value as Theme)}>
        <option value="system">{labels.themeSystem}</option>
        <option value="light">{labels.themeLight}</option>
        <option value="dark">{labels.themeDark}</option>
      </select>
    </label>
  );
}

function LanguageSelect({ locale, locales, label }: { locale: string; locales: Props["locales"]; label: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const swap = (code: string) => pathname.replace(new RegExp(`^/${locale}(?=/|$)`), `/${code}`) + window.location.search;
  return (
    <label>
      <span className="visually-hidden">{label}</span>
      <select className="select" value={locale} onChange={(e) => router.push(swap(e.target.value))}>
        {locales.map((l) => (
          <option key={l.code} value={l.code} lang={l.code}>
            {l.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function Header({ locale, locales, labels, markSvg }: Props) {
  const tried = useTriedStyle();
  const pathname = usePathname();
  const links = [
    { href: `/${locale}/`, label: labels.gallery, match: (p: string) => p === `/${locale}/` || p.startsWith(`/${locale}/styles/`) },
    { href: `/${locale}/compare/`, label: labels.compare, match: (p: string) => p.startsWith(`/${locale}/compare`) },
    { href: `/${locale}/pick/`, label: labels.pick, match: (p: string) => p.startsWith(`/${locale}/pick`) },
  ];
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`;

  return (
    <header className="site-header">
      <div className="wrap">
        <Link href={`/${locale}/`} className="brand" aria-label={labels.home}>
          <Logo svg={markSvg} skin={skinFor(tried)} size="2rem" />
          <span aria-hidden="true">StyleDex</span>
        </Link>
        <nav className="site-nav" aria-label={labels.main}>
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} aria-current={link.match(path) ? "page" : undefined}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="controls">
          <LanguageSelect locale={locale} locales={locales} label={labels.language} />
          <ThemeSelect labels={labels} />
        </div>
      </div>
    </header>
  );
}
