import { useState } from "react";
import { Link } from "react-router-dom";
import { useShopStore } from "../store/useShopStore";
import { FALLBACK_IMAGE, getProductImage } from "../utils/images";

export default function CartPage() {
  const cart = useShopStore((state) => state.cart);
  const updateCartQty = useShopStore((state) => state.updateCartQty);
  const removeFromCart = useShopStore((state) => state.removeFromCart);
  const clearCart = useShopStore((state) => state.clearCart);
  const [ordered, setOrdered] = useState(false);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  function handleCheckout() {
    clearCart();
    setOrdered(true);
  }

  return (
    <div className="page-stack">
      <div className="page-head">
        <h1>Корзина</h1>
        {cart.length > 0 && (
          <button type="button" className="danger-btn" onClick={clearCart}>
            Очистить корзину
          </button>
        )}
      </div>

      {ordered && (
        <div className="card hint-box">
          Заказ оформлен (учебная имитация — корзина очищена).
        </div>
      )}

      {cart.length === 0 ? (
        <div className="card status">
          <p>Корзина пока пуста.</p>
          <Link to="/" className="primary-btn" style={{ marginTop: 14 }}>
            Перейти в каталог
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            {cart.map(({ product, quantity }) => (
              <div key={product.id} className="card cart-item">
                <Link to={`/products/${product.id}`} className="cart-thumb">
                  <img
                    src={getProductImage(product.images)}
                    alt={product.title}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                  />
                </Link>

                <div className="cart-info">
                  <Link
                    to={`/products/${product.id}`}
                    className="product-title-link"
                  >
                    <h3>{product.title}</h3>
                  </Link>
                  <p className="subtitle">${product.price} / шт.</p>
                </div>

                <div className="qty-control">
                  <button
                    type="button"
                    className="secondary-btn small-btn"
                    onClick={() => updateCartQty(product.id, quantity - 1)}
                  >
                    −
                  </button>
                  <span>{quantity}</span>
                  <button
                    type="button"
                    className="secondary-btn small-btn"
                    onClick={() => updateCartQty(product.id, quantity + 1)}
                  >
                    +
                  </button>
                </div>

                <p className="cart-subtotal">${product.price * quantity}</p>

                <button
                  type="button"
                  className="danger-btn small-btn"
                  onClick={() => removeFromCart(product.id)}
                >
                  Удалить
                </button>
              </div>
            ))}
          </div>

          <div className="card cart-summary">
            <h2>Итого</h2>
            <div className="summary-row">
              <span>Товаров:</span>
              <strong>{totalItems} шт.</strong>
            </div>
            <div className="summary-row total">
              <span>Сумма:</span>
              <strong>${totalPrice.toFixed(2)}</strong>
            </div>
            <button
              type="button"
              className="primary-btn full-width"
              onClick={handleCheckout}
            >
              Оформить заказ
            </button>
          </div>
        </div>
      )}
    </div>
  );
}