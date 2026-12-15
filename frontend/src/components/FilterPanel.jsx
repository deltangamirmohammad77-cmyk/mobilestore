import { useTranslation } from "react-i18next";
import { brands } from "../data/products";
import { storageLabel } from "../utils/format";
import "./FilterPanel.css";

const rams = [4, 6, 8, 12, 16];
const storages = [128, 256, 512, 1024];
const sizes = ["s", "m", "l"];

export default function FilterPanel({ params, setParam, toggleBrand, reset }) {
  const { t } = useTranslation();
  const selectedBrands = (params.get("brand") || "").split(",").filter(Boolean);
  const sizeText = { s: '< 6.3"', m: '6.3" – 6.7"', l: '> 6.7"' };

  return (
    <aside className="filter-panel card">
      <div className="filter-head">
        <h3>{t("products.filters")}</h3>
        <button className="link-btn" onClick={reset}>
          {t("filters.reset")}
        </button>
      </div>

      <div className="filter-group">
        <h4>{t("filters.type")}</h4>
        <select
          className="input"
          value={params.get("type") || ""}
          onChange={(e) => setParam("type", e.target.value)}
        >
          <option value="">{t("filters.all")}</option>
          <option value="smartphone">{t("categories.smartphone")}</option>
          <option value="accessory">{t("categories.accessory")}</option>
        </select>
      </div>

      <div className="filter-group">
        <h4>{t("filters.brand")}</h4>
        {brands.map((b) => (
          <label key={b} className="check">
            <input
              type="checkbox"
              checked={selectedBrands.includes(b)}
              onChange={() => toggleBrand(b)}
            />{" "}
            {b}
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h4>{t("filters.price")}</h4>
        <div className="price-inputs">
          <input
            className="input"
            type="number"
            min="0"
            placeholder={t("filters.min")}
            value={params.get("min") || ""}
            onChange={(e) => setParam("min", e.target.value)}
          />
          <input
            className="input"
            type="number"
            min="0"
            placeholder={t("filters.max")}
            value={params.get("max") || ""}
            onChange={(e) => setParam("max", e.target.value)}
          />
        </div>
      </div>

      <div className="filter-group">
        <h4>{t("filters.ram")}</h4>
        <select
          className="input"
          value={params.get("ram") || ""}
          onChange={(e) => setParam("ram", e.target.value)}
        >
          <option value="">{t("filters.any")}</option>
          {rams.map((r) => (
            <option key={r} value={r}>
              {r}GB {t("filters.andUp")}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <h4>{t("filters.storage")}</h4>
        <select
          className="input"
          value={params.get("storage") || ""}
          onChange={(e) => setParam("storage", e.target.value)}
        >
          <option value="">{t("filters.any")}</option>
          {storages.map((s) => (
            <option key={s} value={s}>
              {storageLabel(s)}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <h4>{t("filters.os")}</h4>
        <select
          className="input"
          value={params.get("os") || ""}
          onChange={(e) => setParam("os", e.target.value)}
        >
          <option value="">{t("filters.any")}</option>
          <option value="iOS">iOS</option>
          <option value="Android">Android</option>
        </select>
      </div>

      <div className="filter-group">
        <h4>{t("filters.screen")}</h4>
        <select
          className="input"
          value={params.get("size") || ""}
          onChange={(e) => setParam("size", e.target.value)}
        >
          <option value="">{t("filters.any")}</option>
          {sizes.map((s) => (
            <option key={s} value={s}>
              {sizeText[s]}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <h4>{t("filters.rating")}</h4>
        <select
          className="input"
          value={params.get("rating") || ""}
          onChange={(e) => setParam("rating", e.target.value)}
        >
          <option value="">{t("filters.any")}</option>
          {[4.5, 4, 3].map((r) => (
            <option key={r} value={r}>
              {r} {t("filters.andUp")}
            </option>
          ))}
        </select>
      </div>

      <label className="check">
        <input
          type="checkbox"
          checked={params.get("stock") === "1"}
          onChange={(e) => setParam("stock", e.target.checked ? "1" : "")}
        />{" "}
        {t("filters.onlyInStock")}
      </label>
    </aside>
  );
}
