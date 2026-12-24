import { type RetrieveOrdersInputDto, type RetrieveOrdersOutputDto } from "@apiClient";
import type { ResponseMessage } from "shared/types";
export declare const RETRIEVE_ORDERS_QUERY_KEY = "retrieveOrders";
/** Paginated orders, optionally filtered by status and product. */
export declare const useRetrieveOrders: (data: RetrieveOrdersInputDto) => import("@tanstack/react-query").UseQueryResult<ResponseMessage<RetrieveOrdersOutputDto>, import("shared/fetch").FetchError>;
