import type { ProductDto } from "@apiClient";
import type { CategoryDto } from "shared/types";
import type { ProductDetail } from "./productDetail.types";
/** Maps a product from the service into the detail view, already formatted for display. */
export declare const toProductDetail: (product: ProductDto, categories: CategoryDto[]) => ProductDetail;
