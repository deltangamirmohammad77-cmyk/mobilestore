import { useTranslation } from "react-i18next";
import { Target, Eye, Mail, Phone, MapPin } from "lucide-react";
import "./Pages.css";

export default function About() {
  const { t } = useTranslation();
  return (
    <div className="container page">
      <h1>{t("about.title")}</h1>
      <p className="lead">{t("about.intro")}</p>

      <div className="tile-grid two">
        <div className="tile card">
          <Target size={28} />
          <h3>{t("about.mission")}</h3>
          <p>{t("about.missionText")}</p>
        </div>
        <div className="tile card">
          <Eye size={28} />
          <h3>{t("about.vision")}</h3>
          <p>{t("about.visionText")}</p>
        </div>
      </div>

      <h2 className="gap">{t("about.values")}</h2>
      <ul className="values">
        {["v1", "v2", "v3", "v4"].map((v) => (
          <li key={v} className="card">
            {t(`about.${v}`)}
          </li>
        ))}
      </ul>

      <h2 className="gap">{t("about.contactTitle")}</h2>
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
      </ul>
    </div>
  );
}
