import { i18nPt } from "../../src/i18n/i18n.pt";
import { getContentSecurityPolicy } from "./contentSecurityPolicy";
import { getSiteUrl, OG_IMAGE_FILE } from "./siteUrl";

/**
 * Language of the static HTML: the app's default language (shared DEFAULT_LANGUAGE, §22; a test checks
 * they match). ConfigureApp updates <html lang> when the user switches language.
 */
export const HTML_LANGUAGE = "pt";

/** Template parameters of public/index.html: CSP, title, description and social preview tags. */
export const getHtmlMetadata = (basePath: string, isDev: boolean) => {
	const siteUrl = getSiteUrl(basePath);
	return {
		contentSecurityPolicy: getContentSecurityPolicy(isDev),
		description: i18nPt["app.description"],
		language: HTML_LANGUAGE,
		ogImageUrl: `${siteUrl}${OG_IMAGE_FILE}`,
		siteUrl,
		title: i18nPt["app.title"],
	};
};
