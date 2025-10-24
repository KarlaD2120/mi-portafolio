import React, { useState } from "react";

export default function ProductItem({ product, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(product.name);
  const [qty, setQty] = useState(product.qty);

  const save = () => {
    onUpdate(product.id, { name, qty });
    setEditing(false);
  };

  const toggleBought = () => {
    onUpdate(product.id, { bought: !product.bought });
  };

  return (
    <li
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px",
        border: "1px solid #eee",
        borderRadius: "10px",
        marginBottom: "10px",
        background: product.bought ? "#f0f0f0" : "#fff",
        textDecoration: product.bought ? "line-through" : "none",
        opacity: product.bought ? 0.6 : 1,
      }}
    >
      {editing ? (
        <>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ flex: 1, marginRight: "10px" }}
          />
          <input
            type="number"
            min="1"
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
            style={{ width: "60px", marginRight: "10px" }}
          />
          <button onClick={save}>Guardar</button>
          <button onClick={() => setEditing(false)}>Cancelar</button>
        </>
      ) : (
        <>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <input
              type="checkbox"
              checked={product.bought}
              onChange={toggleBought}
            />
            <span>
              <strong>{product.name}</strong> - Cant: {product.qty}
            </span>
          </div>
          <div>
            <button onClick={() => setEditing(true)}>Editar</button>
            <button
              onClick={() => onDelete(product.id)}
              style={{ marginLeft: "5px" }}
            >
              Eliminar
            </button>
          </div>
        </>
      )}
    </li>
  );
}
