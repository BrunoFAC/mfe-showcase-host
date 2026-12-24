import { DEFAULT_LANGUAGE } from "shared/i18n";
import { describe, expect, it } from "vitest";
import { i18nPt } from "../../src/i18n/i18n.pt";
import { getHtmlMetadata, HTML_LANGUAGE } from "./htmlMetadata";

describe("getHtmlMetadata", () => {
	it("uses the app's default language and its translated title and description", () => {
		const metadata = getHtmlMetadata("/", false);
		expect(HTML_LANGUAGE).toBe(DEFAULT_LANGUAGE);
		expect(metadata.language).toBe(DEFAULT_LANGUAGE);
		expect(metadata.title).toBe(i18nPt["app.title"]);
		expect(metadata.description).toBe(i18nPt["app.description"]);
	});

	it("builds an absolute social image URL under the site URL", () => {
		const metadata = getHtmlMetadata("/mfe-showcase-host/", false);
		expect(metadata.ogImageUrl).toBe(`${metadata.siteUrl}og-image.png`);
		expect(metadata.ogImageUrl).toMatch(/^https?:\/\//);
	});
});
