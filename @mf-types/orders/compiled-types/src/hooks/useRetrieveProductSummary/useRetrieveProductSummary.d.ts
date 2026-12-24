import { type ProductSummaryDto, type RetrieveProductSummaryInputDto } from "@apiClient";
import type { ResponseMessage } from "shared/types";
export declare const RETRIEVE_PRODUCT_SUMMARY_QUERY_KEY = "retrieveProductSummary";
/** Product summary for a new order: orders' own call to the catalog API endpoint (O3). */
export declare const useRetrieveProductSummary: (data?: RetrieveProductSummaryInputDto) => import("@tanstack/react-query").UseQueryResult<ResponseMessage<ProductSummaryDto>, import("shared/fetch").FetchError>;
