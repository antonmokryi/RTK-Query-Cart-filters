import React from 'react';
import {useDispatch} from "react-redux";
import {setFilterCategory} from "./FIlterCategory.js";

const FilterBlock = () => {
    const dispatch = useDispatch();
    const handleChangeCategory = (e) =>{
        dispatch(setFilterCategory(e.target.value));
    }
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
                <select className="filter-select">
                    <option>За замовчуванням</option>
                    <option>За ціною ↑</option>
                    <option>За ціною ↓</option>
                    <option>За популярністю</option>
                </select>
            </div>
        </div>
    );
};

export default FilterBlock;