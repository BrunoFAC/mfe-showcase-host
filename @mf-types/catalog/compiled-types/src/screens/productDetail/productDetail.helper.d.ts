/** Product detail (C2, C5): the product, role-based actions, delete with confirmation. */
export declare const useProductDetailHelper: () => {
    canDelete: boolean;
    canEdit: boolean;
    isDeleting: boolean;
    isValidId: boolean;
    onBack: () => undefined;
    onCreateOrder: () => undefined;
    onDelete: () => undefined;
    onEdit: () => undefined;
    product: import("./productDetail.types").ProductDetail | undefined;
    productQuery: import("@tanstack/react-query").UseQueryResult<import("../../../@mf-types/shared/types").ResponseMessage<import("../../apiClient").ProductDto>, import("../../../@mf-types/shared/fetch").FetchError>;
};
