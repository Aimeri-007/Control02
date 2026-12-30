import { Link } from "react-router-dom";
import { useShopStore } from "../store/useShopStore";
import { FALLBACK_IMAGE, getProductImage } from "../utils/images";

export default function ProductCard({ product }) {
  const favorites = useShopStore((state) => state.favorites);
  const cart = useShopStore((state) => state.cart);
  const toggleFavorite = useShopStore((state) => state.toggleFavorite);
  const addToCart = useShopStore((state) => state.addToCart);

  const isFav = favorites.some((item) => item.id === product.id);
  const cartItem = cart.find((item) => item.product.id === product.id);
  const imageUrl = getProductImage(product.images);

  return (
    <article className="card product-card">
      <Link to={`/products/${product.id}`} className="product-image-wrap">
        <img
          src={imageUrl}
          alt={product.title}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
        />
      </Link>

      <div className="product-body">
        {product.category?.name && (
          <span className="pill">{product.category.name}</span>
        )}

        <Link to={`/products/${product.id}`} className="product-title-link">
          <h3>{product.title}</h3>
        </Link>

        <p className="product-price">${product.price}</p>

        <div className="card-actions">
          <button
            type="button"
            className="primary-btn small-btn"
            onClick={() => addToCart(product)}
          >
            {cartItem ? `В корзине (${cartItem.quantity})` : "В корзину"}
          </button>

          <button
            type="button"
            className={`icon-btn ${isFav ? "fav-active" : ""}`}
            onClick={() => toggleFavorite(product)}
            title={isFav ? "Убрать из избранного" : "В избранное"}
          >
            {isFav ? "♥" : "♡"}
          </button>
        </div>
      </div>
    </article>
  );
}