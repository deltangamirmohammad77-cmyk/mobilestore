import { Star } from "lucide-react";
import { formatNumber } from "../utils/format";
import { useTranslation } from "react-i18next";

export default function Rating({ value, count }) {
  const { i18n } = useTranslation();
  return (
    <span className="rating">
      <Star size={14} fill="#f5a623" color="#f5a623" />
      <b>{value.toLocaleString(i18n.language === "fa" ? "fa-IR" : "en-US")}</b>
      {count !== undefined && (
        <small>({formatNumber(count, i18n.language)})</small>
      )}
    </span>
  );
}
