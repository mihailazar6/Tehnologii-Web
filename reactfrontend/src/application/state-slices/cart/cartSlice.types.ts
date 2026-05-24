export type CartItemKind = "preDesigned" | "custom";

export type CartItem = {
    key: string;
    kind: CartItemKind;
    preDesignedCapId?: string;
    customCapId?: string;
    name: string;
    imagePath?: string;
    unitPrice: number;
    quantity: number;
};

export type CartState = {
    items: CartItem[];
};
