import React from "react";

function ChildComponent({ count, userName }) {
  return (
    <div
      style={{ border: "1px solid #ccc", padding: "10px", marginTop: "10px" }}
    >
      <h3>Dữ liệu từ Component Cha</h3>
      <p>Count: {count}</p>
      <p>User Name: {userName}</p>
    </div>
  );
}

export default ChildComponent;
