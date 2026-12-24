import { describe, expect, it } from "vitest";
import { getContentSecurityPolicy } from "./contentSecurityPolicy";

const directive = (policy: string, name: string) =>
	policy.split("; ").find((entry) => entry.startsWith(`${name} `));

describe("getContentSecurityPolicy", () => {
	it("allows only the page's own origin in production", () => {
		const policy = getContentSecurityPolicy(false);
		expect(directive(policy, "default-src")).toBe("default-src 'self'");
		expect(directive(policy, "script-src")).toBe("script-src 'self'");
		expect(directive(policy, "connect-src")).toBe("connect-src 'self'");
		expect(directive(policy, "worker-src")).toBe("worker-src 'self'");
		expect(directive(policy, "style-src")).toBe("style-src 'self' 'unsafe-inline'");
		expect(directive(policy, "img-src")).toBe("img-src 'self' data:");
		expect(directive(policy, "object-src")).toBe("object-src 'none'");
	});

	it("never sets directives a <meta> policy ignores and never allows inline or eval scripts", () => {
		for (const isDev of [false, true]) {
			const policy = getContentSecurityPolicy(isDev);
			expect(policy).not.toContain("frame-ancestors");
			expect(directive(policy, "script-src")).not.toMatch(/unsafe-(inline|eval)/);
		}
	});

	it("adds the remotes' dev servers and their HMR sockets in development", () => {
		const policy = getContentSecurityPolicy(true);
		for (const port of [3001, 3002, 3003]) {
			for (const host of ["localhost", "127.0.0.1"]) {
				expect(directive(policy, "script-src")).toContain(`http://${host}:${port}`);
				expect(directive(policy, "style-src")).toContain(`http://${host}:${port}`);
				expect(directive(policy, "font-src")).toContain(`http://${host}:${port}`);
				expect(directive(policy, "connect-src")).toContain(`ws://${host}:${port}`);
			}
		}
		expect(directive(policy, "connect-src")).toContain("ws://127.0.0.1:3000");
		expect(directive(policy, "connect-src")).toContain("ws://localhost:3000");
	});
});
