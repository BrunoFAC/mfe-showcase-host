import type { ProductForm } from "@blocks";
/** Create product (C3): saves, then opens the detail of the new product. */
export declare const useProductCreateHelper: () => {
    categoryOptions: import("@utils").SelectOption[];
    isSubmitting: boolean;
    onCancel: () => undefined;
    onSubmit: (values: ProductForm) => Promise<void>;
};
