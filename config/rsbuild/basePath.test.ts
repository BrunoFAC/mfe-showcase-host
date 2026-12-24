import { describe, expect, it } from "vitest";
import { toBasePath } from "./basePath";

describe("toBasePath", () => {
	it.each([
		[undefined, "/"],
		["", "/"],
		["/", "/"],
		["/mfe-showcase-host/", "/mfe-showcase-host/"],
		["/mfe-showcase-host", "/mfe-showcase-host/"],
		["mfe-showcase-host", "/mfe-showcase-host/"],
	])("normalises %o to %s", (value, expected) => {
		expect(toBasePath(value)).toBe(expected);
	});
});
