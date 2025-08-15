import React from 'react';
import {useDispatch} from "react-redux";
import {addQuantity, removeQuantity} from "../../cartSlice.js";

const CartItemCounter = ({item}) => {
    const dispatch = useDispatch();

    return (
        <div className="item-quantity">
            <button className="btn-quantity" onClick={() => dispatch(removeQuantity(item.id))}>-</button>
            <span className="quantity">{item.quantity}</span>
            <button className="btn-quantity" onClick={() => dispatch(addQuantity(item.id))}>+</button>
        </div>
    );
};

export default CartItemCounter;