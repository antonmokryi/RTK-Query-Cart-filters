import React from 'react';
import {useGetProductsQuery} from "../../services/apiProducts.js";
import Product from "./Product/Product.jsx";

const Products = () => {
    const {data, isLoading, error} = useGetProductsQuery()

    if(isLoading) return <div>Loading...</div>
    if(error) return <div>Error: {error.message}</div>;
    return (
        <ul className="product-grid">
            {data &&(data.map((product) => (
                <li key={product.id}>
                    <Product product={product} />
                </li>
            )))}
        </ul>
    );
};

export default Products;