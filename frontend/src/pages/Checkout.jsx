import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import { useStore } from "../hooks/useStore";
import { useAuth } from "../hooks/useAuth";
import { formatPrice, formatNumber } from "../utils/format";
import { isPhone } from "../utils/validate";
import "./Cart.css";
import "./Pages.css";

export default function Checkout() {
  const { t, i18n } = useTranslation();
  const { cartLines, totals, clearCart } = useStore();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: user.name,
    phone: user.phone,
    city: "",
    street: "",
    postal: "",
  });
  const [errors, setErrors] = useState({});
  const price = (n) => formatPrice(n, i18n.language);

  if (cartLines.length === 0) return <Navigate to="/cart" replace />;
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const found = {};
    if (!form.name.trim()) found.name = t("errors.required");
    if (!isPhone(form.phone)) found.phone = t("errors.phone");
    if (!form.city.trim()) found.city = t("errors.required");
    if (form.street.trim().length < 8) found.street = t("errors.required");
    if (!/^\d{10}$/.test(form.postal.trim()))
      found.postal = t("errors.required");
    setErrors(found);
    if (Object.keys(found).length)
      return toast.error(t("toast.fixForm"), { toastId: "checkout-form" });

    const id = `NX${Date.now().toString().slice(-8)}`;
    const order = {
      id,
      email: user.email,
      date: new Date().toISOString(),
      status: "processing",
      total: totals.total,
      address: form,
      items: cartLines.map((l) => ({
        id: l.id,
        name: l.product.name,
        qty: l.qty,
        unit: l.unit,
      })),
    };
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    localStorage.setItem("orders", JSON.stringify([order, ...orders]));
    clearCart();
    toast.success(t("toast.orderOk"));
    navigate(`/order-success/${id}`, { replace: true });
  };

  const labelFor = (name) =>
    name === "name"
      ? t("auth.name")
      : name === "phone"
        ? t("auth.phone")
        : t(`checkout.${name}`);
  const field = (name) => (
    <div className="field">
      <label htmlFor={name}>{labelFor(name)}</label>
      <input
        id={name}
        name={name}
        className={errors[name] ? "input invalid" : "input"}
        value={form[name]}
        onChange={update}
      />
      {errors[name] && <span className="error-text">{errors[name]}</span>}
    </div>
  );

  return (
    <div className="container cart-page">
      <h1>{t("checkout.title")}</h1>
      <div className="cart-layout">
        <form
          id="checkout"
          onSubmit={submit}
          className="card form-card"
          noValidate
        >
          <h3>{t("checkout.customer")}</h3>
          {field("name")}
          {field("phone")}
          <h3>{t("checkout.address")}</h3>
          {field("city")}
          {field("street")}
          {field("postal")}
          <h3>{t("checkout.payment")}</h3>
          <p>{t("checkout.paymentNote")}</p>
        </form>
        <aside className="summary card">
          <h3>{t("cart.summary")}</h3>
          {cartLines.map((l) => (
            <div key={l.key} className="row">
              <span>
                {l.product.name} × {formatNumber(l.qty, i18n.language)}
              </span>
              <span>{price(l.unit * l.qty)}</span>
            </div>
          ))}
          <div className="row">
            <span>{t("cart.shipping")}</span>
            <span>
              {totals.shipping ? price(totals.shipping) : t("cart.free")}
            </span>
          </div>
          <div className="row total">
            <span>{t("cart.total")}</span>
            <strong>{price(totals.total)}</strong>
          </div>
          <button form="checkout" className="btn btn-primary">
            {t("checkout.place")}
          </button>
        </aside>
      </div>
    </div>
  );
}
