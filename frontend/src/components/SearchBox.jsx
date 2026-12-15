import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Search, X } from "lucide-react";
import { products } from "../data/products";
import "./SearchBox.css";

export default function SearchBox({ onDone }) {
  const { t } = useTranslation();
  const [text, setText] = useState("");
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const suggestions = useMemo(() => {
    const q = text.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter((p) => `${p.name} ${p.brand} ${p.type}`.toLowerCase().includes(q))
      .slice(0, 5);
  }, [text]);

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    navigate(`/products?q=${encodeURIComponent(text.trim())}`);
    onDone();
  };

  const open = (id) => {
    navigate(`/products/${id}`);
    onDone();
  };

  return (
    <div className="search-box">
      <form onSubmit={submit} className="search-form">
        <Search size={18} />
        <input
          ref={inputRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t("search.placeholder")}
        />
        {text && (
          <button
            type="button"
            onClick={() => {
              setText("");
              inputRef.current.focus();
            }}
            aria-label={t("search.clear")}
          >
            <X size={16} />
          </button>
        )}
        <button type="button" onClick={onDone} className="search-close">
          {t("search.close")}
        </button>
      </form>
      {text.trim() && (
        <ul className="suggestions card">
          {suggestions.length === 0 && (
            <li className="no-result">{t("search.none")}</li>
          )}
          {suggestions.map((p) => (
            <li key={p.id}>
              <button onClick={() => open(p.id)}>
                {p.name} <small>{p.brand}</small>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
