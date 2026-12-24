import { type OrderStatus } from "@apiClient";
export type OrderStatusChangeBlockProps = {
    isUpdating: boolean;
    nextStatuses: readonly OrderStatus[];
    onChangeStatus: (status: OrderStatus) => void;
};
/** Status change (O4): only the valid next statuses are offered. */
export declare function OrderStatusChangeBlock({ isUpdating, nextStatuses, onChangeStatus, }: OrderStatusChangeBlockProps): import("react").JSX.Element;
