/**
 * Route segments used INSIDE the orders remote. They must NOT start with "/".
 * Empty string = the remote home, mounted at the boundary.
 */
export declare const Paths: {
    readonly home: "";
    readonly orderCreate: "order-create";
    readonly orderDetail: "order-detail";
};
export type OrdersPath = (typeof Paths)[keyof typeof Paths];
/**
 * Prefixes a remote-local segment with the orders boundary.
 * Used by the menu and by links into orders from other apps.
 */
export declare const toOrdersPath: (path: OrdersPath) => string;
/** Screens that keep "Orders" highlighted in the lateral menu. */
export declare const RELATED_PATHS_ORDERS: readonly OrdersPath[];
