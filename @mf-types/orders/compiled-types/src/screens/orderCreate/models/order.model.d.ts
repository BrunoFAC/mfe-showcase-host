import { z } from "zod";
export declare const CUSTOMER_NAME_MAX_LENGTH = 80;
export declare const MIN_QUANTITY = 1;
export declare const MAX_QUANTITY = 99;
export declare const orderSchema: z.ZodObject<{
    customerName: z.ZodString;
    quantity: z.ZodNumber;
}, z.core.$strip>;
export type OrderForm = z.infer<typeof orderSchema>;
export declare const ORDER_FORM_DEFAULTS: OrderForm;
/** New order form (O3); error messages are i18n keys translated by the fields. */
export declare const useOrderModel: (defaultValues?: OrderForm) => import("react-hook-form").UseFormReturn<{
    customerName: string;
    quantity: number;
}, any, {
    customerName: string;
    quantity: number;
}>;
