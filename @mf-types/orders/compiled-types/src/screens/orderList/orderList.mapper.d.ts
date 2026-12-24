import type { OrderDto, OrderStatus, RetrieveOrdersInputDto } from "@apiClient";
import type { OrderRow } from "./orderList.types";
export type OrderListQuery = {
    pageNumber: number;
    productId?: number;
    status: OrderStatus | null;
};
/** Maps an order from the service into a table row, already formatted for display. */
export declare const toOrderRow: (order: OrderDto) => OrderRow;
/** RetrieveOrders input: only the filters that are set, plus the page. */
export declare const toRetrieveOrdersInput: ({ pageNumber, productId, status, }: OrderListQuery) => RetrieveOrdersInputDto;
