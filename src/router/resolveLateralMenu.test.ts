import type { FederatedMenuBuilder, LateralMenuItem, MenuBuilderContext } from "shared/types";
import { Logger } from "shared/utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { resolveLateralMenu } from "./resolveLateralMenu";

const CONTEXT: MenuBuilderContext = { language: "pt", pathname: "/catalog", role: "viewer" };

const item = (identifier: string): LateralMenuItem => ({
	icon: () => null,
	identifier,
	text: identifier,
	url: `/${identifier}`,
});

const builder = (
	id: string,
	items: LateralMenuItem[],
	{
		block,
		isMenuStatic = false,
		matches = true,
	}: { block?: string; isMenuStatic?: boolean; matches?: boolean } = {},
): FederatedMenuBuilder => ({
	build: () => ({ isMenuStatic, items: [{ block, items }] }),
	id,
	match: () => matches,
});

describe("resolveLateralMenu", () => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	it("keeps only matching builders and flattens unnamed blocks into one", () => {
		const menu = resolveLateralMenu(
			[
				builder("catalog", [item("catalog-products")]),
				builder("hidden", [item("hidden-entry")], { matches: false }),
				builder("orders", [item("orders-orders")]),
			],
			CONTEXT,
		);

		expect(menu.items).toHaveLength(1);
		expect(menu.items[0]?.items.map((entry) => entry.identifier)).toEqual([
			"catalog-products",
			"orders-orders",
		]);
	});

	it("drops empty menus and keeps named blocks", () => {
		const menu = resolveLateralMenu(
			[
				builder("catalog", [item("catalog-products")], { block: "Catalog" }),
				builder("empty", []),
				builder("orders", [item("orders-orders")], { block: "Orders" }),
			],
			CONTEXT,
		);

		expect(menu.items.map((section) => section.block)).toEqual(["Catalog", "Orders"]);
	});

	it.each([
		[[true, true], true],
		[[true, false], false],
		[[], false],
	])("isMenuStatic for %o is %s", (statics, expected) => {
		const builders = statics.map((isMenuStatic, index) =>
			builder(`menu-${index}`, [item(`menu-${index}`)], { isMenuStatic }),
		);
		expect(resolveLateralMenu(builders, CONTEXT).isMenuStatic).toBe(expected);
	});

	it("throws on duplicate identifiers in development", () => {
		const builders = [builder("a", [item("dup")]), builder("b", [item("dup")])];
		expect(() => resolveLateralMenu(builders, CONTEXT, { isDevelopment: true })).toThrow(
			"Duplicate lateral menu identifiers: dup",
		);
	});

	it("logs duplicate identifiers in production and still returns the menu", () => {
		const error = vi.spyOn(Logger, "error").mockImplementation(() => undefined);
		const builders = [builder("a", [item("dup")]), builder("b", [item("dup")])];

		const menu = resolveLateralMenu(builders, CONTEXT, { isDevelopment: false });

		expect(error).toHaveBeenCalledWith("App", "Duplicate lateral menu identifiers: dup");
		expect(menu.items[0]?.items).toHaveLength(2);
	});
});
