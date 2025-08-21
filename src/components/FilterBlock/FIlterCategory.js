import {createSlice} from "@reduxjs/toolkit";

const initialState = {
    activeFilter: "Усі категорії"
}

export const filterCategorySlice = createSlice({
    name: "filterCategory",
    initialState,
    reducers: {
        setFilterCategory: (state, action) => {
            state.activeFilter = action.payload
        }
    }
})

export const { setFilterCategory } = filterCategorySlice.actions;
export default filterCategorySlice.reducer;