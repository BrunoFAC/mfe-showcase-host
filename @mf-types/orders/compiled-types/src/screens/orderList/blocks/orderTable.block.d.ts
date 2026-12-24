import { type OrderRow } from "../orderList.types";
export type OrderTableBlockProps = {
    onOpenOrder: (orderId: number) => void;
    rows: OrderRow[];
};
/** Orders table; each row opens its detail. */
export declare function OrderTableBlock({ onOpenOrder, rows }: OrderTableBlockProps): import("react").JSX.Element;
