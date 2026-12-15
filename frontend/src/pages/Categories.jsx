import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Smartphone, Crown, Wallet, Gamepad2, Headphones } from "lucide-react";
import { products } from "../data/products";
import { formatNumber } from "../utils/format";
import "./Pages.css";

const items = [
  {
    key: "smartphone",
    to: "/products?type=smartphone",
    icon: Smartphone,
    count: (p) => p.type === "smartphone",
  },
  {
    key: "flagship",
    to: "/products?tag=flagship",
    icon: Crown,
    count: (p) => p.tag === "flagship",
  },
  {
    key: "budget",
    to: "/products?tag=budget",
    icon: Wallet,
    count: (p) => p.tag === "budget",
  },
  {
    key: "gaming",
    to: "/products?tag=gaming",
    icon: Gamepad2,
    count: (p) => p.tag === "gaming",
  },
  {
    key: "accessory",
    to: "/products?type=accessory",
    icon: Headphones,
    count: (p) => p.type === "accessory",
  },
];

export default function Categories() {
  const { t, i18n } = useTranslation();
  return (
    <div className="container page">
      <h1>{t("categories.title")}</h1>
      <div className="tile-grid">
        {items.map(({ key, to, icon: Icon, count }) => (
          <Link key={key} to={to} className="tile card">
            <Icon size={32} />
            <h3>{t(`categories.${key}`)}</h3>
            <p>
              {t("brands.products", {
                count: formatNumber(
                  products.filter(count).length,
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
