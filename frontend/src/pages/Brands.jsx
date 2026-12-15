import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { brands, products } from "../data/products";
import { formatNumber } from "../utils/format";
import "./Pages.css";

export default function Brands() {
  const { t, i18n } = useTranslation();
  return (
    <div className="container page">
      <h1>{t("brands.title")}</h1>
      <div className="tile-grid">
        {brands.map((brand) => (
          <Link
            key={brand}
            to={`/products?brand=${brand}`}
            className="tile card"
          >
            <h2 className="brand-name">{brand}</h2>
            <p>
              {t("brands.products", {
                count: formatNumber(
                  products.filter((p) => p.brand === brand).length,
                  i18n.language,
                ),
              })}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
