import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { SlidersHorizontal, X } from "lucide-react";
import { products } from "../data/products";
import { formatNumber } from "../utils/format";
import ProductCard from "../components/ProductCard";
import FilterPanel from "../components/FilterPanel";
import "./Products.css";

const sizeRange = { s: [0, 6.3], m: [6.3, 6.7], l: [6.7, 99] };

export default function Products() {
  const { t, i18n } = useTranslation();
  const [params, setParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const toggleBrand = (brand) => {
    const list = (params.get("brand") || "").split(",").filter(Boolean);
    const next = list.includes(brand)
      ? list.filter((b) => b !== brand)
      : [...list, brand];
    setParam("brand", next.join(","));
  };

  const reset = () => setParams({}, { replace: true });

  const query = params.toString();
  const filtered = useMemo(() => {
    const p = new URLSearchParams(query);
    const q = (p.get("q") || "").trim().toLowerCase();
    const brandList = (p.get("brand") || "").split(",").filter(Boolean);
    const min = Number(p.get("min")) || 0;
    const max = Number(p.get("max")) || Infinity;
    const ram = Number(p.get("ram")) || 0;
    const storage = Number(p.get("storage")) || 0;
    const rating = Number(p.get("rating")) || 0;
    const size = sizeRange[p.get("size")];

    const list = products.filter((item) => {
      if (
        q &&
        !`${item.name} ${item.brand} ${item.type} ${item.tag} ${item.kind || ""}`
          .toLowerCase()
          .includes(q)
      )
        return false;
      if (p.get("type") && item.type !== p.get("type")) return false;
      if (p.get("tag") && item.tag !== p.get("tag")) return false;
      if (brandList.length && !brandList.includes(item.brand)) return false;
      if (item.price < min || item.price > max) return false;
      if (p.get("stock") === "1" && item.stock === 0) return false;
      if (item.rating < rating) return false;

      if (ram && !(item.ram >= ram)) return false;
      if (storage && !item.storages?.includes(storage)) return false;
      if (p.get("os") && item.os !== p.get("os")) return false;
      if (size && !(item.screen >= size[0] && item.screen < size[1]))
        return false;
      return true;
    });

    const sort = p.get("sort") || "popular";
    const sorters = {
      popular: (a, b) => b.sold - a.sold,
      new: (a, b) => Number(b.isNew) - Number(a.isNew),
      cheap: (a, b) => a.price - b.price,
      expensive: (a, b) => b.price - a.price,
      rating: (a, b) => b.rating - a.rating,
    };
    return [...list].sort(sorters[sort] || sorters.popular);
  }, [query]);

  const activeFilters = [...params.entries()].filter(
    ([key, value]) => value && key !== "sort",
  );
  const removeFilter = (key, value) => {
    if (key === "brand") toggleBrand(value);
    else setParam(key, "");
  };
  const chipText = (key, value) => {
    if (key === "brand") return value;
    if (key === "stock") return t("filters.onlyInStock");
    if (key === "type" || key === "tag") return t(`categories.${value}`);
    if (key === "q") return `"${value}"`;
    const label = key === "size" ? "screen" : key;
    return `${t(`filters.${label}`, { defaultValue: key })}: ${value}`;
  };
  const chips = activeFilters.flatMap(([key, value]) =>
    key === "brand"
      ? value
          .split(",")
          .filter(Boolean)
          .map((v) => [key, v])
      : [[key, value]],
  );
  const q = params.get("q");

  return (
    <div className="container products-page">
      <div className="products-head">
        <div>
          <h1>{q ? t("products.for", { q }) : t("products.title")}</h1>
          <p>
            {t("products.results", {
              count: formatNumber(filtered.length, i18n.language),
            })}
          </p>
        </div>
        <div className="products-tools">
          <button
            className="btn btn-outline btn-sm filter-toggle"
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal size={16} /> {t("products.filters")}
          </button>
          <select
            className="input sort"
            value={params.get("sort") || "popular"}
            onChange={(e) => setParam("sort", e.target.value)}
            aria-label={t("products.sort")}
          >
            <option value="popular">{t("products.sortPopular")}</option>
            <option value="new">{t("products.sortNew")}</option>
            <option value="cheap">{t("products.sortCheap")}</option>
            <option value="expensive">{t("products.sortExpensive")}</option>
            <option value="rating">{t("products.sortRating")}</option>
          </select>
        </div>
      </div>

      {chips.length > 0 && (
        <div className="chips">
          {chips.map(([key, value]) => (
            <button
              key={`${key}-${value}`}
              className="chip"
              onClick={() => removeFilter(key, value)}
            >
              {chipText(key, value)} <X size={14} />
            </button>
          ))}
        </div>
      )}

      <div className="products-layout">
        <div className={showFilters ? "filters-wrap open" : "filters-wrap"}>
          <FilterPanel
            params={params}
            setParam={setParam}
            toggleBrand={toggleBrand}
            reset={reset}
          />
        </div>
        <div>
          {filtered.length === 0 ? (
            <div className="empty-state">
              <h2>{t("products.empty")}</h2>
              <p>{t("products.emptyHint")}</p>
              <button className="btn btn-primary" onClick={reset}>
                {t("filters.reset")}
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {filtered.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
