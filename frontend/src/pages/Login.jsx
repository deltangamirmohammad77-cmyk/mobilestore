import { useRef, useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import { useAuth } from "../hooks/useAuth";
import { isEmail } from "../utils/validate";
import PasswordInput from "../components/PasswordInput";
import "./Auth.css";

export default function Login() {
  const { t } = useTranslation();
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const emailRef = useRef(null);
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [forgot, setForgot] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    emailRef.current?.focus();
  }, []);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    const found = {};
    if (!isEmail(form.email)) found.email = t("errors.email");
    if (!form.password) found.password = t("errors.required");
    setErrors(found);
    if (Object.keys(found).length)
      return toast.error(t("toast.fixForm"), { toastId: "login-form" });

    if (forgot) {
      toast.info(t("toast.resetSent"));
      return setForgot(false);
    }
    setBusy(true);
    const result = await login(form);
    setBusy(false);
    if (!result.ok)
      return toast.error(t("toast.loginFail"), { toastId: "login-fail" });
    toast.success(t("toast.loginOk"));
    navigate(location.state?.from || "/", { replace: true });
  }

  return (
    <div className="auth-page">
      <form className="auth-form card" onSubmit={submit} noValidate>
        <h1>{forgot ? t("auth.forgotTitle") : t("auth.loginTitle")}</h1>
        {forgot && <p>{t("auth.forgotText")}</p>}
        <div className="field">
          <label htmlFor="email">{t("auth.email")}</label>
          <input
            id="email"
            name="email"
            type="email"
            ref={emailRef}
            className={errors.email ? "input invalid" : "input"}
            value={form.email}
            onChange={update}
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>
        {!forgot && (
          <>
            <div className="field">
              <label htmlFor="password">{t("auth.password")}</label>
              <PasswordInput
                id="password"
                name="password"
                value={form.password}
                onChange={update}
                invalid={errors.password}
              />
              {errors.password && (
                <span className="error-text">{errors.password}</span>
              )}
            </div>
            <div className="auth-row">
              <label className="check">
                <input type="checkbox" defaultChecked /> {t("auth.remember")}
              </label>
              <button
                type="button"
                className="link-btn"
                onClick={() => setForgot(true)}
              >
                {t("auth.forgot")}
              </button>
            </div>
          </>
        )}
        <button className="btn btn-primary" disabled={busy}>
          {forgot ? t("auth.send") : t("auth.login")}
        </button>
        <p className="auth-switch">
          {t("auth.noAccount")} <Link to="/register">{t("auth.register")}</Link>
        </p>
        <small className="note">{t("auth.demoNote")}</small>
      </form>
    </div>
  );
}
