import { z } from "zod";
export declare const NAME_MAX_LENGTH = 80;
export declare const MIN_PRICE = 0;
export declare const MIN_STOCK = 0;
export declare const PRICE_DECIMALS = 2;
export declare const productSchema: z.ZodObject<{
    categoryId: z.ZodString;
    name: z.ZodString;
    price: z.ZodNumber;
    status: z.ZodEnum<{
        active: "active";
        archived: "archived";
    }>;
    stock: z.ZodNumber;
}, z.core.$strip>;
export type ProductForm = z.infer<typeof productSchema>;
export declare const PRODUCT_FORM_DEFAULTS: ProductForm;
/** Product create/edit form; error messages are i18n keys translated by the fields. */
export declare const useProductModel: (defaultValues?: ProductForm) => import("react-hook-form").UseFormReturn<{
    categoryId: string;
    name: string;
    price: number;
    status: "active" | "archived";
    stock: number;
}, any, {
    categoryId: string;
    name: string;
    price: number;
    status: "active" | "archived";
    stock: number;
}>;
