import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Heart, Minus, Plus, ShoppingCart } from "lucide-react";
import { findProduct, products, variantPrice } from "../data/products";
import {
  formatPrice,
  discountPercent,
  storageLabel,
  formatNumber,
} from "../utils/format";
import { useStore } from "../hooks/useStore";
import ProductImage from "../components/ProductImage";
import ProductCard from "../components/ProductCard";
import Rating from "../components/Rating";
import "./ProductDetails.css";

export default function ProductDetails() {
  const { id } = useParams();
  const product = findProduct(id);

  return product ? (
    <Details key={product.id} product={product} />
  ) : (
    <NotFoundProduct />
  );
}

function NotFoundProduct() {
  const { t } = useTranslation();
  return (
    <div className="container empty-state">
      <h2>{t("product.notFound")}</h2>
      <Link to="/products" className="btn btn-primary">
        {t("product.backToProducts")}
      </Link>
    </div>
  );
}

function Details({ product }) {
  const { t, i18n } = useTranslation();
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [storageIndex, setStorageIndex] = useState(0);
  const [color, setColor] = useState(product.colors[0]);
  const [qty, setQty] = useState(1);

  const isPhone = product.type === "smartphone";
  const price = variantPrice(product, storageIndex);
  const oldPrice = product.oldPrice
    ? variantPrice({ ...product, price: product.oldPrice }, storageIndex)
    : undefined;
  const discount = discountPercent(price, oldPrice);
  const inStock = product.stock > 0;
  const saved = wishlist.includes(product.id);

  const related = useMemo(
    () =>
      products
        .filter(
          (p) =>
            p.id !== product.id &&
            (p.brand === product.brand || p.type === product.type),
        )
        .sort(
          (a, b) =>
            Number(b.brand === product.brand) -
            Number(a.brand === product.brand),
        )
        .slice(0, 4),
    [product],
  );

  const specs = isPhone
    ? [
        [t("product.processor"), product.cpu],
        [t("product.ram"), `${product.ram}GB`],
        [t("product.storage"), product.storages.map(storageLabel).join(" / ")],
        [t("product.display"), product.display],
        [
          t("product.battery"),
          `${formatNumber(product.battery, i18n.language)} mAh`,
        ],
        [t("product.camera"), product.camera],
        [t("product.os"), product.os],
      ]
    : [
        [t("filters.brand"), product.brand],
        [t("product.description"), product.spec],
      ];

  const description = isPhone
    ? t("product.descPhone", {
        name: product.name,
        cpu: product.cpu,
        display: product.display,
        battery: formatNumber(product.battery, i18n.language),
      })
    : t("product.descGear", {
        name: product.name,
        brand: product.brand,
        spec: product.spec,
      });

  return (
    <div className="container details-page">
      <div className="details-top">
        <div className="gallery">
          <div className="gallery-main card">
            <ProductImage product={product} />
          </div>
        </div>

        <div className="details-info">
          <span className="brand">{product.brand}</span>
          <h1>{product.name}</h1>
          <Rating value={product.rating} count={product.reviews} />

          <div className="details-price">
            <strong>{formatPrice(price, i18n.language)}</strong>
            {oldPrice && <del>{formatPrice(oldPrice, i18n.language)}</del>}
            {discount > 0 && (
              <span className="badge-inline">
                {formatNumber(discount, i18n.language)}%
              </span>
            )}
          </div>
          <small className="note">
            {product.estimated
              ? t("product.estimated")
              : t("product.sampleNote")}
          </small>

          {isPhone && (
            <div className="option">
              <h4>{t("product.storage")}</h4>
              <div className="options">
                {product.storages.map((s, i) => (
                  <button
                    key={s}
                    className={i === storageIndex ? "pill active" : "pill"}
                    onClick={() => setStorageIndex(i)}
                  >
                    {storageLabel(s)}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="option">
            <h4>{t("product.color")}</h4>
            <div className="options">
              {product.colors.map((c) => (
                <button
                  key={c}
                  className={c === color ? "swatch active" : "swatch"}
                  style={{ background: c }}
                  onClick={() => setColor(c)}
                  aria-label={c}
                />
              ))}
            </div>
          </div>

          <p className={inStock ? "stock in" : "stock out"}>
            {inStock
              ? `${t("product.inStock")} (${formatNumber(product.stock, i18n.language)} ${t("product.leftInStock")})`
              : t("product.outOfStock")}
          </p>

          <div className="buy-row">
            <div className="qty">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                aria-label="-"
              >
                <Minus size={16} />
              </button>
              <span>{formatNumber(qty, i18n.language)}</span>
              <button
                onClick={() => setQty(Math.min(product.stock, qty + 1))}
                aria-label="+"
              >
                <Plus size={16} />
              </button>
            </div>
            <button
              className="btn btn-primary grow"
              disabled={!inStock}
              onClick={() =>
                addToCart(product.id, { qty, storageIndex, color })
              }
            >
              <ShoppingCart size={18} /> {t("product.addToCart")}
            </button>
            <button
              className={saved ? "btn btn-outline saved" : "btn btn-outline"}
              onClick={() => toggleWishlist(product.id)}
              aria-label={t("product.wishlist")}
            >
              <Heart size={18} fill={saved ? "currentColor" : "none"} />
            </button>
          </div>
        </div>
      </div>

      <section className="details-section">
        <h2>{t("product.description")}</h2>
        <p>{description}</p>
      </section>

      <section className="details-section">
        <h2>{t("product.specs")}</h2>
        <table className="spec-table card">
          <tbody>
            {specs.map(([label, value]) => (
              <tr key={label}>
                <th>{label}</th>
                <td>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="details-section">
        <h2>{t("product.reviews")}</h2>
        <div className="review-grid">
          {["r1", "r2", "r3"].map((r, i) => (
            <div key={r} className="card review">
              <Rating
                value={Math.max(
                  3,
                  Math.round(product.rating) - (i === 2 ? 1 : 0),
                )}
              />
              <p>{t(`reviewSamples.${r}`)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="details-section">
        <h2>{t("product.related")}</h2>
        <div className="product-grid">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
