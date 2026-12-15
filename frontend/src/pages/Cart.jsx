import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useStore } from "../hooks/useStore";
import { formatPrice, formatNumber, storageLabel } from "../utils/format";
import ProductImage from "../components/ProductImage";
import "./Cart.css";

export default function Cart() {
  const { t, i18n } = useTranslation();
  const { cartLines, totals, changeQty, removeFromCart, clearCart } =
    useStore();
  const price = (n) => formatPrice(n, i18n.language);

  if (cartLines.length === 0) {
    return (
      <div className="container empty-state">
        <ShoppingBag size={48} />
        <h2>{t("cart.empty")}</h2>
        <p>{t("cart.emptyHint")}</p>
        <Link to="/products" className="btn btn-primary">
          {t("cart.continue")}
        </Link>
      </div>
    );
  }

  return (
    <div className="container cart-page">
      <div className="cart-head">
        <h1>{t("cart.title")}</h1>
        <button className="link-btn" onClick={clearCart}>
          {t("cart.clear")}
        </button>
      </div>
      <div className="cart-layout">
        <div className="cart-list">
          {cartLines.map((line) => (
            <div key={line.key} className="cart-item card">
              <Link to={`/products/${line.product.id}`} className="cart-img">
                <ProductImage product={line.product} />
              </Link>
              <div className="cart-info">
                <Link to={`/products/${line.product.id}`}>
                  <h3>{line.product.name}</h3>
                </Link>
                <small>
                  {line.product.type === "smartphone" &&
                    `${storageLabel(line.product.storages[line.storageIndex])} · `}
                  <span className="dot" style={{ background: line.color }} />
                </small>
                <strong>{price(line.unit)}</strong>
              </div>
              <div className="cart-controls">
                <div className="qty">
                  <button
                    onClick={() => changeQty(line.key, -1)}
                    aria-label="-"
                  >
                    <Minus size={14} />
                  </button>
                  <span>{formatNumber(line.qty, i18n.language)}</span>
                  <button onClick={() => changeQty(line.key, 1)} aria-label="+">
                    <Plus size={14} />
                  </button>
                </div>
                <button
                  className="remove"
                  onClick={() => removeFromCart(line.key)}
                >
                  <Trash2 size={16} /> {t("cart.remove")}
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="summary card">
          <h3>{t("cart.summary")}</h3>
          <Row
            label={t("cart.items")}
            value={formatNumber(totals.count, i18n.language)}
          />
          <Row label={t("cart.original")} value={price(totals.original)} />
          {totals.discount > 0 && (
            <Row
              label={t("cart.discount")}
              value={`- ${price(totals.discount)}`}
              className="discount"
            />
          )}
          <Row label={t("cart.subtotal")} value={price(totals.subtotal)} />
          <Row
            label={t("cart.shipping")}
            value={totals.shipping ? price(totals.shipping) : t("cart.free")}
          />
          <div className="row total">
            <span>{t("cart.total")}</span>
            <strong>{price(totals.total)}</strong>
          </div>
          <small className="note">{t("cart.freeShipHint")}</small>
          <Link to="/checkout" className="btn btn-primary">
            {t("cart.checkout")}
          </Link>
          <Link to="/products" className="btn btn-outline">
            {t("cart.continue")}
          </Link>
        </aside>
      </div>
    </div>
  );
}

function Row({ label, value, className = "" }) {
  return (
    <div className={`row ${className}`}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}
