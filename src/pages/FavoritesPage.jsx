import { Link } from "react-router-dom";
import { useShopStore } from "../store/useShopStore";
import ProductCard from "../components/ProductCard";

export default function FavoritesPage() {
  const favorites = useShopStore((state) => state.favorites);

  return (
    <div className="page-stack">
      <div className="page-head">
        <h1>Избранное</h1>
        <span className="pill">{favorites.length} шт.</span>
      </div>

      {favorites.length === 0 ? (
        <div className="card status">
          <p>В избранном пока пусто.</p>
          <Link to="/" className="primary-btn" style={{ marginTop: 14 }}>
            Перейти в каталог
          </Link>
        </div>
      ) : (
        <div className="products-grid">
          {favorites.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}