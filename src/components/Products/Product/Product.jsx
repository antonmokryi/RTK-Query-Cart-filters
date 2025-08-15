import React from 'react';
import {useDispatch} from "react-redux";
import {addToCart} from "../../Cart/cartSlice.js";

const Product = ({product}) => {
    const dispatch = useDispatch();
    return (
        <>
            <div className="product-card">
                {product.badge?.text &&(
                    <div className="product-badge">{product.badge.text}</div>
                )}
                <div className="product-image">
                    <img
                        src={product.image}
                        alt="Product image"/>
                    <div className="product-overlay">
                        <button className="quick-view-btn"><i className="fas fa-eye"></i></button>
                        <button className="favorite-btn"><i className="far fa-heart"></i></button>
                    </div>
                </div>
                <div className="product-info">
                    <h3>{product.name}</h3>
                    <div className="product-rating">
                        <div className="stars">
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                        </div>
                        <span className="rating-count">{product.reviewsCount}</span>
                    </div>
                    <p className="price">
                        <span className="current-price">{product.price} ₴</span>
                        {product.originalPrice &&(
                            <span className="old-price">{product.originalPrice} ₴</span>
                        )}
                    </p>
                    {/*<form method="post" action="#" className="add-to-cart-form">*/}
                    {/*    <input type="hidden" name="product_id" value={product.id}/>*/}
                    {/*    <input type="hidden" name="product_name" value={product.name}/>*/}
                    {/*    <input type="hidden" name="product_price" value={product.price}/>*/}
                        <button type="submit" className="btn btn-primary" onClick={()=>dispatch(addToCart({
                            id: product.id,
                            name: product.name,
                            img: product.image,
                            quantity: 1,
                            price: product.price,
                            sumQuantity: product.price
                        }))}>
                            <i className="fas fa-cart-plus"></i>
                            У кошик
                        </button>
                    {/*</form>*/}
                </div>
            </div>
        </>
    );
};

export default Product;