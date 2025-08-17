import React, { useState } from "react";
import ChildComponent from "./ChildComponent";

function ParentComponent() {
  const [count, setCount] = useState(0);
  const [userName, setUserName] = useState("");

  return (
    <div style={{ padding: "20px" }}>
      <h2>Component Cha</h2>
      <p>Count hiện tại: {count}</p>
      <button onClick={() => setCount(count + 1)}>Tăng Count</button>
      <br />
      <br />
      <input
        type="text"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
        placeholder="Nhập tên"
      />

      <ChildComponent count={count} userName={userName} />
    </div>
  );
}

export default ParentComponent;
