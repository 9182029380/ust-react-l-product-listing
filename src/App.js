import React from "react";
import ProductList from "./components/ProductList";

export default function App() {
    return (
        <div className="app">
            <header className="header">
                <h1>ElectroMart — Product Catalog</h1>
                <p className="sub">Fetches 100 products from a fake API with search, filters & pagination</p>
            </header>

            <main className="main">
                <ProductList />
            </main>

            <footer className="footer">
                <small>Demo app • Fake product data from DummyJSON</small>
            </footer>
        </div>
    );
}
