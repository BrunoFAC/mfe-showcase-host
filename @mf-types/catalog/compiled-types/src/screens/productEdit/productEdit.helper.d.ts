import { type ProductForm } from "@blocks";
/** Edit product (C4): prefilled form, save updates the cache from the response, then the detail. */
export declare const useProductEditHelper: () => {
    categoryOptions: import("@utils").SelectOption[];
    defaultValues: {
        categoryId: string;
        name: string;
        price: number;
        status: "active" | "archived";
        stock: number;
    } | undefined;
    isSubmitting: boolean;
    isValidId: boolean;
    onCancel: () => undefined;
    onSubmit: (values: ProductForm) => Promise<void>;
    productId: number | undefined;
    productQuery: import("@tanstack/react-query").UseQueryResult<import("../../../@mf-types/shared/types").ResponseMessage<import("../../apiClient").ProductDto>, import("../../../@mf-types/shared/fetch").FetchError>;
};
