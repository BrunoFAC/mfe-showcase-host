import { type CreateOrderInputDto, type OrderDto, type OrderStatus, type RetrieveOrdersInputDto, type RetrieveOrdersOutputDto } from "@apiClient";
import { type OrderRecord } from "./orders.fixtures";
export type ProductSnapshot = {
    name: string | null;
    price: number | null;
};
/** The response shape of a stored order: the owner stays inside the mock API. */
export declare const toOrderDto: ({ createdBy: _createdBy, ...order }: OrderRecord) => OrderDto;
/** In-memory orders table of the orders mock API. */
export declare const ordersDb: {
    create: ({ customerName, productId, quantity }: CreateOrderInputDto, product: ProductSnapshot, createdBy: string) => OrderRecord;
    find: (orderId: number) => OrderRecord | undefined;
    /** One page of orders; `ownerId` restricts it to that employee's orders (omitted = all). */
    list: ({ pagination, productId, status }: RetrieveOrdersInputDto, ownerId?: string) => RetrieveOrdersOutputDto;
    reset: () => void;
    updateStatus: (orderId: number, status: OrderStatus) => OrderRecord | undefined;
};
