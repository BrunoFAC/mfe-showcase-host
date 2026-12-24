import type { ProductDto } from "@apiClient";
import { type ProductForm } from "./product.model";
/** Prefills the edit form; missing values fall back to the create defaults. */
export declare const toProductForm: (product: ProductDto) => ProductForm;
