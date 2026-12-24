import type { ProductStatus } from "@apiClient";
/** Query parameter carrying the product id (/catalog/product-detail?productId=42). */
export declare const PRODUCT_ID_PARAM = "productId";
/** Segment of the orders create screen; the catalog knows only this string, never orders code (§14). */
export declare const ORDERS_CREATE_PATH = "order-create";
/** i18n keys of the product statuses (catalog namespace). */
export declare const PRODUCT_STATUS_LABEL_KEYS: Record<ProductStatus, string>;
