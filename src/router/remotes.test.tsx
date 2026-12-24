import { FakeScreen } from "@tests";
import { joinPaths } from "shared/navigation";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
	buildRemoteRoutes,
	loadRemoteModules,
	type RemoteModule,
	toRemoteModule,
	withTimeout,
} from "./remotes";

const MODULE: RemoteModule = { handlers: [], menu: [], routes: {} };
const TIMEOUT_MS = 50;

describe("joinPaths", () => {
	it.each([
		["/catalog", "", "/catalog"],
		["/catalog", "product-detail", "/catalog/product-detail"],
		["/catalog/", "product-detail", "/catalog/product-detail"],
		["/catalog", "/product-detail", "/catalog/product-detail"],
	])("joins %s + %s = %s", (base, sub, expected) => {
		expect(joinPaths(base, sub)).toBe(expected);
	});
});

describe("buildRemoteRoutes", () => {
	it("prefixes every relative segment with the boundary", () => {
		const routes = buildRemoteRoutes(
			{
				detail: { Component: FakeScreen, path: "product-detail" },
				home: { Component: FakeScreen, path: "" },
			},
			"/catalog",
		);
		expect(routes.map((route) => route.path)).toEqual(["/catalog/product-detail", "/catalog"]);
	});
});

describe("withTimeout", () => {
	afterEach(() => {
		vi.useRealTimers();
	});

	it("rejects when the promise does not settle in time", async () => {
		vi.useFakeTimers();
		const pending = withTimeout(new Promise(() => undefined), TIMEOUT_MS);
		vi.advanceTimersByTime(TIMEOUT_MS);
		await expect(pending).rejects.toThrow(`Remote timed out after ${TIMEOUT_MS}ms`);
	});

	it("resolves with the value when it settles in time", async () => {
		await expect(withTimeout(Promise.resolve(MODULE), TIMEOUT_MS)).resolves.toBe(MODULE);
	});
});

describe("toRemoteModule", () => {
	it.each([
		[{ handlers: [], menu: [] }],
		[{ handlers: undefined, menu: [], routes: {} }],
		[{ handlers: [], menu: {}, routes: {} }],
		[{ handlers: [], menu: [], routes: null }],
	])("rejects a module that breaks the contract (%o)", (candidate) => {
		expect(() => toRemoteModule(candidate)).toThrow("Remote module does not match the contract");
	});
});

describe("loadRemoteModules", () => {
	it("keeps the loaded remotes when another one fails", async () => {
		const loaded = await loadRemoteModules({
			catalog: { boundary: "/catalog", load: async () => MODULE },
			orders: { boundary: "/orders", load: async () => Promise.reject(new Error("down")) },
		});
		expect(loaded).toEqual([{ module: MODULE, name: "catalog" }, { name: "orders" }]);
	});
});
