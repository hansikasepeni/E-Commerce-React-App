import "./Product.css";
import { useParams } from "react-router-dom";
import { products } from "../assets/assets";
import { useContext, useState } from "react";
import { ShopContext } from "../Context/ShopContext";
import { FaStar, FaHeart, FaTruck, FaUndo } from "react-icons/fa";

const Product = () => {
  const { id } = useParams();
  const { addToCart } = useContext(ShopContext);

  const product = products.find((item) => item._id === id);

  const [selectedSize, setSelectedSize] = useState("M");

  if (!product) {
    return <h2 className="not-found">Product Not Found</h2>;
  }

  return (
    <div className="product-page">

      <div className="product-image">

        <span className="sale-badge">NEW</span>

        <img src={product.image} alt={product.name} />

      </div>

      <div className="product-details">

        <h1>{product.name}</h1>

        <div className="rating">

          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />

          <span>(124 Reviews)</span>

        </div>

        <h2 className="price">${product.price}</h2>

        <p className="description">
          Premium quality fashion product crafted with soft fabric,
          modern fitting and breathable material.
          Designed for everyday comfort while maintaining a stylish look.
        </p>

        <h3>Select Size</h3>

        <div className="sizes">

          {["S","M","L","XL"].map((size)=>(
            <button
              key={size}
              className={selectedSize===size?"active-size":""}
              onClick={()=>setSelectedSize(size)}
            >
              {size}
            </button>
          ))}

        </div>

        <div className="buttons">

          <button
            className="cart-btn"
            onClick={()=>addToCart(product._id)}
          >
            Add To Cart
          </button>

          <button className="wishlist-btn">
            <FaHeart />
          </button>

        </div>

        <div className="delivery">

          <div>
            <FaTruck />
            <span>Free Shipping Above $100</span>
          </div>

          <div>
            <FaUndo />
            <span>7 Days Easy Return</span>
          </div>

        </div>

        <div className="extra-info">

          <h3>Product Details</h3>

          <p>
            ✔ Premium Fabric
          </p>

          <p>
            ✔ Regular Fit
          </p>

          <p>
            ✔ Machine Wash
          </p>

          <p>
            ✔ High Quality Stitching
          </p>

        </div>

      </div>

    </div>
  );
};

export default Product;