import { Link, NavLink } from "react-router-dom";
import { useShopStore } from "../store/useShopStore";

export default function Header() {
  const favoritesCount = useShopStore((state) => state.favorites.length);
  const cartCount = useShopStore((state) =>
    state.cart.reduce((sum, item) => sum + item.quantity, 0)
  );

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand">
          Мини-маркетплейс
        </Link>

        <nav className="nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            Каталог
          </NavLink>
          <NavLink
            to="/products/new"
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            + Товар
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            Избранное <span className="badge">{favoritesCount}</span>
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            Корзина <span className="badge">{cartCount}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}