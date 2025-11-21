import React from "react";

export default function ProductCard({ product }) {
    const { title, description, price, rating, category, thumbnail, brand } = product;
    return (
        <div className="card">
            <div className="card-image">
                {thumbnail ? (
                    <img src={thumbnail} alt={title} loading="lazy" />
                ) : (
                    <div className="placeholder">{title.split(" ").slice(0,2).join(" ")}</div>
                )}
            </div>

            <div className="card-body">
                <h3 className="card-title">{title}</h3>
                <div className="meta">
                    <span className="brand">{brand}</span>
                    <span className="category">{category}</span>
                </div>
                <p className="desc">{description?.slice(0, 90)}{(description?.length ?? 0) > 90 ? "…" : ""}</p>

                <div className="card-footer">
                    <div className="price">₹{Number(price).toLocaleString()}</div>
                    <div className="rating">★ {rating ?? "—"}</div>
                </div>
            </div>
        </div>
    );
}
