export function formatPrice(price, lang) {
  const locale = lang === "fa" ? "fa-IR" : "en-US";
  const unit = lang === "fa" ? "تومان" : "Toman";
  return `${price.toLocaleString(locale)} ${unit}`;
}

export function formatNumber(n, lang) {
  return n.toLocaleString(lang === "fa" ? "fa-IR" : "en-US");
}

export function discountPercent(price, oldPrice) {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

export function storageLabel(gb) {
  return gb >= 1024 ? `${gb / 1024}TB` : `${gb}GB`;
}
export const imgUrl = (path) =>
  import.meta.env.BASE_URL + path.replace(/^\//, “”);
