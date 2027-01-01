import { defaultLang, getLang, type Lang } from "./config";
import { ui, type UIKey } from "./ui";

export { getLang, isLang, languages, locales, defaultLang, type Lang } from "./config";
export { getCV } from "./cv";

/** Resolve a public asset against Astro's configured site base path. */
export function getAssetUrl(path: string): string {
	if (/^(?:[a-z]+:)?\/\//i.test(path) || path.startsWith("data:")) {
		return path;
	}

	const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
	return `${base}${path.replace(/^\/+/, "")}`;
}

/**
 * Path search engines should index for a language. The default language is
 * served at both `/` and `/<code>/`, and the root is the canonical one.
 */
export function getCanonicalPath(lang: Lang): string {
	return getAssetUrl(lang === defaultLang ? "/" : `/${lang}/`);
}

/**
 * Format a CV date (`YYYY-MM` or `YYYY-MM-DD`) as a short month and year,
 * e.g. "Jun 2025" / "Giu 2025". Date-only strings are parsed as UTC, so they
 * are formatted as UTC too: otherwise the month could shift with the build
 * machine's time zone.
 */
export function formatMonthYear(date: string, lang: Lang): string {
	const formatted = new Intl.DateTimeFormat(lang, {
		month: "short",
		year: "numeric",
		timeZone: "UTC",
	}).format(new Date(date));

	return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

/**
 * Build a `t(key, vars?)` translator bound to a language.
 *
 * Usage in a component:
 *   const lang = getLang(Astro.currentLocale);
 *   const t = useTranslations(lang);
 *   t("section.about")                          -> "About"
 *   t("hero.callPhone", { name, phone })         -> "Call Jane at 555-0100"
 */
export function useTranslations(lang: string | undefined | null) {
	const resolved = getLang(lang);

	return function t(key: UIKey, vars?: Record<string, string>): string {
		let str: string = ui[resolved][key] ?? ui[defaultLang][key] ?? key;

		if (vars) {
			for (const [name, value] of Object.entries(vars)) {
				str = str.replaceAll(`{${name}}`, value);
			}
		}

		return str;
	};
}
