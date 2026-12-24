import type { RetrieveProductsInputDto, RetrieveProductsOutputDto } from "@apiClient";
import type { ResponseMessage } from "shared/types";
export declare const RETRIEVE_PRODUCTS_QUERY_KEY = "retrieveProducts";
/** Paginated, filtered product list; keeps the previous page on screen while the next one loads. */
export declare const useRetrieveProducts: (data: RetrieveProductsInputDto) => import("@tanstack/react-query").UseQueryResult<ResponseMessage<RetrieveProductsOutputDto>, import("shared/fetch").FetchError>;
