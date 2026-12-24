import { type OrderStatus } from "@apiClient";
export type OrderFiltersBlockProps = {
    onClearProduct: () => void;
    onStatusChange: (value: string | null) => void;
    productId?: number;
    status: OrderStatus | null;
};
/** Status filter and, when the list came from a product, the product filter with a way out. */
export declare function OrderFiltersBlock({ onClearProduct, onStatusChange, productId, status, }: OrderFiltersBlockProps): import("react").JSX.Element;
