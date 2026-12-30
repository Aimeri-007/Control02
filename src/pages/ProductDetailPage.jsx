import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteProduct, fetchProductById } from "../api/products";
import { useShopStore } from "../store/useShopStore";
import { FALLBACK_IMAGE, normalizeImages } from "../utils/images";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [selectedIndex, setSelectedIndex] = useState(0);

  const favorites = useShopStore((state) => state.favorites);
  const cart = useShopStore((state) => state.cart);
  const toggleFavorite = useShopStore((state) => state.toggleFavorite);
  const addToCart = useShopStore((state) => state.addToCart);
  const removeFavorite = useShopStore((state) => state.removeFavorite);
  const removeFromCart = useShopStore((state) => state.removeFromCart);

  const {
    data: product,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ["product", String(id)],
    queryFn: () => fetchProductById(id),
  });

  const deleteMutation = useMutation({
    mutationFn: () => deleteProduct(id),
    onSuccess: () => {
      removeFavorite(id);
      removeFromCart(id);
      queryClient.removeQueries({ queryKey: ["product", String(id)] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      navigate("/");
    },
  });

  if (isPending) return <p className="status">Загрузка товара...</p>;

  if (isError) {
    return (
      <div className="card">
        <p className="error-box">Ошибка загрузки товара: {error.message}</p>
        <Link to="/" className="secondary-btn" style={{ marginTop: 12 }}>
          ← В каталог
        </Link>
      </div>
    );
  }

  const images = normalizeImages(product.images);
  const activeImage = images[selectedIndex] || images[0] || FALLBACK_IMAGE;
  const isFav = favorites.some((item) => item.id === product.id);
  const cartItem = cart.find((item) => item.product.id === product.id);

  function handleDelete() {
    const ok = window.confirm(
      `Удалить товар «${product.title}»? Удаляйте только свои товары!`
    );
    if (ok) deleteMutation.mutate();
  }

  return (
    <div className="page-stack">
      <Link to="/" className="back-link">
        ← Назад в каталог
      </Link>

      <div className="card detail-layout">
        <div className="detail-gallery">
          <div className="detail-main-img">
            <img
              src={activeImage}
              alt={product.title}
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMAGE;
              }}
            />
          </div>

          {images.length > 1 && (
            <div className="thumbs-row">
              {images.map((url, index) => (
                <button
                  key={`${url}-${index}`}
                  type="button"
                  className={`thumb-btn ${
                    index === selectedIndex ? "active" : ""
                  }`}
                  onClick={() => setSelectedIndex(index)}
                >
                  <img
                    src={url}
                    alt={`${product.title} ${index + 1}`}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="detail-info">
          <div className="detail-meta">
            {product.category?.name && (
              <span className="pill">{product.category.name}</span>
            )}
            <span className="id-label">ID: {product.id}</span>
          </div>

          <h1>{product.title}</h1>
          <p className="detail-price">${product.price}</p>
          <p className="detail-desc">{product.description}</p>

          <div className="detail-actions">
            <button
              type="button"
              className="primary-btn"
              onClick={() => addToCart(product)}
            >
              {cartItem
                ? `Добавить ещё (в корзине: ${cartItem.quantity})`
                : "Добавить в корзину"}
            </button>

            <button
              type="button"
              className={`secondary-btn ${isFav ? "fav-btn-active" : ""}`}
              onClick={() => toggleFavorite(product)}
            >
              {isFav ? "♥ В избранном" : "♡ В избранное"}
            </button>
          </div>

          <hr className="divider" />

          <div className="manage-actions">
            <Link
              to={`/products/${product.id}/edit`}
              className="secondary-btn"
            >
              Редактировать
            </Link>
            <button
              type="button"
              className="danger-btn"
              onClick={handleDelete}
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? "Удаление..." : "Удалить"}
            </button>
          </div>

          {deleteMutation.isError && (
            <p className="error-box">
              Ошибка удаления: {deleteMutation.error.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}