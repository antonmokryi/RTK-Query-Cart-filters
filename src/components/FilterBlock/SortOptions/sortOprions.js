import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";

export const sortOptions = createApi({
    reducerPath: "apiSortOptions",
    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:9000"
    }),
    endpoints: (builder) => ({
        getOptions: builder.query({
            query: () => "/sortOptions",
        })
    })
})
export const {useGetOptionsQuery} = sortOptions