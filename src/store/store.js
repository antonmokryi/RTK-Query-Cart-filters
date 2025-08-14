import { configureStore } from "@reduxjs/toolkit";
import {apiProducts} from "../services/apiProducts.js";
import cartReducer from "../components/Cart/cartSlice.js";

export const store = configureStore({
    reducer: {
        [apiProducts.reducerPath]: apiProducts.reducer,
        cart: cartReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(apiProducts.middleware),
});
