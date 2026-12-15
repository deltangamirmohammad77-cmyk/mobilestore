import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function PasswordInput({ id, name, value, onChange, invalid }) {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);
  return (
    <div className="password-wrap">
      <input
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        type={visible ? "text" : "password"}
        className={invalid ? "input invalid" : "input"}
        autoComplete="off"
      />
      <button
        type="button"
        onClick={() => setVisible(!visible)}
        aria-label={visible ? t("auth.hide") : t("auth.show")}
      >
        {visible ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
}
