import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { isEmail } from "../utils/validate";
import "./Pages.css";

const empty = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const { t } = useTranslation();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const nameRef = useRef(null);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const found = {};
    if (!form.name.trim()) found.name = t("errors.required");
    if (!isEmail(form.email)) found.email = t("errors.email");
    if (!form.subject.trim()) found.subject = t("errors.required");
    if (form.message.trim().length < 10)
      found.message = t("errors.messageShort");
    setErrors(found);
    if (Object.keys(found).length) {
      toast.error(t("toast.fixForm"), { toastId: "contact-error" });
      return;
    }

    const old = JSON.parse(localStorage.getItem("messages") || "[]");
    localStorage.setItem(
      "messages",
      JSON.stringify([...old, { ...form, date: new Date().toISOString() }]),
    );
    toast.success(t("toast.messageSent"));
    setForm(empty);
    nameRef.current.focus();
  };

  const field = (name, type = "text") => (
    <div className="field">
      <label htmlFor={name}>{t(`contact.${name}`)}</label>
      {name === "message" ? (
        <textarea
          id={name}
          name={name}
          rows={5}
          className={errors[name] ? "input invalid" : "input"}
          value={form[name]}
          onChange={update}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          ref={name === "name" ? nameRef : null}
          className={errors[name] ? "input invalid" : "input"}
          value={form[name]}
          onChange={update}
        />
      )}
      {errors[name] && <span className="error-text">{errors[name]}</span>}
    </div>
  );

  return (
    <div className="container page">
      <h1>{t("contact.title")}</h1>
      <div className="contact-layout">
        <form onSubmit={submit} className="card form-card" noValidate>
          {field("name")}
          {field("email", "email")}
          {field("subject")}
          {field("message")}
          <button className="btn btn-primary">{t("contact.send")}</button>
        </form>
        <div className="card form-card">
          <h3>{t("contact.info")}</h3>
          <ul className="contact-list">
            <li>
              <Mail size={18} /> support@nexora.example
            </li>
            <li>
              <Phone size={18} /> 021-00000000
            </li>
            <li>
              <MapPin size={18} /> {t("contact.address")}
            </li>
            <li>
              <Clock size={18} /> {t("contact.hours")}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
