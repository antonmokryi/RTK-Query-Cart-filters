import React from 'react';
import {useGetProductsQuery} from "../../services/apiProducts.js";
import Product from "./Product/Product.jsx";
import {useSelector} from "react-redux";

const Products = () => {
    const {data, isLoading, error} = useGetProductsQuery()
    const activeFilterCategory = useSelector(state => state.filterCategory.activeFilter)
    const filterProduct = activeFilterCategory === "Усі категорії" ? data : data.filter((item) => item.category === activeFilterCategory);

    if(isLoading) return <div>Loading...</div>
    if(error) return <div>Error: {error.message}</div>;
    return (
        <ul className="product-grid">
            {data &&(filterProduct.map((product) => (
                <li key={product.id}>
                    <Product product={product} />
                </li>
            )))}
        </ul>
    );
};

export default Products;