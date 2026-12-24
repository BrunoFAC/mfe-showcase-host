import type { OrderStatus } from "@apiClient";
/** Order detail (O2, O4): the order, its timeline and the status changes the role may make. */
export declare const useOrderDetailHelper: () => {
    isUpdating: boolean;
    isValidId: boolean;
    nextStatuses: readonly OrderStatus[];
    onBack: () => undefined;
    onChangeStatus: (status: OrderStatus) => undefined;
    onOpenProduct: () => void;
    order: import("./orderDetail.types").OrderDetail | undefined;
    orderQuery: import("@tanstack/react-query").UseQueryResult<import("../../../@mf-types/shared/types").ResponseMessage<import("@apiClient").OrderDto>, import("../../../@mf-types/shared/fetch").FetchError>;
};
