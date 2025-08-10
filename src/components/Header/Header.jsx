import React from 'react';

const Header = () => {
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
                            <input type="text" placeholder="Пошук товарів..."/>
                        </div>
                        <div className="cart-icon">
                            <i className="fas fa-shopping-cart"></i>
                            <span className="cart-count">3</span>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;