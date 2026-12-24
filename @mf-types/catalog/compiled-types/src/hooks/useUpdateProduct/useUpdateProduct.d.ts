import type { UpdateProductInputDto, UpdateProductOutputDto } from "@apiClient";
import type { ResponseMessage } from "shared/types";
export declare const UPDATE_PRODUCT_KEY = "updateProduct";
type UpdateProductResponse = ResponseMessage<UpdateProductOutputDto>;
/**
 * Saves a product optimistically: the detail and any cached list page show the edited fields while the
 * request runs, and roll back if it fails. Once it settles, the detail takes the response and both are
 * invalidated. The success toast waits for the response.
 */
export declare function useUpdateProduct(): {
    mutateAsync: (input: UpdateProductInputDto) => Promise<UpdateProductResponse>;
    data: undefined;
    variables: undefined;
    error: null;
    isError: false;
    isIdle: true;
    isPending: false;
    isSuccess: false;
    status: "idle";
    mutate: import("@tanstack/react-query").UseMutateFunction<UpdateProductResponse, import("shared/fetch").FetchError, UpdateProductInputDto, unknown>;
    reset: () => void;
    context: unknown;
    failureCount: number;
    failureReason: import("shared/fetch").FetchError | null;
    isPaused: boolean;
    submittedAt: number;
} | {
    mutateAsync: (input: UpdateProductInputDto) => Promise<UpdateProductResponse>;
    data: undefined;
    variables: UpdateProductInputDto;
    error: null;
    isError: false;
    isIdle: false;
    isPending: true;
    isSuccess: false;
    status: "pending";
    mutate: import("@tanstack/react-query").UseMutateFunction<UpdateProductResponse, import("shared/fetch").FetchError, UpdateProductInputDto, unknown>;
    reset: () => void;
    context: unknown;
    failureCount: number;
    failureReason: import("shared/fetch").FetchError | null;
    isPaused: boolean;
    submittedAt: number;
} | {
    mutateAsync: (input: UpdateProductInputDto) => Promise<UpdateProductResponse>;
    data: undefined;
    error: import("shared/fetch").FetchError;
    variables: UpdateProductInputDto;
    isError: true;
    isIdle: false;
    isPending: false;
    isSuccess: false;
    status: "error";
    mutate: import("@tanstack/react-query").UseMutateFunction<UpdateProductResponse, import("shared/fetch").FetchError, UpdateProductInputDto, unknown>;
    reset: () => void;
    context: unknown;
    failureCount: number;
    failureReason: import("shared/fetch").FetchError | null;
    isPaused: boolean;
    submittedAt: number;
} | {
    mutateAsync: (input: UpdateProductInputDto) => Promise<UpdateProductResponse>;
    data: UpdateProductResponse;
    error: null;
    variables: UpdateProductInputDto;
    isError: false;
    isIdle: false;
    isPending: false;
    isSuccess: true;
    status: "success";
    mutate: import("@tanstack/react-query").UseMutateFunction<UpdateProductResponse, import("shared/fetch").FetchError, UpdateProductInputDto, unknown>;
    reset: () => void;
    context: unknown;
    failureCount: number;
    failureReason: import("shared/fetch").FetchError | null;
    isPaused: boolean;
    submittedAt: number;
};
export {};
