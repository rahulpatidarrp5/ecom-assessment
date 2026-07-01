import { useMemo, useState } from "react";
import ProductCard from "./components/ProductCard";
import ProductGrid from "./components/ProductGrid";
import { useProducts } from "./hooks/useProduct";
import ProductFilter from "./components/ProductFilter";

function App() {
  const { products, categories } = useProducts();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [rating, setRating] = useState("");

  const filterProducts = useMemo(() => {
    return products.filter((product) => {
      const searchMatch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const categoryMatch =
        !selectedCategory || product.category === selectedCategory;

      const minMatch = !minPrice || product.price >= Number(minPrice);
      const maxMatch = !maxPrice || product.price >= Number(maxPrice);

      const ratingMatch = !rating || product.rating.rate >= Number(rating);

      return (
        searchMatch && categoryMatch && minMatch && maxMatch && ratingMatch
      );
    });
  }, [products, search, minPrice, maxPrice, rating, selectedCategory]);

  const clearFilter = () => {
    setSearch("");
    setSelectedCategory("");
    setMinPrice("");
    setMaxPrice("");
    setRating("");
  };

  return (
    <div className="container">
      <ProductFilter
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        minPrice={minPrice}
        setMinPrice={setMinPrice}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
        rating={rating}
        setRating={setRating}
        clearFilter={clearFilter}
      />
      <div className="products-section">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search products"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <ProductGrid products={filterProducts} />
      </div>
    </div>
  );
}

export default App;
