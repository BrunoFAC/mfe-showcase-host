import type { OrderStatus } from "@apiClient";
export type OrderStatusTagProps = {
    status: OrderStatus;
};
/** Order status as a coloured tag. */
export declare function OrderStatusTag({ status }: OrderStatusTagProps): import("react").JSX.Element;
