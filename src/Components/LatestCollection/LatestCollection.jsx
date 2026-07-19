import "./LatestCollection.css";
import ProductItem from "../ProductItem/ProductItem";
import { products } from "../../assets/assets";

const LatestCollection = () => {
  return (
    <div className="latest">
      <h2>LATEST COLLECTIONS</h2>

      <p>
        Discover our newest fashion arrivals designed with quality and style.
      </p>

      <div className="latest-container">
        {products.map((item) => (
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

export default LatestCollection;