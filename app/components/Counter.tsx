"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div
      style={{
        padding: "20px",
        border: "1px solid blue",
        borderRadius: "8px"
      }}
    >
      <h2>Componente hidratado</h2>

      <p>Contador: {count}</p>

      <button
        onClick={() => setCount(count + 1)}
        style={{
          padding: "10px 16px",
          cursor: "pointer"
        }}
      >
        Incrementar
      </button>
    </div>
  );
}