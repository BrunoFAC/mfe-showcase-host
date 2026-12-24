import type { OrderStatus } from "@apiClient";
export type OrderRow = {
    createdAt: string;
    customerName: string;
    id: number;
    number: string;
    productName: string;
    quantity: string;
    status: OrderStatus;
    total: string;
};
export declare const ORDER_LIST_COLUMN_IDS: {
    readonly actions: "actions";
    readonly createdAt: "createdAt";
    readonly customer: "customer";
    readonly number: "number";
    readonly product: "product";
    readonly quantity: "quantity";
    readonly status: "status";
    readonly total: "total";
};
