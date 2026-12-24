import { type ProductDto, type RetrieveProductsInputDto } from "@apiClient";
import type { ProductListFilters } from "@store";
import type { CategoryDto, Pagination } from "shared/types";
import type { ProductFiltersForm, ProductRow } from "./productList.types";
/** Maps a product from the service into a table row, already formatted for display. */
export declare const toProductRow: (product: ProductDto, categories: CategoryDto[]) => ProductRow;
/** RetrieveProducts input: only the filters that are set, plus the page. */
export declare const toRetrieveProductsInput: ({ categoryId, search, status }: ProductListFilters, pageNumber: number) => RetrieveProductsInputDto;
/** Number of pages for the pagination control. */
export declare const toTotalPages: ({ pageSize, totalItems }: Pagination) => number;
/** Stored filters → filter form values. */
export declare const toFiltersForm: (filters: ProductListFilters) => ProductFiltersForm;
/** Filter form values → stored filters (trimmed search, known statuses only). */
export declare const toProductListFilters: ({ categoryId, search, status, }: ProductFiltersForm) => ProductListFilters;
