import type { Pagination } from "shared/types";
/** RPC operations owned by the orders remote (§18.1). */
export declare const ORDERS_OPERATIONS: {
    readonly createOrder: "CreateOrder";
    readonly retrieveOrder: "RetrieveOrder";
    readonly retrieveOrders: "RetrieveOrders";
    readonly updateOrderStatus: "UpdateOrderStatus";
};
/**
 * Catalog-owned endpoint used for product summaries (O3). Orders knows only the operation name,
 * never catalog code.
 */
export declare const CATALOG_PRODUCT_OPERATION = "RetrieveProduct";
export declare const ORDER_STATUS: {
    readonly pending: "pending";
    readonly confirmed: "confirmed";
    readonly shipped: "shipped";
    readonly delivered: "delivered";
    readonly cancelled: "cancelled";
};
export type OrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS];
export declare const isOrderStatus: (value: unknown) => value is OrderStatus;
export type OrderStatusEvent = {
    at: string;
    status: OrderStatus;
};
export type OrderDto = {
    createdAt: string;
    customerName: string;
    history: OrderStatusEvent[];
    id: number;
    productId: number;
    productName: string | null;
    quantity: number;
    status: OrderStatus;
    total: number | null;
    unitPrice: number | null;
};
export type RetrieveOrdersInputDto = {
    pagination: Pick<Pagination, "pageNumber" | "pageSize">;
    productId?: number;
    status?: OrderStatus;
};
export type RetrieveOrdersOutputDto = {
    items: OrderDto[];
    pagination: Pagination;
};
export type RetrieveOrderInputDto = {
    orderId?: number;
};
export type CreateOrderInputDto = {
    customerName: string;
    productId: number;
    quantity: number;
};
export type UpdateOrderStatusInputDto = {
    orderId: number;
    status: OrderStatus;
};
/** The subset of the catalog product that orders reads (its own DTO, not catalog's type). */
export type ProductSummaryDto = {
    id: number;
    name: string | null;
    price: number | null;
    stock: number | null;
};
export type RetrieveProductSummaryInputDto = {
    productId?: number;
};
