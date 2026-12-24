import type { ProductStatus } from "@apiClient";
export type ProductListFilters = {
    categoryId: string | null;
    search: string;
    status: ProductStatus | null;
};
export type ProductListState = {
    filters: ProductListFilters;
    pageNumber: number;
};
type ProductListStore = ProductListState & {
    reset: () => void;
    /** New filters always start from the first page. */
    setFilters: (filters: ProductListFilters) => void;
    setPageNumber: (pageNumber: number) => void;
};
export declare const EMPTY_PRODUCT_FILTERS: ProductListFilters;
export declare const initialProductListState: ProductListState;
/** List filters and page survive navigation to the detail and back (C1). */
export declare const useProductListStore: import("zustand").UseBoundStore<Omit<Omit<import("zustand").StoreApi<ProductListStore>, "setState" | "devtools"> & {
    setState(partial: ProductListStore | Partial<ProductListStore> | ((state: ProductListStore) => ProductListStore | Partial<ProductListStore>), replace?: false | undefined, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
    setState(state: ProductListStore | ((state: ProductListStore) => ProductListStore), replace: true, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
    devtools: {
        cleanup: () => void;
    };
}, "setState"> & {
    setState(nextStateOrUpdater: ProductListStore | Partial<ProductListStore> | ((state: import("immer").WritableNonArrayDraft<ProductListStore>) => void), shouldReplace?: false, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
    setState(nextStateOrUpdater: ProductListStore | ((state: import("immer").WritableNonArrayDraft<ProductListStore>) => void), shouldReplace: true, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
}>;
export {};
