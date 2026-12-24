import type { SelectOption } from "@utils";
import type { FormEvent } from "react";
import { type UseFormReturn } from "react-hook-form";
import type { ProductFiltersForm } from "../productList.types";
export type ProductFiltersBlockProps = {
    categoryOptions: SelectOption[];
    model: UseFormReturn<ProductFiltersForm>;
    onClear: () => void;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};
/** Search, category and status filters of the product list. */
export declare function ProductFiltersBlock({ categoryOptions, model, onClear, onSubmit, }: ProductFiltersBlockProps): import("react").JSX.Element;
