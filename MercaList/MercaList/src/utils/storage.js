const KEY = "mercalist_products_v1";

export function loadProducts() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error("Error leyendo localStorage", e);
    return [];
  }
}

export function saveProducts(products) {
  try {
    localStorage.setItem(KEY, JSON.stringify(products));
  } catch (e) {
    console.error("Error guardando en localStorage", e);
  }
}
