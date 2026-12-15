import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Heart, ShoppingCart } from "lucide-react";
import { formatPrice, discountPercent, formatNumber } from "../utils/format";
import { useStore } from "../hooks/useStore";
import ProductImage from "./ProductImage";
import Rating from "./Rating";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const { t, i18n } = useTranslation();
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const discount = discountPercent(product.price, product.oldPrice);
  const saved = wishlist.includes(product.id);
  const inStock = product.stock > 0;

  return (
    <div className="product-card card">
      <div className="product-image">
        {discount > 0 && (
          <span className="badge">
            {formatNumber(discount, i18n.language)}%
          </span>
        )}
        <button
          className={saved ? "heart saved" : "heart"}
          onClick={() => toggleWishlist(product.id)}
          aria-label={t("product.wishlist")}
        >
          <Heart size={18} fill={saved ? "currentColor" : "none"} />
        </button>
        <Link to={`/products/${product.id}`} className="image-link">
          <ProductImage product={product} />
        </Link>
      </div>
      <div className="product-info">
        <span className="brand">{product.brand}</span>
        <h3>
          <Link to={`/products/${product.id}`}>{product.name}</Link>
        </h3>
        <Rating value={product.rating} count={product.reviews} />
        <div className="price">
          <strong>{formatPrice(product.price, i18n.language)}</strong>
          {product.oldPrice && (
            <del>{formatPrice(product.oldPrice, i18n.language)}</del>
          )}
        </div>
        {product.estimated && (
          <small className="note">{t("product.estimated")}</small>
        )}
        <span className={inStock ? "stock in" : "stock out"}>
          {inStock ? t("product.inStock") : t("product.outOfStock")}
        </span>
        <div className="card-actions">
          <button
            className="btn btn-primary btn-sm"
            disabled={!inStock}
            onClick={() => addToCart(product.id)}
          >
            <ShoppingCart size={16} /> {t("product.addToCart")}
          </button>
          <Link
            to={`/products/${product.id}`}
            className="btn btn-outline btn-sm"
          >
            {t("product.details")}
          </Link>
        </div>
      </div>
    </div>
  );
}
