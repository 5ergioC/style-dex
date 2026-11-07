import { DEFAULT_LOCALE, type Locale } from "./i18n";

/** The public repository. Every GitHub link on the site starts here. */
export const REPO_URL = "https://github.com/5ergioC/style-dex";

/** Files and pages in the repository, linked from the footer and the about page. */
export const REPO_LINKS = {
  repo: REPO_URL,
  issues: `${REPO_URL}/issues/new`,
  contributing: `${REPO_URL}/blob/main/CONTRIBUTING.md`,
  attribution: `${REPO_URL}/blob/main/ATTRIBUTION.md`,
  license: `${REPO_URL}/blob/main/LICENSE`,
} as const;

const prefix = (locale: Locale) => (locale === DEFAULT_LOCALE ? "" : `/${locale}`);

/** Machine-readable files: English at the root, other languages under /<locale>/. */
export const llmsPath = (locale: Locale) => `${prefix(locale)}/llms.txt`;
export const stylesJsonPath = (locale: Locale) => `${prefix(locale)}/styles.json`;

/** Site pages. */
export const aboutPath = (locale: Locale, section?: string) => `/${locale}/about/${section ? `#${section}` : ""}`;
