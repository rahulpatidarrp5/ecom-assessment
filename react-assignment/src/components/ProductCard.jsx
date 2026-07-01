import React from "react";

const ProductCard = ({ products }) => {
  return (
    <div className="card">
      <div className="card-image">
        <img src={products.image} alt={products.title} />
      </div>
      <div className="card-content">
        <h4 className="product-title">{products.title}</h4>

        <div className="rating">
          <span className="stars">
            {"⭐".repeat(Math.round(products.rating.rate))}
          </span>

          <span className="count">{products.rating.count}</span>
        </div>

        <span className="category">{products.category}</span>
        <p>{products.rating.rate}</p>
        <h4>{products.price}</h4>
        <div className="card-actions">
          <button className="buy-btn">Buy Now</button>
          <button className="cart-btn">Add to Cart</button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
