import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Moon,
  Sun,
  Search,
  User,
  Heart,
  ShoppingCart,
  Menu,
  X,
} from "lucide-react";
import { useTheme } from "../hooks/useTheme";
import { useStore } from "../hooks/useStore";
import { useAuth } from "../hooks/useAuth";
import SearchBox from "./SearchBox";
import { applyLanguage } from "../i18n";
import "./Navbar.css";

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const { totals, wishlist } = useStore();
  const { user } = useAuth();

  const switchLanguage = () => {
    const next = i18n.language === "fa" ? "en" : "fa";
    i18n.changeLanguage(next);
    applyLanguage(next);
  };

  const links = [
    { to: "/", label: t("nav.home") },
    { to: "/products", label: t("nav.products") },
    { to: "/categories", label: t("nav.categories") },
    { to: "/brands", label: t("nav.brands") },
    { to: "/about", label: t("nav.about") },
    { to: "/contact", label: t("nav.contact") },
  ];

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo">
          NEXORA
        </Link>

        <nav className={open ? "nav-links open" : "nav-links"}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <button aria-label="Search" onClick={() => setSearching(true)}>
            <Search size={20} />
          </button>
          <button
            aria-label="Language"
            className="lang-btn"
            onClick={switchLanguage}
          >
            {i18n.language === "fa" ? "EN" : "فا"}
          </button>
          <button
            aria-label={theme === "light" ? t("theme.dark") : t("theme.light")}
            onClick={toggleTheme}
          >
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <Link to="/wishlist" aria-label="Wishlist" className="icon-badge">
            <Heart size={20} />
            {wishlist.length > 0 && <span>{wishlist.length}</span>}
          </Link>
          <Link to="/cart" aria-label="Cart" className="icon-badge">
            <ShoppingCart size={20} />
            {totals.count > 0 && <span>{totals.count}</span>}
          </Link>
          <Link to={user ? "/profile" : "/login"} aria-label="Account">
            <User size={20} />
          </Link>
          <button
            className="menu-btn"
            aria-label="Menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {searching && <SearchBox onDone={() => setSearching(false)} />}
    </header>
  );
}
