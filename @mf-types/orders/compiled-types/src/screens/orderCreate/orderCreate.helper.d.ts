import type { OrderForm } from "./models/order.model";
/** Create order (O3): product summary from the catalog API, then the new order's detail. */
export declare const useOrderCreateHelper: () => {
    isSubmitting: boolean;
    onCancel: () => undefined;
    onGoToCatalog: () => undefined;
    onSubmit: (values: OrderForm) => Promise<void>;
    product: import("./orderCreate.mapper").ProductSummary | undefined;
    productId: number | undefined;
    productQuery: import("@tanstack/react-query").UseQueryResult<import("../../../@mf-types/shared/types").ResponseMessage<import("../../apiClient").ProductSummaryDto>, import("../../../@mf-types/shared/fetch").FetchError>;
};
