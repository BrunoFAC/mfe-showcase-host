import type { OrderDto } from "@apiClient";
import type { OrderDetail } from "./orderDetail.types";
/** Maps an order from the service into the detail view, already formatted for display. */
export declare const toOrderDetail: (order: OrderDto) => OrderDetail;
