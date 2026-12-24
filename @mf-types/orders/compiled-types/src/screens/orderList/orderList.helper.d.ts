/** Order list (O1): stored status filter and page, optional ?productId= filter, rows and handlers. */
export declare const useOrderListHelper: () => {
    onClearProduct: () => undefined;
    onOpenOrder: (orderId: number) => undefined;
    onPageChange: (pageNumber: number) => void;
    onStatusChange: (value: string | null) => void;
    ordersQuery: import("@tanstack/react-query").UseQueryResult<import("../../../@mf-types/shared/types").ResponseMessage<import("@apiClient").RetrieveOrdersOutputDto>, import("../../../@mf-types/shared/fetch").FetchError>;
    pageNumber: number;
    productId: number | undefined;
    rows: import("./orderList.types").OrderRow[];
    status: import("@apiClient").OrderStatus | null;
    totalPages: number;
};
