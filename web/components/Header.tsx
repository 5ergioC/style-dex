"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { THEME_KEY } from "@/lib/theme";
import { TriedLogo } from "./TriedLogo";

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
  const swap = (code: string) => pathname.replace(new RegExp(`^/${locale}(?=/|$)`), `/${code}`) + window.location.search + window.location.hash;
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

/**
 * On the home page and the full-screen demos the first screen is the show, so the header waits off-screen
 * and slides in once most of that first screen has scrolled away (it also appears whenever keyboard focus enters it; see globals.css).
 */
function useHeroPassed(active: boolean) {
  const [passed, setPassed] = useState(false);
  useEffect(() => {
    // The home hero, or on demo pages a first-screen marker (see the demo route).
    const hero = active ? document.querySelector(".hero, .demo-first-screen") : null;
    if (!hero) {
      setPassed(false);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setPassed(entry.intersectionRatio < 0.15), { threshold: [0, 0.15, 0.3] });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [active]);
  return passed;
}

/**
 * On the demos the revealed header would cover the top of the pinned scenes (three rows on a phone),
 * so it tucks away while the reader scrolls down and returns on the first scroll up.
 */
function useScrollingDown(active: boolean) {
  const [down, setDown] = useState(false);
  useEffect(() => {
    if (!active) {
      setDown(false);
      return;
    }
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return; // ignore jitter and tiny nudges
      setDown(y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [active]);
  return down;
}

export function Header({ locale, locales, labels, markSvg }: Props) {
  const pathname = usePathname();
  const links = [
    { href: `/${locale}/`, label: labels.gallery, match: (p: string) => p === `/${locale}/` || p.startsWith(`/${locale}/styles/`) },
    { href: `/${locale}/compare/`, label: labels.compare, match: (p: string) => p.startsWith(`/${locale}/compare`) },
    { href: `/${locale}/pick/`, label: labels.pick, match: (p: string) => p.startsWith(`/${locale}/pick`) },
  ];
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
  // Home and full-screen demos own the first screen; the header waits off-screen there.
  const overlay = path === `/${locale}/` || path.endsWith("/demo/");
  const revealed = useHeroPassed(overlay);
  const tucked = useScrollingDown(overlay && path.endsWith("/demo/"));

  return (
    <header className="site-header" data-overlay={overlay || undefined} data-revealed={revealed || undefined} data-tucked={tucked || undefined}>
      <div className="wrap">
        <Link href={`/${locale}/`} className="brand" aria-label={labels.home}>
          <TriedLogo svg={markSvg} size="2rem" />
          <span aria-hidden="true">Stylonym</span>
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
