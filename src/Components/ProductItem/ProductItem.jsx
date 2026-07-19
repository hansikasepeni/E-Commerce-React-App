import "./ProductItem.css";
import { Link } from "react-router-dom";
import { FaHeart, FaStar } from "react-icons/fa";

const ProductItem = ({ id, image, name, price }) => {
  return (
    <Link to={`/product/${id}`} className="product-link">
      <div className="product-card">

        <div className="product-image">
          <img src={image} alt={name} />

          <span className="new-badge">NEW</span>

          <button className="wishlist">
            <FaHeart />
          </button>
        </div>

        <div className="product-info">

          <h3>{name}</h3>

          <div className="rating">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <span>(4.9)</span>
          </div>

          <div className="price-row">
            <span className="price">${price}</span>

            <button className="buy-btn">
              View
            </button>
          </div>

        </div>

      </div>
    </Link>
  );
};

export default ProductItem;