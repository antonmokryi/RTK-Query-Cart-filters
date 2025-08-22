import React from 'react';
import {useDispatch} from "react-redux";
import {setFilterCategory} from "./FIlterCategory.js";
import { useGetOptionsQuery} from "./SortOptions/sortOprions.js";
import SortOptions from "./SortOptions/SortOptions.jsx";
import {setSort} from "./SortOptions/sortSlice.js";

const FilterBlock = () => {
    const dispatch = useDispatch();
    const {data, isLoading, error} = useGetOptionsQuery()
    const handleChangeCategory = (e) => {
        dispatch(setFilterCategory(e.target.value));
    }
    if (isLoading) return <div>Loading...</div>;
    if (error) return <div>Error: {error.message}</div>;
    return (
        <div className="section-header">
            <h2><i className="fas fa-laptop"></i> Каталог товарів</h2>
            <div className="filters">
                <select className="filter-select" onChange={handleChangeCategory}>
                    <option>Усі категорії</option>
                    <option>iPhone</option>
                    <option>MacBook</option>
                    <option>iPad</option>
                    <option>Аксесуари</option>
                </select>
                <select className="filter-select" onChange={(e)=>dispatch(setSort(e.target.value))}>
                    {data && (data.map(item => (
                        <SortOptions key={item.id} item={item}/>
                    )))}
                </select>
            </div>
        </div>
    );
};

export default FilterBlock;