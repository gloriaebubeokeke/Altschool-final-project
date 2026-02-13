const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useContext(CartContext);

  return (
    <div style={{ display: "flex", justifyContent: "space-between", margin: "1rem 0" }}>
      <p>{item.name}</p>
      <input
        type="number"
        value={item.quantity}
        min={1}
        onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
      />
      <p>₦{(item.price * item.quantity).toLocaleString()}</p>
      <button onClick={() => removeFromCart(item.id)}>Remove</button>
    </div>
  );
};
