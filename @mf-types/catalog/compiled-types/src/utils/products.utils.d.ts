import type { CategoryDto } from "shared/types";
export type SelectOption = {
    label: string;
    value: string;
};
/** Localized category name (from RetrieveApplicationData), or the placeholder when unknown. */
export declare const toCategoryName: (categoryId: string, categories: CategoryDto[]) => string;
/** Categories as select options. */
export declare const toCategoryOptions: (categories: CategoryDto[]) => SelectOption[];
/** Product id from a query parameter: positive integers only. */
export declare const toProductId: (value: string | null) => number | undefined;
