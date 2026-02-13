import { useNavigate } from "react-router-dom";

export default function Confirmation() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>Order Confirmed 🎉</h1>
      <button onClick={() => navigate("/")}>
        Back to Home
      </button>
    </div>
  );
}
