import "./Cart.css";
import { useContext } from "react";
import { ShopContext } from "../Context/ShopContext";
import { products } from "../assets/assets";

const Cart = () => {
  const { cartItems, addToCart, removeFromCart } =
    useContext(ShopContext);

  const cartProducts = products.filter(
    (item) => cartItems[item._id]
  );

  const subtotal = cartProducts.reduce(
    (sum, item) => sum + item.price * cartItems[item._id],
    0
  );

  const deliveryFee = subtotal > 0 ? 20 : 0;
  const total = subtotal + deliveryFee;

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      {cartProducts.length === 0 ? (
        <h2>Your cart is empty.</h2>
      ) : (
        <>
          {cartProducts.map((item) => (
            <div className="cart-item" key={item._id}>
              <img src={item.image} alt={item.name} />

              <div className="cart-info">
                <h3>{item.name}</h3>

                <p>${item.price}</p>

                <div className="quantity">
                  <button
                    onClick={() => removeFromCart(item._id)}
                  >
                    -
                  </button>

                  <span
                    style={{
                      minWidth: "20px",
                      textAlign: "center",
                      fontWeight: "bold",
                    }}
                  >
                    {cartItems[item._id]}
                  </span>

                  <button
                    onClick={() => addToCart(item._id)}
                  >
                    +
                  </button>

                  <button
                    className="remove-btn"
                    onClick={() => {
                      while (cartItems[item._id] > 0) {
                        removeFromCart(item._id);
                      }
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="cart-summary">
            <h2>Cart Totals</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>${subtotal}</span>
            </div>

            <div className="summary-row">
              <span>Delivery Fee</span>
              <span>${deliveryFee}</span>
            </div>

            <hr />

            <div className="summary-row">
              <strong>Total</strong>
              <strong>${total}</strong>
            </div>

            <button className="checkout-btn">
              PROCEED TO CHECKOUT
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;