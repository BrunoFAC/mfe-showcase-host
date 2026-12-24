import { type OrderDto, type RetrieveOrderInputDto } from "@apiClient";
import type { ResponseMessage } from "shared/types";
export declare const RETRIEVE_ORDER_QUERY_KEY = "retrieveOrder";
/**
 * One order; no request until the order id exists. 404 (missing or not the user's) and 403 are
 * screen-handled (not-found state, redirect home), so they never reach the global error toast.
 */
export declare const useRetrieveOrder: (data?: RetrieveOrderInputDto) => import("@tanstack/react-query").UseQueryResult<ResponseMessage<OrderDto>, import("shared/fetch").FetchError>;
