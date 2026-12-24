import type { FormEvent } from "react";
/** Product list (C1): stored filters and page, the paginated query, rows and handlers. */
export declare const useProductListHelper: () => {
    canCreate: boolean;
    categoryOptions: import("@utils").SelectOption[];
    filtersModel: import("react-hook-form").UseFormReturn<import("./productList.types").ProductFiltersForm, any, import("./productList.types").ProductFiltersForm>;
    onClearFilters: () => void;
    onCreate: () => undefined;
    onOpenProduct: (productId: number) => undefined;
    onPageChange: (pageNumber: number) => void;
    onSubmitFilters: (event: FormEvent<HTMLFormElement>) => undefined;
    pageNumber: number;
    productsQuery: import("@tanstack/react-query").UseQueryResult<import("../../../@mf-types/shared/types").ResponseMessage<import("../../apiClient").RetrieveProductsOutputDto>, import("../../../@mf-types/shared/fetch").FetchError>;
    rows: import("./productList.types").ProductRow[];
    totalPages: number;
};
