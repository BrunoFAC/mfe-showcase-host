import type { OrderStatus } from "@apiClient";
export type OrderListState = {
    pageNumber: number;
    status: OrderStatus | null;
};
type OrderListStore = OrderListState & {
    reset: () => void;
    setPageNumber: (pageNumber: number) => void;
    /** A new status filter always starts from the first page. */
    setStatus: (status: OrderStatus | null) => void;
};
export declare const initialOrderListState: OrderListState;
/** Status filter and page of the order list survive navigation to the detail and back. */
export declare const useOrderListStore: import("zustand").UseBoundStore<Omit<Omit<import("zustand").StoreApi<OrderListStore>, "setState" | "devtools"> & {
    setState(partial: OrderListStore | Partial<OrderListStore> | ((state: OrderListStore) => OrderListStore | Partial<OrderListStore>), replace?: false | undefined, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
    setState(state: OrderListStore | ((state: OrderListStore) => OrderListStore), replace: true, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
    devtools: {
        cleanup: () => void;
    };
}, "setState"> & {
    setState(nextStateOrUpdater: OrderListStore | Partial<OrderListStore> | ((state: import("immer").WritableNonArrayDraft<OrderListStore>) => void), shouldReplace?: false, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
    setState(nextStateOrUpdater: OrderListStore | ((state: import("immer").WritableNonArrayDraft<OrderListStore>) => void), shouldReplace: true, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
}>;
export {};
