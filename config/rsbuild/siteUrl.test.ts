import { describe, expect, it } from "vitest";
import { toSiteUrl } from "./siteUrl";

describe("toSiteUrl", () => {
	it.each([
		[undefined, "/", "http://localhost:3000/"],
		["", "/mfe-showcase-host/", "http://localhost:3000/mfe-showcase-host/"],
		[
			"https://brunofac.github.io/mfe-showcase-host/",
			"/",
			"https://brunofac.github.io/mfe-showcase-host/",
		],
		[
			"https://brunofac.github.io/mfe-showcase-host",
			"/",
			"https://brunofac.github.io/mfe-showcase-host/",
		],
	])("resolves %o with base path %s to %s", (value, basePath, expected) => {
		expect(toSiteUrl(value, basePath)).toBe(expected);
	});
});
