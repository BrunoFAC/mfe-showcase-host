/**
 * Route segments used INSIDE the catalog remote. They must NOT start with "/".
 * Empty string = the remote home, mounted at the boundary.
 */
export declare const Paths: {
    readonly home: "";
    readonly productCreate: "product-create";
    readonly productDetail: "product-detail";
    readonly productEdit: "product-edit";
};
export type CatalogPath = (typeof Paths)[keyof typeof Paths];
/**
 * Prefixes a remote-local segment with the catalog boundary.
 * Used by the menu and by links into the catalog from other apps.
 */
export declare const toCatalogPath: (path: CatalogPath) => string;
/** Screens that keep "Products" highlighted in the lateral menu. */
export declare const RELATED_PATHS_PRODUCTS: readonly CatalogPath[];
