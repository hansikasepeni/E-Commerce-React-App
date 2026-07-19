import { useState } from "react";
import { products } from "../assets/assets";
import ProductItem from "../Components/ProductItem/ProductItem";
import "./Collection.css";

const Collection = () => {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  let filteredProducts =
    category === "All"
      ? [...products]
      : products.filter((item) => item.category === category);

  filteredProducts = filteredProducts.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  if (sort === "low-high") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "high-low") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="collection">

      <div className="collection-top">

        <h1>Our Collection</h1>

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="default">Sort By</option>
          <option value="low-high">Price: Low → High</option>
          <option value="high-low">Price: High → Low</option>
        </select>

      </div>

      <div className="category-buttons">

        <button
          className={category === "All" ? "active" : ""}
          onClick={() => setCategory("All")}
        >
          All
        </button>

        <button
          className={category === "Men" ? "active" : ""}
          onClick={() => setCategory("Men")}
        >
          Men
        </button>

        <button
          className={category === "Women" ? "active" : ""}
          onClick={() => setCategory("Women")}
        >
          Women
        </button>

      </div>

      <div className="collection-grid">

        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <ProductItem
              key={item._id}
              id={item._id}
              image={item.image}
              name={item.name}
              price={item.price}
            />
          ))
        ) : (
          <h2>No products found.</h2>
        )}

      </div>

    </div>
  );
};

export default Collection;