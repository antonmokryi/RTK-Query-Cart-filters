import React from 'react';
import {useSelector} from "react-redux";
import CartItem from "./CartItem/CartItem.jsx";

const Cart = () => {
    const cart = useSelector(state => state.cart);
    // cart.result = useSelector(state => state.cart.items.reduce((acc, item) => {
    //     return acc + item.sumQuantity
    // }));
    return (
        <section className="cart">
            <div className="cart-header">
                <h2><i className="fas fa-shopping-cart"></i> Кошик</h2>
                <div className="cart-stats">
                    <span className="items-count">{cart.items.length} товари</span>
                </div>
            </div>
            <div className="cart-content">
                <ul className="cart-items">
                    {cart.items
                        ? cart.items.map((item) => (<CartItem key={item.id} item={item} />))
                        : <div className="empty-cart" style={{ display: "none"}}>
                            <p>Ваш кошик порожній</p>
                            <p>Додайте товари з каталогу вище</p>
                        </div>
                    }
                </ul>
                <div className="cart-summary">
                    <div className="summary-row">
                        <span>Товари ({cart.items.length} шт.):</span>
                        <span>{cart.result} ₴</span>
                    </div>
                    <div className="summary-row">
                        <span>Доставка:</span>
                        <span>{cart.delivery} ₴</span>
                    </div>
                    <div className="summary-row total">
                        <span>Разом:</span>
                        <span>{cart.result + cart.delivery} ₴</span>
                    </div>
                    <form method="post" action="#" className="checkout-form">
                        <button type="submit" className="btn btn-checkout">Оформити замовлення</button>
                    </form>
                </div>
            </div>

        </section>
    );
};

export default Cart;