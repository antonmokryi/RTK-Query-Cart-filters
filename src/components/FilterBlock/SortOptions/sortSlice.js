import {createSlice} from "@reduxjs/toolkit";

export const sortSlice = createSlice({
    name: "sort",
    initialState: {
        name: "За замовчуванням"
    },
    reducers: {
        setSort: (state, action) => {
            state.name = action.payload;
            console.log(action.payload);
        }

    }
})

export const {setSort} = sortSlice.actions;
export default sortSlice.reducer;