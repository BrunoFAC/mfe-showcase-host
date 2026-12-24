import type { AppScreen } from "shared/types";
type CatalogModule = {
    home: AppScreen;
    productCreate: AppScreen;
    productDetail: AppScreen;
    productEdit: AppScreen;
};
/** Catalog routes with the lowest role allowed on each (§12.5); the host enforces `minRole`. */
export declare const catalogModule: CatalogModule;
export {};
