import type { ProductStatus } from "@apiClient";
export type ProductRow = {
    categoryName: string;
    id: number;
    name: string;
    price: string;
    status: ProductStatus;
    stock: string;
};
export type ProductFiltersForm = {
    categoryId: string | null;
    search: string;
    status: string | null;
};
export declare const PRODUCT_LIST_COLUMN_IDS: {
    readonly actions: "actions";
    readonly category: "category";
    readonly name: "name";
    readonly price: "price";
    readonly status: "status";
    readonly stock: "stock";
};
