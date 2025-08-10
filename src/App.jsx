import Header from "./components/Header/Header.jsx";
import Cart from "./components/Cart/Cart.jsx";
import FilterBlock from "./components/FilterBlock/FilterBlock.jsx";

function App() {

    return (
        <div className="container">
            <Header/>
            <section className="products">
                <FilterBlock/>
            </section>
            <Cart/>
        </div>
    )
}

export default App
