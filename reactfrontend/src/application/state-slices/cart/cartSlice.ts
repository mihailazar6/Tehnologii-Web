import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CartItem, CartState } from "./cartSlice.types";

const cartKey = "cart";

const loadInitialCart = (): CartState => {
    try {
        const raw = localStorage.getItem(cartKey);
        if (!raw) return { items: [] };
        const parsed = JSON.parse(raw) as CartState;
        if (!parsed || !Array.isArray(parsed.items)) return { items: [] };
        return parsed;
    } catch {
        return { items: [] };
    }
};

const persist = (state: CartState) => {
    try {
        localStorage.setItem(cartKey, JSON.stringify(state));
    } catch {
        /* ignore */
    }
};

export const cartSlice = createSlice({
    name: "cart",
    initialState: loadInitialCart(),
    reducers: {
        addToCart: (state, action: PayloadAction<CartItem>) => {
            const incoming = action.payload;
            const existing = state.items.find(i => i.key === incoming.key);
            if (existing) {
                existing.quantity += incoming.quantity;
            } else {
                state.items.push(incoming);
            }
            persist(state);
        },
        updateQuantity: (state, action: PayloadAction<{ key: string; quantity: number }>) => {
            const item = state.items.find(i => i.key === action.payload.key);
            if (item) {
                item.quantity = Math.max(1, action.payload.quantity);
            }
            persist(state);
        },
        removeFromCart: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter(i => i.key !== action.payload);
            persist(state);
        },
        clearCart: (state) => {
            state.items = [];
            persist(state);
        }
    }
});

export const { addToCart, updateQuantity, removeFromCart, clearCart } = cartSlice.actions;
export const cartReducer = cartSlice.reducer;
