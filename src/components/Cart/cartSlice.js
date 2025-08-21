import {createSlice} from "@reduxjs/toolkit";

const initialState = {
    items: [],
    isActive: false,
    delivery: 500,
    quantityProduct: 0,
    result: 0
}

export const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const existingItem = state.items.find(item => item.id === action.payload.id);
            if (existingItem) {
                existingItem.quantity++;
                existingItem.sumQuantity = existingItem.quantity * existingItem.price;
            } else {
                state.items.push({ ...action.payload, quantity: 1, sumQuantity: action.payload.price });
            }
            state.result = state.items.reduce((acc, item) => acc + item.sumQuantity, 0);
        },
        removeFromCart: (state, action) => {
            state.items = state.items.filter(item => item.id !== action.payload.id);
            state.result = state.items.reduce((acc, item) => acc + item.sumQuantity, 0);
        },
        toggleCart: (state) => {
            state.isActive = !state.isActive;
        },
        addQuantity: (state, action) => {
            const item = state.items.find(item => item.id === action.payload);
            if (item) {
                item.quantity++;
                item.sumQuantity = item.quantity * item.price;
                state.result = state.items.reduce((acc, item) => acc + item.sumQuantity, 0);
            }
        },
        removeQuantity: (state, action) => {
            const item = state.items.find(item => item.id === action.payload);
            if (item && item.quantity > 1) {
                item.quantity--;
                item.sumQuantity = item.quantity * item.price;
                state.result = state.items.reduce((acc, item) => acc + item.sumQuantity, 0);
            }
        },
        countResult: (state)=>{
            state.items.map((item)=>{
                state.result += item.sumQuantity
            })
            return state.result
        }
    }
})

export const { addToCart , removeFromCart, toggleCart, addQuantity, removeQuantity, countResult} = cartSlice.actions;
export default cartSlice.reducer;