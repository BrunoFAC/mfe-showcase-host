import type { ProductDto, ProductInputDto, RetrieveProductsInputDto, RetrieveProductsOutputDto } from "@apiClient";
/** In-memory products table of the catalog mock API. */
export declare const catalogDb: {
    create: (input: ProductInputDto) => ProductDto;
    find: (productId: number) => {
        categoryId: string;
        id: number;
        name: string | null;
        price: number | null;
        status: import("@apiClient").ProductStatus;
        stock: number | null;
        updatedAt: string;
    } | undefined;
    list: ({ pagination, ...filters }: RetrieveProductsInputDto) => RetrieveProductsOutputDto;
    remove: (productId: number) => boolean;
    reset: () => void;
    update: (productId: number, input: ProductInputDto) => ProductDto | undefined;
};
