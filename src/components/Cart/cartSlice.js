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
            console.log(action.payload);
            state.items.push(action.payload);
            state.result += action.payload.price
        },
        removeFromCart: (state, action) => {
            console.log(action.payload);
            state.result -= action.payload.sumQuantity
            state.items = state.items.filter(item=>item.id !== action.payload.id);
        },
        toggleCart: (state) => {
            state.isActive = !state.isActive;
        },
        addQuantity: (state, action) => {
            const item = state.items.find(item => item.id === action.payload);
            if(item){
                item.quantity += 1
                item.sumQuantity = item.quantity * item.price
                state.result += item.sumQuantity
            }
        },
        removeQuantity: (state, action) => {
            const item = state.items.find(item => item.id === action.payload);
            if(item.quantity > 1){
                item.quantity--
                item.sumQuantity -= item.price
                state.result -= item.sumQuantity
            }else {item.quantity = 1}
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