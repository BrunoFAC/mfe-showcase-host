import type { Pagination } from "shared/types";
/** RPC operations owned by the catalog remote (§18.1). */
export declare const CATALOG_OPERATIONS: {
    readonly createProduct: "CreateProduct";
    readonly deleteProduct: "DeleteProduct";
    readonly retrieveProduct: "RetrieveProduct";
    readonly retrieveProducts: "RetrieveProducts";
    readonly updateProduct: "UpdateProduct";
};
export declare const PRODUCT_STATUS: {
    readonly active: "active";
    readonly archived: "archived";
};
export type ProductStatus = (typeof PRODUCT_STATUS)[keyof typeof PRODUCT_STATUS];
export declare const isProductStatus: (value: unknown) => value is ProductStatus;
export type ProductDto = {
    categoryId: string;
    id: number;
    name: string | null;
    price: number | null;
    status: ProductStatus;
    stock: number | null;
    updatedAt: string;
};
export type ProductInputDto = {
    categoryId: string;
    name: string;
    price: number;
    status: ProductStatus;
    stock: number;
};
export type RetrieveProductsInputDto = {
    categoryId?: string;
    pagination: Pick<Pagination, "pageNumber" | "pageSize">;
    search?: string;
    status?: ProductStatus;
};
export type RetrieveProductsOutputDto = {
    items: ProductDto[];
    pagination: Pagination;
};
export type RetrieveProductInputDto = {
    productId?: number;
};
export type RetrieveProductOutputDto = ProductDto;
export type CreateProductInputDto = ProductInputDto;
export type CreateProductOutputDto = ProductDto;
export type UpdateProductInputDto = {
    productId: number;
} & ProductInputDto;
export type UpdateProductOutputDto = ProductDto;
export type DeleteProductInputDto = {
    productId: number;
};
export type DeleteProductOutputDto = {
    deleted: true;
};
