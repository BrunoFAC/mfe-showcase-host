import type { AppScreen } from "shared/types";
type OrdersModule = {
    home: AppScreen;
    orderCreate: AppScreen;
    orderDetail: AppScreen;
};
/** Orders routes with the lowest role allowed on each (§12.5); the host enforces `minRole`. */
export declare const ordersModule: OrdersModule;
export {};
