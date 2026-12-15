import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import { useAuth } from "../hooks/useAuth";
import { formatPrice } from "../utils/format";
import "./Pages.css";

export default function Profile() {
  const { t, i18n } = useTranslation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const orders = JSON.parse(localStorage.getItem("orders") || "[]").filter(
    (o) => o.email === user.email,
  );
  const locale = i18n.language === "fa" ? "fa-IR" : "en-US";

  const exit = () => {
    logout();
    toast.info(t("toast.loggedOut"));
    navigate("/");
  };

  return (
    <div className="container page">
      <div className="section-head">
        <h1>{t("profile.title")}</h1>
        <button className="btn btn-outline btn-sm" onClick={exit}>
          {t("profile.logout")}
        </button>
      </div>
      <div className="card form-card">
        <p>
          <strong>{user.name}</strong>
        </p>
        <p>{user.email}</p>
        <p dir="ltr" style={{ textAlign: "start" }}>
          {user.phone}
        </p>
      </div>
      <h2 className="gap">{t("profile.orders")}</h2>
      {orders.length === 0 ? (
        <p>{t("profile.noOrders")}</p>
      ) : (
        <div className="orders">
          {orders.map((o) => (
            <div key={o.id} className="card form-card">
              <div className="order-head">
                <strong dir="ltr">{o.id}</strong>
                <span className="badge-inline status">
                  {t("profile.processing")}
                </span>
              </div>
              <p>{new Date(o.date).toLocaleDateString(locale)}</p>
              <ul>
                {o.items.map((i) => (
                  <li key={i.id + i.unit}>
                    {i.name} × {i.qty.toLocaleString(locale)}
                  </li>
                ))}
              </ul>
              <strong>{formatPrice(o.total, i18n.language)}</strong>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
