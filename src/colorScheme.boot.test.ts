import { readFileSync } from "node:fs";
import path from "node:path";
import { COLOR_SCHEME_ATTRIBUTE, COLOR_SCHEME_STORAGE_KEY } from "shared/theme";
import { describe, expect, it } from "vitest";

// Vitest runs from the repository root.
const PUBLIC_DIR = path.join(process.cwd(), "public");
const read = (file: string) => readFileSync(path.join(PUBLIC_DIR, file), "utf8");

describe("color scheme boot script (no flash, ADR-018)", () => {
	it("is loaded synchronously from the <head> of index.html", () => {
		const head = read("index.html").split("</head>")[0] ?? "";
		expect(head).toMatch(/<script src="[^"]*\/colorScheme\.js"><\/script>/);
	});

	it("reads the same storage key and sets the attribute Mantine uses", () => {
		const script = read("colorScheme.js");
		expect(script).toContain(`"${COLOR_SCHEME_STORAGE_KEY}"`);
		expect(script).toContain(`"${COLOR_SCHEME_ATTRIBUTE}"`);
	});
});
