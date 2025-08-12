import React from 'react';
import {useGetProductsQuery} from "../../services/apiProducts.js";

const Products = () => {
    const {data, isLoading, error} = useGetProductsQuery()

    if(isLoading) return <div>Loading...</div>
    if(error) return <div>Error: {error.message}</div>;
    return (
        <ul>
            {data &&(data.map((product) => (
                <li key={product.id}>{product.name}</li>
            )))}
        </ul>
    );
};

export default Products;