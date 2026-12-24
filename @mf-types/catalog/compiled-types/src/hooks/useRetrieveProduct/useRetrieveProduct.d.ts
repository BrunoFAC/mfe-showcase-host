import type { RetrieveProductInputDto } from "@apiClient";
import type { ResponseMessage } from "shared/types";
export declare const RETRIEVE_PRODUCT_QUERY_KEY = "retrieveProduct";
/**
 * One product; no request until the product id exists. 404 and 403 are screen-handled (not-found
 * state, redirect home), so they never reach the global error toast.
 */
export declare const useRetrieveProduct: (data?: RetrieveProductInputDto) => import("@tanstack/react-query").UseQueryResult<ResponseMessage<import("@apiClient").ProductDto>, import("shared/fetch").FetchError>;
