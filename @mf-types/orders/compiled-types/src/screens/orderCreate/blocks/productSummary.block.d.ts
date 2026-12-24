import type { ProductSummary } from "../orderCreate.mapper";
export type ProductSummaryBlockProps = {
    product: ProductSummary;
};
/** The product being ordered (read from the catalog API). */
export declare function ProductSummaryBlock({ product }: ProductSummaryBlockProps): import("react").JSX.Element;
