import type { SelectOption } from "@utils";
import { type ProductForm } from "./product.model";
export type ProductFormBlockProps = {
    categories: SelectOption[];
    defaultValues?: ProductForm;
    isSubmitting: boolean;
    onCancel: () => void;
    /** Saves and navigates; a rejection keeps the user on the form (the error toast explains). */
    onSubmit: (values: ProductForm) => Promise<void>;
};
/** Product create/edit form (shared by both screens); guards unsaved changes (C4). */
export declare function ProductFormBlock({ categories, defaultValues, isSubmitting, onCancel, onSubmit, }: ProductFormBlockProps): import("react").JSX.Element;
