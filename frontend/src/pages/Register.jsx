import { useRef, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import { useAuth } from "../hooks/useAuth";
import { isEmail, isPhone } from "../utils/validate";
import PasswordInput from "../components/PasswordInput";
import "./Auth.css";

export default function Register() {
  const { t } = useTranslation();
  const { register } = useAuth();
  const navigate = useNavigate();
  const nameRef = useRef(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    nameRef.current?.focus();
  }, []);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    const found = {};
    if (!form.name.trim()) found.name = t("errors.required");
    if (!isEmail(form.email)) found.email = t("errors.email");
    if (!isPhone(form.phone)) found.phone = t("errors.phone");
    if (form.password.length < 6) found.password = t("errors.passwordShort");
    if (form.confirm !== form.password)
      found.confirm = t("errors.passwordMatch");
    setErrors(found);
    if (Object.keys(found).length)
      return toast.error(t("toast.registerFail"), { toastId: "register-fail" });

    setBusy(true);
    const result = await register(form);
    setBusy(false);
    if (!result.ok)
      return toast.error(t("toast.emailExists"), { toastId: "email-exists" });
    toast.success(t("toast.registerOk"));
    navigate("/", { replace: true });
  }

  const text = (name, type = "text") => (
    <div className="field">
      <label htmlFor={name}>{t(`auth.${name}`)}</label>
      <input
        id={name}
        name={name}
        type={type}
        ref={name === "name" ? nameRef : null}
        className={errors[name] ? "input invalid" : "input"}
        value={form[name]}
        onChange={update}
      />
      {errors[name] && <span className="error-text">{errors[name]}</span>}
    </div>
  );
  const secret = (name) => (
    <div className="field">
      <label htmlFor={name}>{t(`auth.${name}`)}</label>
      <PasswordInput
        id={name}
        name={name}
        value={form[name]}
        onChange={update}
        invalid={errors[name]}
      />
      {errors[name] && <span className="error-text">{errors[name]}</span>}
    </div>
  );

  return (
    <div className="auth-page">
      <form className="auth-form card" onSubmit={submit} noValidate>
        <h1>{t("auth.registerTitle")}</h1>
        {text("name")}
        {text("email", "email")}
        {text("phone", "tel")}
        {secret("password")}
        {secret("confirm")}
        <button className="btn btn-primary" disabled={busy}>
          {t("auth.register")}
        </button>
        <p className="auth-switch">
          {t("auth.haveAccount")} <Link to="/login">{t("auth.login")}</Link>
        </p>
        <small className="note">{t("auth.demoNote")}</small>
      </form>
    </div>
  );
}
