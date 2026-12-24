import type { OrderDetail } from "../orderDetail.types";
export type OrderInfoBlockProps = {
    onOpenProduct: () => void;
    order: OrderDetail;
};
/** Order fields, status and the link to the product in the catalog. */
export declare function OrderInfoBlock({ onOpenProduct, order }: OrderInfoBlockProps): import("react").JSX.Element;
