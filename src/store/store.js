import { configureStore } from "@reduxjs/toolkit";
import {apiProducts} from "../services/apiProducts.js";
import cartReducer from "../components/Cart/cartSlice.js";
import filterCategoryReducer from "../components/FilterBlock/FIlterCategory.js";

export const store = configureStore({
    reducer: {
        [apiProducts.reducerPath]: apiProducts.reducer,
        cart: cartReducer,
        filterCategory: filterCategoryReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(apiProducts.middleware),
});
