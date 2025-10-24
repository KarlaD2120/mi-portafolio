import React from "react";
import ProductItem from "./ProductItem.jsx";
import { motion, AnimatePresence } from "framer-motion";

export default function ProductList({ products, onDelete, onUpdate }) {
  if (!products.length)
    return <p style={{ textAlign: "center" }}>No hay productos aún.</p>;

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      <AnimatePresence>
        {products.map((p) => (
          <motion.li
            key={p.id}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            <ProductItem product={p} onDelete={onDelete} onUpdate={onUpdate} />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
