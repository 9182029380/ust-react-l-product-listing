import React, { useEffect, useState, useMemo } from "react";
import ProductCard from "./ProductCard";
import Pagination from "./Pagination";
import SearchFilter from "./SearchFilter";

/*
Fetches up to 100 products from DummyJSON
Endpoint used: https://dummyjson.com/products?limit=100
If fetch fails, fallback generates some repeated items from a small seed to ensure UI still works.
*/

export default function ProductList() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // UI state: search, category, price, sort, pagination
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [sortBy, setSortBy] = useState("relevance"); // relevance | price-asc | price-desc | rating
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(12);

    useEffect(() => {
        let cancelled = false;
        async function fetchProducts() {
            setLoading(true);
            setError(null);
            try {
                const res = await fetch("https://dummyjson.com/products?limit=1000");
                if (!res.ok) throw new Error("Network response was not ok");
                const json = await res.json();
                if (!cancelled) {
                    // Normalize to our expected fields
                    const normalized = json.products.map(p => ({
                        id: p.id,
                        title: p.title,
                        description: p.description,
                        price: Number(p.price),
                        rating: p.rating ?? 0,
                        category: p.category ?? "uncategorized",
                        brand: p.brand ?? "",
                        thumbnail: Array.isArray(p.images) && p.images.length ? p.images[0] : p.thumbnail ?? "",
                        images: p.images ?? []
                    }));
                    setProducts(normalized);
                    setLoading(false);
                }
            } catch (err) {
                console.error("Fetch failed, using fallback data:", err);
                setError("Could not fetch remote products — using fallback sample data.");
                // fallback: generate 100 demo items
                const seed = [
                    { id: 1, title: "Laptop Pro", price: 75000, rating: 4.4, category: "laptops", thumbnail: "" },
                    { id: 2, title: "Smartphone X", price: 35000, rating: 4.2, category: "smartphones", thumbnail: "" },
                    { id: 3, title: "Bluetooth Speaker", price: 3000, rating: 4.0, category: "audio", thumbnail: "" },
                    { id: 4, title: "Wireless Headphones", price: 5000, rating: 4.3, category: "audio", thumbnail: "" },
                    { id: 5, title: "Smartwatch 2", price: 12000, rating: 4.1, category: "wearables", thumbnail: "" }
                ];
                const fallback = Array.from({ length: 100 }).map((_, i) => {
                    const s = seed[i % seed.length];
                    return {
                        id: 1000 + i,
                        title: `${s.title} — Model ${Math.floor(Math.random() * 900) + 100}`,
                        description: `${s.title} description (demo).`,
                        price: Math.max(499, Math.round(s.price * (0.5 + Math.random() * 1.5))),
                        rating: Math.round((3 + Math.random() * 1.5) * 10) / 10,
                        category: s.category,
                        brand: s.title.split(" ")[0],
                        thumbnail: ""
                    };
                });
                if (!cancelled) {
                    setProducts(fallback);
                    setLoading(false);
                }
            }
        }
        fetchProducts();
        return () => { cancelled = true; };
    }, []);

    // derive categories from products
    const categories = useMemo(() => {
        const set = new Set(products.map(p => p.category));
        return ["all", ...Array.from(set).sort()];
    }, [products]);

    // apply search + filters + sort
    const filtered = useMemo(() => {
        let out = products;

        // search (title + description + brand)
        const q = search.trim().toLowerCase();
        if (q) {
            out = out.filter(p =>
                (p.title || "").toLowerCase().includes(q) ||
                (p.description || "").toLowerCase().includes(q) ||
                (p.brand || "").toLowerCase().includes(q)
            );
        }

        // category
        if (category && category !== "all") {
            out = out.filter(p => p.category === category);
        }

        // price range
        const min = minPrice === "" ? -Infinity : Number(minPrice);
        const max = maxPrice === "" ? Infinity : Number(maxPrice);
        if (!Number.isNaN(min) || !Number.isNaN(max)) {
            out = out.filter(p => p.price >= min && p.price <= max);
        }

        // sort
        switch (sortBy) {
            case "price-asc":
                out = out.slice().sort((a, b) => a.price - b.price);
                break;
            case "price-desc":
                out = out.slice().sort((a, b) => b.price - a.price);
                break;
            case "rating":
                out = out.slice().sort((a, b) => b.rating - a.rating);
                break;
            default:
                // relevance: keep API order
                break;
        }

        return out;
    }, [products, search, category, minPrice, maxPrice, sortBy]);

    // pagination
    const total = filtered.length;
    const pageCount = Math.max(1, Math.ceil(total / pageSize));
    useEffect(() => {
        if (page > pageCount) setPage(1);
    }, [pageCount]); // eslint-disable-line

    const visibleProducts = useMemo(() => {
        const start = (page - 1) * pageSize;
        return filtered.slice(start, start + pageSize);
    }, [filtered, page, pageSize]);

    return (
        <div className="product-list-container">
            <SearchFilter
                search={search}
                onSearch={setSearch}
                categories={categories}
                category={category}
                onCategory={c => { setCategory(c); setPage(1); }}
                minPrice={minPrice}
                maxPrice={maxPrice}
                setMinPrice={v => { setMinPrice(v); setPage(1); }}
                setMaxPrice={v => { setMaxPrice(v); setPage(1); }}
                sortBy={sortBy}
                setSortBy={v => { setSortBy(v); setPage(1); }}
                pageSize={pageSize}
                setPageSize={v => { setPageSize(v); setPage(1); }}
            />

            {loading ? (
                <div className="status">Loading products…</div>
            ) : (
                <>
                    {error && <div className="status error">{error}</div>}
                    <div className="results-info">
                        <div>{total} products found</div>
                        <div>Page {page} of {pageCount}</div>
                    </div>

                    <div className="grid">
                        {visibleProducts.map(p => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>

                    <Pagination
                        current={page}
                        totalPages={pageCount}
                        onPageChange={setPage}
                    />
                </>
            )}
        </div>
    );
}
