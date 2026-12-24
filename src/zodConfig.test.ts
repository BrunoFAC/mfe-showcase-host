// cspell:words jitless
import { describe, expect, it } from "vitest";
import { z } from "zod";
import "./zodConfig";

describe("zod config (CSP, ADR-019)", () => {
	it("turns off the eval-based JIT, so Zod never probes new Function under the CSP", () => {
		expect(z.config().jitless).toBe(true);
	});
});
