// src/components/LoadingSkeleton.jsx
import React from "react";

export default function LoadingSkeleton() {
  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: "8px",
      padding: "10px",
      backgroundColor: "#eee",
      height: "300px"
    }}>
      <div style={{ width: "100%", height: "200px", backgroundColor: "#ccc", borderRadius: "5px" }} />
      <div style={{ marginTop: "10px", height: "20px", backgroundColor: "#ccc", width: "60%" }} />
      <div style={{ marginTop: "5px", height: "15px", backgroundColor: "#ccc", width: "80%" }} />
    </div>
  );
}
