import React from 'react';

const Cart = () => {
    return (
        <section className="cart">
            <div className="cart-header">
                <h2><i className="fas fa-shopping-cart"></i> Кошик</h2>
                <div className="cart-stats">
                    <span className="items-count">3 товари</span>
                </div>
            </div>
            <div className="cart-content">
                <div className="cart-items">
                    <div className="cart-item">
                        <img
                            src="https://fopi.ua/images/Y2F0YWxvZy9Qcm9kdWN0L0FwcGxlINGC0LXRhdC90ZbQutCwL2lQaG9uZS9pUGhvbmUgMTUgUHJvL0JsdWUgVGl0YW5pdW0vMS5wbmc6MTAwMDoxMDAw.webp"
                            alt="iPhone 15"/>
                        <div className="item-details">
                            <h4>iPhone 15</h4>
                            <p className="item-price">99 990 ₴</p>
                        </div>
                        <div className="item-quantity">
                            <form method="post" action="#" className="quantity-form">
                                <input type="hidden" name="product_id" value="1"/>
                                <input type="hidden" name="action" value="decrease"/>
                                <button type="submit" className="btn-quantity">-</button>
                            </form>
                            <span className="quantity">1</span>
                            <form method="post" action="#" className="quantity-form">
                                <input type="hidden" name="product_id" value="1"/>
                                <input type="hidden" name="action" value="increase"/>
                                <button type="submit" className="btn-quantity">+</button>
                            </form>
                        </div>
                        <div className="item-total">99 990 ₴</div>
                        <form method="post" action="#" className="remove-form">
                            <input type="hidden" name="product_id" value="1"/>
                            <input type="hidden" name="action" value="remove"/>
                            <button type="submit" className="btn-remove">✕</button>
                        </form>
                    </div>

                    <div className="cart-item">
                        <img
                            src="https://fopi.ua/images/Y2F0YWxvZy9Qcm9kdWN0L0FwcGxlINGC0LXRhdC90ZbQutCwL0FwcGxlIEFpclBvZHMvQWlyUG9kcyBQcm8gMiB0eXBlQy9NVEpWMy5qcGVnOjEwMDA6MTAwMA.webp"
                            alt="AirPods Pro"/>
                        <div className="item-details">
                            <h4>AirPods Pro</h4>
                            <p className="item-price">24 990 ₴</p>
                        </div>
                        <div className="item-quantity">
                            <form method="post" action="#" className="quantity-form">
                                <input type="hidden" name="product_id" value="3"/>
                                <input type="hidden" name="action" value="decrease"/>
                                <button type="submit" className="btn-quantity">-</button>
                            </form>
                            <span className="quantity">2</span>
                            <form method="post" action="#" className="quantity-form">
                                <input type="hidden" name="product_id" value="3"/>
                                <input type="hidden" name="action" value="increase"/>
                                <button type="submit" className="btn-quantity">+</button>
                            </form>
                        </div>
                        <div className="item-total">49 980 ₴</div>
                        <form method="post" action="#" className="remove-form">
                            <input type="hidden" name="product_id" value="3"/>
                            <input type="hidden" name="action" value="remove"/>
                            <button type="submit" className="btn-remove">✕</button>
                        </form>
                    </div>
                </div>

                <div className="cart-summary">
                    <div className="summary-row">
                        <span>Товари (3 шт.):</span>
                        <span>149 970 ₴</span>
                    </div>
                    <div className="summary-row">
                        <span>Доставка:</span>
                        <span>500 ₴</span>
                    </div>
                    <div className="summary-row total">
                        <span>Разом:</span>
                        <span>150 470 ₴</span>
                    </div>
                    <form method="post" action="#" className="checkout-form">
                        <button type="submit" className="btn btn-checkout">Оформити замовлення</button>
                    </form>
                </div>
            </div>

            <div className="empty-cart" style={{ display: "none"}}>
                <p>Ваш кошик порожній</p>
                <p>Додайте товари з каталогу вище</p>
            </div>
        </section>
    );
};

export default Cart;