import React, { useState } from "react";

const ProductFilter = ({
  categories,
  selectedCategory,
  setSelectedCategory,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  rating,
  setRating,
  clearFilter
}) => {
  const [showCategory, setShowCategory] = useState(true);
  const [showPrice, setShowPrice] = useState(true);
  const [showRating, setShowRating] = useState(true);

  
  return (
    <div className="filter-sidebar">
      <div className="filter-header">
        <h3>All Categories</h3>
        <span
          className="collapse-icon"
          onClick={() => setShowCategory(!showCategory)}
        >
          {showCategory ? "^" : "v"}
        </span>
      </div>
      <>
        {showCategory &&
          categories.map((category) => (
            <label key={category} className="filter-checkbox">
              <input
                type="checkbox"
                checked={selectedCategory === category}
                onChange={() =>
                  setSelectedCategory(
                    selectedCategory === category ? "" : category,
                  )
                }
              />
              <span>{category}</span>
            </label>
          ))}

        <div className="divider" />

        <div className="filter-header">
          <h3>Prices</h3>
          <span
            className="collapse-icon"
            onClick={() => setShowPrice(!showPrice)}
          >
            {showPrice ? "^" : "v"}
          </span>
        </div>
        {showPrice && (
          <>
            <div className="price-list">
              <p>$0-$100</p>
              <p>$100-$200</p>
              <p>$200-$300</p>
              <p>$300-$500</p>
              <p>$500-$1000</p>
            </div>

            <div className="price-inputs">
              <input
                type="number"
                placeholder="$min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
              />

              <input
                type="number"
                placeholder="$max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
            </div>
          </>
        )}

        <div className="divider" />
        <div className="filter-header">
          <h3>Rating</h3>
          <span
            className="collapse-icon"
            onClick={() => setRating(!showRating)}
          >
            {showRating ? "^" : "v"}
          </span>
        </div>

        {showRating && (
          <div className=" rating-container">
            {[1, 2, 3, 4, 5].map((star) => (
              <label key={star} className="rating-option">
                <input
                  type="radio"
                  name="rating"
                  checked={rating === star}
                  onChange={() => setRating(star)}
                />
                <span className="stars">
                  {"★".repeat(star)}
                  {"☆".repeat(5 - star)}
                </span>
              </label>
            ))}
            <button className="clear-btn"
            onClick={clearFilter}
            >Clear Filters</button>
          </div>
        )}
      </>
    </div>
  );
};

export default ProductFilter;
