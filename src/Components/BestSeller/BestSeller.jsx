import "./BestSeller.css";
import ProductItem from "../ProductItem/ProductItem";
import { products } from "../../assets/assets";

const BestSeller = () => {
  const bestProducts = products.slice(0, 4);

  return (
    <div className="best-seller">
      <h2>BEST SELLERS</h2>

      <p>Explore our most loved products chosen by our customers.</p>

      <div className="best-container">
        {bestProducts.map((item) => (
          <ProductItem
            key={item._id}
            id={item._id}
            image={item.image}
            name={item.name}
            price={item.price}
          />
        ))}
      </div>
    </div>
  );
};

export default BestSeller;