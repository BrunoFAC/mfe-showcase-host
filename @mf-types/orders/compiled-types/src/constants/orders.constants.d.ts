import type { OrderStatus } from "@apiClient";
/** Query parameter carrying the order id (/orders/order-detail?orderId=1001). */
export declare const ORDER_ID_PARAM = "orderId";
/** Query parameter carrying the product id (filter on the list, source of a new order). */
export declare const PRODUCT_ID_PARAM = "productId";
/** Segment of the catalog product detail; orders knows only this string, never catalog code (§14). */
export declare const CATALOG_PRODUCT_DETAIL_PATH = "product-detail";
/** Displayed before an order id ("#1001"). */
export declare const ORDER_NUMBER_PREFIX = "#";
/** i18n keys of the order statuses (orders namespace). */
export declare const ORDER_STATUS_LABEL_KEYS: Record<OrderStatus, string>;
