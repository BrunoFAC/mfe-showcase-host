import { type OrderDto, type UpdateOrderStatusInputDto } from "@apiClient";
import type { ResponseMessage } from "shared/types";
export declare const UPDATE_ORDER_STATUS_KEY = "updateOrderStatus";
type OrderResponse = ResponseMessage<OrderDto>;
/**
 * Changes an order's status (O4) optimistically: the detail and any cached list page show the new
 * status while the request runs, and roll back if it fails. Once it settles, the detail takes the
 * response (with its new history entry) and both are invalidated. The success toast waits for the response.
 */
export declare function useUpdateOrderStatus(): {
    mutateAsync: (input: UpdateOrderStatusInputDto) => Promise<OrderResponse>;
    data: undefined;
    variables: undefined;
    error: null;
    isError: false;
    isIdle: true;
    isPending: false;
    isSuccess: false;
    status: "idle";
    mutate: import("@tanstack/react-query").UseMutateFunction<OrderResponse, import("shared/fetch").FetchError, UpdateOrderStatusInputDto, unknown>;
    reset: () => void;
    context: unknown;
    failureCount: number;
    failureReason: import("shared/fetch").FetchError | null;
    isPaused: boolean;
    submittedAt: number;
} | {
    mutateAsync: (input: UpdateOrderStatusInputDto) => Promise<OrderResponse>;
    data: undefined;
    variables: UpdateOrderStatusInputDto;
    error: null;
    isError: false;
    isIdle: false;
    isPending: true;
    isSuccess: false;
    status: "pending";
    mutate: import("@tanstack/react-query").UseMutateFunction<OrderResponse, import("shared/fetch").FetchError, UpdateOrderStatusInputDto, unknown>;
    reset: () => void;
    context: unknown;
    failureCount: number;
    failureReason: import("shared/fetch").FetchError | null;
    isPaused: boolean;
    submittedAt: number;
} | {
    mutateAsync: (input: UpdateOrderStatusInputDto) => Promise<OrderResponse>;
    data: undefined;
    error: import("shared/fetch").FetchError;
    variables: UpdateOrderStatusInputDto;
    isError: true;
    isIdle: false;
    isPending: false;
    isSuccess: false;
    status: "error";
    mutate: import("@tanstack/react-query").UseMutateFunction<OrderResponse, import("shared/fetch").FetchError, UpdateOrderStatusInputDto, unknown>;
    reset: () => void;
    context: unknown;
    failureCount: number;
    failureReason: import("shared/fetch").FetchError | null;
    isPaused: boolean;
    submittedAt: number;
} | {
    mutateAsync: (input: UpdateOrderStatusInputDto) => Promise<OrderResponse>;
    data: OrderResponse;
    error: null;
    variables: UpdateOrderStatusInputDto;
    isError: false;
    isIdle: false;
    isPending: false;
    isSuccess: true;
    status: "success";
    mutate: import("@tanstack/react-query").UseMutateFunction<OrderResponse, import("shared/fetch").FetchError, UpdateOrderStatusInputDto, unknown>;
    reset: () => void;
    context: unknown;
    failureCount: number;
    failureReason: import("shared/fetch").FetchError | null;
    isPaused: boolean;
    submittedAt: number;
};
export {};
