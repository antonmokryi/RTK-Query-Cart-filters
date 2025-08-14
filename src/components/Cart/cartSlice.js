import {createSlice} from "@reduxjs/toolkit";

const initialState = {
    items: [],
    isActive: false
}

export const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addCart: (state, action) => {
            state.items.push(action.payload);
        },
        removeCart: (state, action) => {
            state.items.filter(item=>item.id !== action.payload);
        },
        toggleCart: (state) => {
            state.isActive = !state.isActive;
        }
    }
})

export const { addCart , removeCart, toggleCart} = cartSlice.actions;
export default cartSlice.reducer;