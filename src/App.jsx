import Header from "./components/Header/Header.jsx";
import Cart from "./components/Cart/Cart.jsx";
import FilterBlock from "./components/FilterBlock/FilterBlock.jsx";
import Products from "./components/Products/Products.jsx";

function App() {

    return (
        <div className="container">
            <Header/>
            <section className="products">
                <FilterBlock/>
                <div className="product-grid">
                    <div className="product-card">
                        <div className="product-badge">Новинка</div>
                        <div className="product-image">
                            <img
                                src="https://fopi.ua/images/Y2F0YWxvZy9Qcm9kdWN0L0FwcGxlINGC0LXRhdC90ZbQutCwL2lQaG9uZS9pUGhvbmUgMTUvR3JlZW4vMS5wbmc6MTAwMDoxMDAw.webp"
                                alt="iPhone 15"/>
                            <div className="product-overlay">
                                <button className="quick-view-btn"><i className="fas fa-eye"></i></button>
                                <button className="favorite-btn"><i className="far fa-heart"></i></button>
                            </div>
                        </div>
                        <div className="product-info">
                            <h3>iPhone 15</h3>
                            <div className="product-rating">
                                <div className="stars">
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                </div>
                                <span className="rating-count">(127)</span>
                            </div>
                            <p className="price">
                                <span className="current-price">99 990 ₴</span>
                                <span className="old-price">109 990 ₴</span>
                            </p>
                            <form method="post" action="#" className="add-to-cart-form">
                                <input type="hidden" name="product_id" value="1"/>
                                <input type="hidden" name="product_name" value="iPhone 15"/>
                                <input type="hidden" name="product_price" value="99990"/>
                                <button type="submit" className="btn btn-primary">
                                    <i className="fas fa-cart-plus"></i>
                                    У кошик
                                </button>
                            </form>
                        </div>
                    </div>

                    <div className="product-card">
                        <div className="product-badge sale">-15%</div>
                        <div className="product-image">
                            <img
                                src="https://fopi.ua/images/Y2F0YWxvZy9Qcm9kdWN0L0FwcGxlINGC0LXRhdC90ZbQutCwL01hYy9NYWNCb29rIEFpci9NMi9BaXIgMTUgMjAyMy9NaWRuaWdodC9tYmExNS1taWRuaWdodC1nYWxsZXJ5MS0yMDIzMDYuanBlZzoxMDAwOjEwMDA.webp"
                                alt="MacBook Air"/>
                            <div className="product-overlay">
                                <button className="quick-view-btn"><i className="fas fa-eye"></i></button>
                                <button className="favorite-btn"><i className="far fa-heart"></i></button>
                            </div>
                        </div>
                        <div className="product-info">
                            <h3>MacBook Air</h3>
                            <div className="product-rating">
                                <div className="stars">
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="far fa-star"></i>
                                </div>
                                <span className="rating-count">(89)</span>
                            </div>
                            <p className="price">
                                <span className="current-price">129 990 ₴</span>
                                <span className="old-price">149 990 ₴</span>
                            </p>
                            <form method="post" action="#" className="add-to-cart-form">
                                <input type="hidden" name="product_id" value="2"/>
                                <input type="hidden" name="product_name" value="MacBook Air"/>
                                <input type="hidden" name="product_price" value="129990"/>
                                <button type="submit" className="btn btn-primary">
                                    <i className="fas fa-cart-plus"></i>
                                    У кошик
                                </button>
                            </form>
                        </div>
                    </div>

                    <div className="product-card">
                        <div className="product-badge popular">Хіт</div>
                        <div className="product-image">
                            <img
                                src="https://fopi.ua/images/Y2F0YWxvZy9Qcm9kdWN0L0FwcGxlINGC0LXRhdC90ZbQutCwL0FwcGxlIEFpclBvZHMvQWlyUG9kcyBQcm8gMiB0eXBlQy9NVEpWMy5qcGVnOjEwMDA6MTAwMA.webp"
                                alt="AirPods Pro"/>
                            <div className="product-overlay">
                                <button className="quick-view-btn"><i className="fas fa-eye"></i></button>
                                <button className="favorite-btn"><i className="fas fa-heart"></i></button>
                            </div>
                        </div>
                        <div className="product-info">
                            <h3>AirPods Pro</h3>
                            <div className="product-rating">
                                <div className="stars">
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                </div>
                                <span className="rating-count">(234)</span>
                            </div>
                            <p className="price">
                                <span className="current-price">24 990 ₴</span>
                            </p>
                            <form method="post" action="#" className="add-to-cart-form">
                                <input type="hidden" name="product_id" value="3"/>
                                <input type="hidden" name="product_name" value="AirPods Pro"/>
                                <input type="hidden" name="product_price" value="24990"/>
                                <button type="submit" className="btn btn-primary">
                                    <i className="fas fa-cart-plus"></i>
                                    У кошик
                                </button>
                            </form>
                        </div>
                    </div>

                    <div className="product-card">
                        <div className="product-image">
                            <img
                                src="https://fopi.ua/images/Y2F0YWxvZy9Qcm9kdWN0L0FwcGxlINGC0LXRhdC90ZbQutCwL2lQYWQvaVBhZCBBaXIgNiAoMjAyNCkvaVBBZCBBaXIgMTEvUHVycGxlL1B1cnBsZS5wbmc6MTAwMDoxMDAw.webp"
                                alt="iPad Air"/>
                            <div className="product-overlay">
                                <button className="quick-view-btn"><i className="fas fa-eye"></i></button>
                                <button className="favorite-btn"><i className="far fa-heart"></i></button>
                            </div>
                        </div>
                        <div className="product-info">
                            <h3>iPad Air</h3>
                            <div className="product-rating">
                                <div className="stars">
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="far fa-star"></i>
                                </div>
                                <span className="rating-count">(156)</span>
                            </div>
                            <p className="price">
                                <span className="current-price">69 990 ₴</span>
                            </p>
                            <form method="post" action="#" className="add-to-cart-form">
                                <input type="hidden" name="product_id" value="4"/>
                                <input type="hidden" name="product_name" value="iPad Air"/>
                                <input type="hidden" name="product_price" value="69990"/>
                                <button type="submit" className="btn btn-primary">
                                    <i className="fas fa-cart-plus"></i>
                                    У кошик
                                </button>
                            </form>
                        </div>
                    </div>

                    <div className="product-card">
                        <div className="product-image">
                            <img
                                src="https://fopi.ua/images/Y2F0YWxvZy9Qcm9kdWN0L0FwcGxlINGC0LXRhdC90ZbQutCwL0FwcGxlIFdhdGNoL0FwcGxlIFdhdGNoIDkvTWlkbmlnaHQvMTY5NDU5MjQyMi0xLmpwZzoxMDAwOjEwMDA.webp"
                                alt="Apple Watch Series 9"/>
                            <div className="product-overlay">
                                <button className="quick-view-btn"><i className="fas fa-eye"></i></button>
                                <button className="favorite-btn"><i className="far fa-heart"></i></button>
                            </div>
                        </div>
                        <div className="product-info">
                            <h3>Apple Watch Series 9</h3>
                            <div className="product-rating">
                                <div className="stars">
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                </div>
                                <span className="rating-count">(78)</span>
                            </div>
                            <p className="price">
                                <span className="current-price">44 990 ₴</span>
                            </p>
                            <form method="post" action="#" className="add-to-cart-form">
                                <input type="hidden" name="product_id" value="5"/>
                                <input type="hidden" name="product_name" value="Apple Watch Series 9"/>
                                <input type="hidden" name="product_price" value="44990"/>
                                <button type="submit" className="btn btn-primary">
                                    <i className="fas fa-cart-plus"></i>
                                    У кошик
                                </button>
                            </form>
                        </div>
                    </div>

                    <div className="product-card">
                        <div className="product-image">
                            <img
                                src="https://fopi.ua/images/Y2F0YWxvZy9Qcm9kdWN0L9Ce0YDQuNCz0ZbQvdCw0LvRjNC90ZYg0LDQutGB0LXRgdGD0LDRgNC4IEFwcGxlL9Ce0YDQuNCz0ZbQvdCw0LvRjNC90ZYg0LDQutGB0LXRgdGD0LDRgNC4INC00LvRjyBNYWMv0J7RgNC40LPRltC90LDQu9GM0L3RliDQutC70LDQstGW0LDRgtGD0YDQuCDRgtCwINC80LjRiNGWL01hZ2ljIE1vdXNlIChVU0LigJFDKS9NWEs1My5qcGVnOjEwMDA6MTAwMA.webp"
                                alt="Magic Mouse"/>
                            <div className="product-overlay">
                                <button className="quick-view-btn"><i className="fas fa-eye"></i></button>
                                <button className="favorite-btn"><i className="far fa-heart"></i></button>
                            </div>
                        </div>
                        <div className="product-info">
                            <h3>Magic Mouse</h3>
                            <div className="product-rating">
                                <div className="stars">
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="far fa-star"></i>
                                </div>
                                <span className="rating-count">(92)</span>
                            </div>
                            <p className="price">
                                <span className="current-price">8 990 ₴</span>
                            </p>
                            <form method="post" action="#" className="add-to-cart-form">
                                <input type="hidden" name="product_id" value="6"/>
                                <input type="hidden" name="product_name" value="Magic Mouse"/>
                                <input type="hidden" name="product_price" value="8990"/>
                                <button type="submit" className="btn btn-primary">
                                    <i className="fas fa-cart-plus"></i>
                                    У кошик
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
                <Products/>
            </section>
            <Cart/>
        </div>
    )
}

export default App
