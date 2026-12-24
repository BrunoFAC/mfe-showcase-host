import type { ProductFiltersForm } from "../productList.types";
export declare const EMPTY_FILTERS_FORM: ProductFiltersForm;
/** Product list filters form (no validation: every field is optional). */
export declare const useProductFiltersModel: (defaultValues?: ProductFiltersForm) => import("react-hook-form").UseFormReturn<ProductFiltersForm, any, ProductFiltersForm>;
