import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleCheckout = () => {
    clearCart();
    navigate("/confirmation");
  };

  if (cart.length === 0) {
    return <h2>No items to checkout.</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Checkout</h1>
      <button onClick={handleCheckout}>
        Confirm Order
      </button>
    </div>
  );
}
