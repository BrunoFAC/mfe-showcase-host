export type ProductActionsBlockProps = {
    canDelete: boolean;
    canEdit: boolean;
    hasProduct: boolean;
    isDeleting: boolean;
    onBack: () => void;
    onCreateOrder: () => void;
    onDelete: () => void;
    onEdit: () => void;
};
/** Detail actions; actions the role cannot perform are hidden, not disabled (§12.5). */
export declare function ProductActionsBlock({ canDelete, canEdit, hasProduct, isDeleting, onBack, onCreateOrder, onDelete, onEdit, }: ProductActionsBlockProps): import("react").JSX.Element;
