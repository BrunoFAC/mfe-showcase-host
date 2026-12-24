import type { ProductStatus } from "@apiClient";
export type ProductStatusTagProps = {
    status: ProductStatus;
};
/** Product status as a coloured tag. */
export declare function ProductStatusTag({ status }: ProductStatusTagProps): import("react").JSX.Element;
