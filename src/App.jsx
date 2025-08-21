import Header from "./components/Header/Header.jsx";
import Cart from "./components/Cart/Cart.jsx";
import FilterBlock from "./components/FilterBlock/FilterBlock.jsx";
import Products from "./components/Products/Products.jsx";
import {useSelector} from "react-redux";

function App() {
    const {isActive} = useSelector(state => state.cart);
    return (
        <div className="container">
            <Header/>
            {isActive && <Cart/>}
            <section className="products">
                <FilterBlock/>
                <Products/>
            </section>

        </div>
    )
}

export default App
