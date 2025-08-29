import {createSlice, PayloadAction} from "@reduxjs/toolkit";
import {CartItem, CartState} from "@/lib/types";


const initialState: CartState = {
    items: [],
    totalItems: 0,
    totalPrice: 0
};

const loadCartFromStorage = (): CartState => {
    if (typeof window === "undefined") return initialState;

    try {
        const storedCart = localStorage.getItem("persist:root");
        if (storedCart) {
            const parsed = JSON.parse(storedCart);
            const cartState = JSON.parse(parsed.cart);
            return cartState;
        }
    } catch (error) {
        console.error("Failed to load cart from localStorage:", error);
    }
    return initialState;
}

const calculateTotals = (items: CartItem[]) => {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return { totalItems, totalPrice };
}

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart: (state, action: PayloadAction<CartItem>) => {
            const existing = state.items.find((i) => i.id === action.payload.id);
            if (existing) {
                existing.quantity += 1;
            } else {
                state.items.push({
                    ...action.payload,
                    quantity: action.payload.quantity || 1
                });
            }

            const totals = calculateTotals(state.items);
            state.totalItems = totals.totalItems;
            state.totalPrice = totals.totalPrice;
        },
        removeFromCart: (state, action: PayloadAction<number>) => {
            state.items = state.items.filter((i) => i.id !== action.payload);

            const totals = calculateTotals(state.items);
            state.totalItems = totals.totalItems;
            state.totalPrice = totals.totalPrice;
        },
        updateQuantity: (state, action: PayloadAction< { id: number; quantity: number}>) => {
            const item = state.items.find((i) => i.id === action.payload.id);
            if (item) {
                if (action.payload.quantity <= 0) {
                    state.items = state.items.filter(item => item.id !== action.payload.id);
                } else {
                    item.quantity = action.payload.quantity;
                }
            }

            const totals = calculateTotals(state.items);
            state.totalItems = totals.totalItems;
            state.totalPrice = totals.totalPrice;
        },
        clearCart: (state) => {
            state.items = [];
            state.totalItems = 0;
            state.totalPrice = 0;
        },
        incrementQuantity: (state, action: PayloadAction<number>) => {
            const item = state.items.find((item) => item.id === action.payload);
            if (item) {
                item.quantity += 1;
            }

            const totals = calculateTotals(state.items);
            state.totalItems = totals.totalItems;
            state.totalPrice = totals.totalPrice;
        },
        decrementQuantity: (state, action: PayloadAction<number>) => {
            const item = state.items.find((item) => item.id === action.payload);
            if (item && item.quantity > 1) {
                item.quantity -= 1;
            } else if (item) {
                state.items = state.items.filter(i => i.id !== action.payload);
            }

            const totals = calculateTotals(state.items);
            state.totalItems = totals.totalItems;
            state.totalPrice = totals.totalPrice;
        }
    }
});

export const { addToCart, removeFromCart, updateQuantity, clearCart, incrementQuantity, decrementQuantity} = cartSlice.actions;
export default cartSlice.reducer;