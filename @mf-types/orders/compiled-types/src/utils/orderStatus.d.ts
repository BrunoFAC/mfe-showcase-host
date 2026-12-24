import { type OrderStatus } from "@apiClient";
/** O4: pending → confirmed → shipped → delivered; cancellation only before shipping. */
export declare const ORDER_STATUS_TRANSITIONS: Record<OrderStatus, readonly OrderStatus[]>;
/** Statuses an order can move to from `status`. */
export declare const getNextStatuses: (status: OrderStatus) => readonly OrderStatus[];
export declare const canTransition: (from: OrderStatus, to: OrderStatus) => boolean;
/** Line total rounded to cents. */
export declare const toOrderTotal: (unitPrice: number, quantity: number) => number;
