import React from 'react';
import {useGetProductsQuery} from "../../services/apiProducts.js";
import Product from "./Product/Product.jsx";
import {useSelector} from "react-redux";
import {switchSort} from "../FilterBlock/SortOptions/switchSort.js";

const Products = () => {
    const {data, isLoading, error} = useGetProductsQuery()
    const activeFilterCategory = useSelector(state => state.filterCategory.activeFilter)
    const searching = useSelector(state => state.search.name)
    const sortBy = useSelector(state => state.sort.name)

    if (isLoading) return <div>Loading...</div>
    if (error) return <div>Error: {error.message}</div>;
    if (!data) return <div>Помилка Товару не знайдено</div>;
    const processedProducts = data
        .filter(data => {
            if (activeFilterCategory === "Усі категорії") {
                return true
            }
            return data.category === activeFilterCategory
        })
        .filter(data => {
            return data.name.toLowerCase().includes(searching.toLowerCase())
        })

    return (
        <ul className="product-grid">
            {processedProducts.length > 0 ? (
                switchSort(data, sortBy).map((product) => (
                    <li key={product.id}>
                        <Product product={product}/>
                    </li>
                ))
            )
                : <div>Товару з такою назвою не існує</div>
            }
        </ul>
    );
};

export default Products;