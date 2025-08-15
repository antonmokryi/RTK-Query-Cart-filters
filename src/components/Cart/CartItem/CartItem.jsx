import React from 'react';
import CartItemCounter from "./CartItemCounter.jsx/CartItemCounter.jsx";
import {useDispatch} from "react-redux";
import {removeFromCart} from "../cartSlice.js";

const CartItem = ({item}) => {
    const dispatch = useDispatch();
    return (
        <li className="cart-item" key={item.id}>
            <img
                src={item.img}
                alt={item.name}/>
            <div className="item-details">
                <h4>{item.name}</h4>
                <p className="item-price">{item.price} ₴</p>
            </div>
            <CartItemCounter item={item} />
            <div className="item-total">{item.sumQuantity}</div>
                <button onClick={()=>dispatch(removeFromCart(item))} className="btn-remove">✕</button>
        </li>
    );
};

export default CartItem;