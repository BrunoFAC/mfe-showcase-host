import type { ProductSummaryDto } from "@apiClient";
export type ProductSummary = {
    name: string;
    price: string;
    stock: string;
};
/** Product summary shown while creating an order, formatted for display. */
export declare const toProductSummary: (product: ProductSummaryDto) => ProductSummary;
