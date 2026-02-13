import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();

  if (cart.length === 0) {
    return <h2 style={{ textAlign: "center" }}>Cart is empty</h2>;
  }

  return (
    <div className="container">
      <h1>Cart</h1>

      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <h3>{item.title}</h3>
          <button onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}

      <button
        className="checkout-btn"
        onClick={() => navigate("/checkout")}
      >
        Proceed to Checkout
      </button>
    </div>
  );
}
