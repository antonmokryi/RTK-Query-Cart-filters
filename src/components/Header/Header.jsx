import React from 'react';
import {useDispatch, useSelector} from "react-redux";
import {toggleCart} from "../Cart/cartSlice.js";
import {setSearch} from "./searchSlice.js";

const Header = () => {
    const cart = useSelector((state) => state.cart);
    const dispatch = useDispatch();

    return (
        <header className="header">
            <div className="container">
                <div className="header-content">
                    <div className="logo">
                        <i className="fas fa-shopping-bag"></i>
                        <h1>TechStore</h1>
                    </div>
                    <div className="header-actions">
                        <div className="search-bar">
                            <i className="fas fa-search"></i>
                            <input type="text" placeholder="Пошук товарів..." onChange={(e) => dispatch(setSearch(e.target.value))} />
                        </div>
                        <button onClick={()=>dispatch(toggleCart())} className="cart-icon">
                            <i className="fas fa-shopping-cart"></i>
                            <span className="cart-count">{cart.items.length}</span>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;