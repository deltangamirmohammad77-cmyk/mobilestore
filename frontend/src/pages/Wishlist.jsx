import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Heart } from "lucide-react";
import { useStore } from "../hooks/useStore";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Wishlist() {
  const { t } = useTranslation();
  const { wishlist, addToCart } = useStore();
  const saved = products.filter((p) => wishlist.includes(p.id));

  if (saved.length === 0) {
    return (
      <div className="container empty-state">
        <Heart size={48} color="var(--accent)" />
        <h2>{t("wishlist.empty")}</h2>
        <p>{t("wishlist.emptyHint")}</p>
        <Link to="/products" className="btn btn-primary">
          {t("cart.continue")}
        </Link>
      </div>
    );
  }

  return (
    <div
      className="container"
      style={{ paddingBlock: "var(--space-6) var(--space-8)" }}
    >
      <div className="section-head">
        <h1>{t("wishlist.title")}</h1>
        <button
          className="btn btn-primary btn-sm"
          onClick={() =>
            saved.filter((p) => p.stock > 0).forEach((p) => addToCart(p.id))
          }
        >
          {t("wishlist.addAll")}
        </button>
      </div>
      <div className="product-grid">
        {saved.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
