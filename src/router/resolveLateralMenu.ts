import type { FederatedMenuBuilder, LateralMenuConfig, MenuBuilderContext } from "shared/types";
import { Logger } from "shared/utils";

type ResolveOptions = { isDevelopment?: boolean };
type MenuSection = LateralMenuConfig["items"][number];

const LOG_AREA = "App";
const ID_SEPARATOR = ", ";

const findDuplicates = (identifiers: string[]) =>
	identifiers.filter((identifier, index) => identifiers.indexOf(identifier) !== index);

/** Identifiers must be unique across remotes: throw in development, log in production. */
const validateIdentifiers = (sections: MenuSection[], isDevelopment: boolean) => {
	const duplicates = findDuplicates(
		sections.flatMap((section) => section.items.map((item) => item.identifier)),
	);
	if (duplicates.length === 0) return;

	const message = `Duplicate lateral menu identifiers: ${[...new Set(duplicates)].join(ID_SEPARATOR)}`;
	if (isDevelopment) throw new Error(message);
	Logger.error(LOG_AREA, message);
};

const hasItems = (menu: LateralMenuConfig) =>
	menu.items.some((section) => section.items.length > 0);

/**
 * Composes the lateral menu from the remotes' builders (§13): matching builders only, empty menus
 * dropped, one flat block unless a block is named, static only if every menu is static.
 */
export const resolveLateralMenu = (
	builders: FederatedMenuBuilder[],
	context: MenuBuilderContext,
	{ isDevelopment = import.meta.env.DEV }: ResolveOptions = {},
): LateralMenuConfig => {
	const menus = builders
		.filter((builder) => builder.match(context))
		.map((builder) => builder.build(context))
		.filter(hasItems);

	const hasNamedBlock = menus.some((menu) => menu.items.some((section) => section.block));
	const sections: MenuSection[] = hasNamedBlock
		? menus.flatMap((menu) => menu.items)
		: [{ items: menus.flatMap((menu) => menu.items.flatMap((section) => section.items)) }];

	validateIdentifiers(sections, isDevelopment);

	return {
		isMenuStatic: menus.length > 0 && menus.every((menu) => menu.isMenuStatic),
		items: menus.length > 0 ? sections : [],
	};
};
