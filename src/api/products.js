export const BASE_URL = "http://localhost:3001/api/v1";
export const LIMIT = 12;

async function parseError(res) {
  try {
    const data = await res.json();
    if (Array.isArray(data?.message)) return data.message.join(", ");
    if (data?.message) return String(data.message);
  } catch {
    // ignore JSON parse error
  }
  return `Ошибка сервера: ${res.status}`;
}

export async function fetchProducts({
  offset = 0,
  limit = LIMIT,
  title = "",
  categoryId = "",
  priceMin = "",
  priceMax = "",
}) {
  const params = new URLSearchParams();
  params.set("offset", String(offset));
  params.set("limit", String(limit));

  if (title.trim()) params.set("title", title.trim());
  if (categoryId) params.set("categoryId", String(categoryId));
  if (priceMin !== "" && priceMin !== null && priceMin !== undefined) {
    params.set("price_min", String(priceMin));
  }
  if (priceMax !== "" && priceMax !== null && priceMax !== undefined) {
    params.set("price_max", String(priceMax));
  }

  const res = await fetch(`${BASE_URL}/products?${params.toString()}`);
  if (!res.ok) throw new Error(await parseError(res));
  return res.json();
}

export async function fetchProductById(id) {
  const res = await fetch(`${BASE_URL}/products/${id}`);
  if (!res.ok) throw new Error(await parseError(res));
  return res.json();
}

export async function fetchCategories() {
  const res = await fetch(`${BASE_URL}/categories`);
  if (!res.ok) throw new Error(await parseError(res));
  return res.json();
}

export async function createProduct(payload) {
  const res = await fetch(`${BASE_URL}/products/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(await parseError(res));
  return res.json();
}

export async function updateProduct(id, payload) {
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(await parseError(res));
  return res.json();
}

export async function deleteProduct(id) {
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error(await parseError(res));
  return res.json();
}