import type { OrderHistoryEntry } from "../orderDetail.types";
export type OrderTimelineBlockProps = {
    history: OrderHistoryEntry[];
};
/** Status history of the order (O2), oldest first. */
export declare function OrderTimelineBlock({ history }: OrderTimelineBlockProps): import("react").JSX.Element;
