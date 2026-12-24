import { type OrderForm } from "../models/order.model";
export type OrderFormBlockProps = {
    isSubmitting: boolean;
    onCancel: () => void;
    /** Creates and navigates; a rejection keeps the user on the form (the error toast explains). */
    onSubmit: (values: OrderForm) => Promise<void>;
};
/** Customer and quantity of a new order (O3); guards unsaved changes. */
export declare function OrderFormBlock({ isSubmitting, onCancel, onSubmit }: OrderFormBlockProps): import("react").JSX.Element;
