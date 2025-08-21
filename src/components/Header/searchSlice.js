import {createSlice} from "@reduxjs/toolkit";

export const SearchSlice = createSlice({
    name: "search",
    initialState: {
        name: ""
    },
    reducers: {
        setSearch: (state, action) => {
            state.name = action.payload;
        }
    }
})

export const {setSearch} = SearchSlice.actions;
export default SearchSlice.reducer;