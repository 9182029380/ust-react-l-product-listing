import React from "react";

export default function SearchFilter({
                                         search, onSearch,
                                         categories, category, onCategory,
                                         minPrice, maxPrice, setMinPrice, setMaxPrice,
                                         sortBy, setSortBy,
                                         pageSize, setPageSize
                                     }) {

    return (
        <div className="filters">
            <div className="filter-row">
                <input
                    className="search"
                    placeholder="Search products, brand or description..."
                    value={search}
                    onChange={e => onSearch(e.target.value)}
                />

                <select value={categories.includes(category) ? category : "all"} onChange={e => onCategory(e.target.value)}>
                    {categories.map(c => <option key={c} value={c}>{c === "all" ? "All categories" : c}</option>)}
                </select>

                <div className="price-inputs">
                    <input
                        type="number"
                        placeholder="Min price"
                        value={minPrice}
                        min="0"
                        onChange={e => setMinPrice(e.target.value)}
                    />
                    <input
                        type="number"
                        placeholder="Max price"
                        value={maxPrice}
                        min="0"
                        onChange={e => setMaxPrice(e.target.value)}
                    />
                </div>

                <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
                    <option value="relevance">Relevance</option>
                    <option value="price-asc">Price: Low → High</option>
                    <option value="price-desc">Price: High → Low</option>
                    <option value="rating">Top rated</option>
                </select>

                <select value={String(pageSize)} onChange={e => setPageSize(Number(e.target.value))}>
                    <option value={8}>8 / page</option>
                    <option value={12}>12 / page</option>
                    <option value={24}>24 / page</option>
                    <option value={48}>48 / page</option>
                </select>
            </div>
        </div>
    );
}
