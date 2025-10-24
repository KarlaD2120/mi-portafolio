import React, { useState, useEffect } from "react";
import ProductForm from "./components/ProductForm.jsx";
import ProductList from "./components/ProductList.jsx";
import { loadProducts, saveProducts } from "./utils/storage.js";

function App() {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    setProducts(loadProducts());
  }, []);

  useEffect(() => {
    saveProducts(products);
  }, [products]);

  const addProduct = (product) => {
    setProducts((prev) => [
      { id: Date.now(), bought: false, ...product },
      ...prev,
    ]);
  };

  const updateProduct = (id, updated) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updated } : p))
    );
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const filteredProducts = products.filter((p) => {
    if (filter === "all") return true;
    if (filter === "pending") return !p.bought;
    if (filter === "bought") return p.bought;
    return true;
  });

  return (
    <div className="container">
      <h1>MercaList 🛒</h1>
      <ProductForm onAdd={addProduct} />

      <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
        <button
          onClick={() => setFilter("all")}
          style={{
            background: filter === "all" ? "#111827" : "#eee",
            color: filter === "all" ? "#fff" : "#000",
            padding: "5px 10px",
            borderRadius: "6px",
            border: "none",
          }}
        >
          Todos
        </button>
        <button
          onClick={() => setFilter("pending")}
          style={{
            background: filter === "pending" ? "#111827" : "#eee",
            color: filter === "pending" ? "#fff" : "#000",
            padding: "5px 10px",
            borderRadius: "6px",
            border: "none",
          }}
        >
          Pendientes
        </button>
        <button
          onClick={() => setFilter("bought")}
          style={{
            background: filter === "bought" ? "#111827" : "#eee",
            color: filter === "bought" ? "#fff" : "#000",
            padding: "5px 10px",
            borderRadius: "6px",
            border: "none",
          }}
        >
          Comprados
        </button>
      </div>

      <ProductList
        products={filteredProducts}
        onDelete={deleteProduct}
        onUpdate={updateProduct}
      />
    </div>
  );
}

export default App;
