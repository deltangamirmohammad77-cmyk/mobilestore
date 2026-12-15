import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./Footer.css";

const year = new Date().getFullYear();

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <strong className="footer-logo">NEXORA</strong>
          <p>{t("footer.about")}</p>
        </div>
        <div>
          <h4>{t("footer.shop")}</h4>
          <Link to="/products">{t("nav.products")}</Link>
          <Link to="/categories">{t("nav.categories")}</Link>
          <Link to="/brands">{t("nav.brands")}</Link>
        </div>
        <div>
          <h4>{t("footer.company")}</h4>
          <Link to="/about">{t("nav.about")}</Link>
          <Link to="/contact">{t("nav.contact")}</Link>
        </div>
      </div>
      <div className="container">
        <small>
          © {year} NEXORA. {t("footer.rights")}
        </small>
      </div>
    </footer>
  );
}
