import React, { useState } from "react";

export default function ProductForm({ onAdd }) {
  const [name, setName] = useState("");
  const [qty, setQty] = useState(1);

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({ name: name.trim(), qty });
    setName("");
    setQty(1);
  };

  return (
    <form
      onSubmit={submit}
      style={{ display: "flex", gap: "10px", marginBottom: "20px" }}
    >
      <input
        type="text"
        placeholder="Nombre del producto"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{
          flex: 1,
          padding: "8px",
          borderRadius: "8px",
          border: "1px solid #ddd",
        }}
      />
      <input
        type="number"
        min="1"
        value={qty}
        onChange={(e) => setQty(Number(e.target.value))}
        style={{
          width: "80px",
          padding: "8px",
          borderRadius: "8px",
          border: "1px solid #ddd",
        }}
      />
      <button
        type="submit"
        style={{
          padding: "8px 12px",
          borderRadius: "8px",
          border: "none",
          background: "#111827",
          color: "white",
        }}
      >
        Añadir
      </button>
    </form>
  );
}
