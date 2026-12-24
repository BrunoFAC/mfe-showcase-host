import { type ProductRow } from "../productList.types";
export type ProductTableBlockProps = {
    onOpenProduct: (productId: number) => void;
    rows: ProductRow[];
};
/** Products table; each row opens its detail. */
export declare function ProductTableBlock({ onOpenProduct, rows }: ProductTableBlockProps): import("react").JSX.Element;
