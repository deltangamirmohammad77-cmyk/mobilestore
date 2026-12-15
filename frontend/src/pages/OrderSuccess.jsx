import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { CheckCircle2 } from "lucide-react";

export default function OrderSuccess() {
  const { id } = useParams();
  const { t } = useTranslation();
  return (
    <div className="container empty-state">
      <CheckCircle2 size={56} color="var(--success)" />
      <h2>{t("checkout.successTitle")}</h2>
      <p>
        {t("checkout.successText")} <strong dir="ltr">{id}</strong>
      </p>
      <Link to="/profile" className="btn btn-primary">
        {t("checkout.viewOrders")}
      </Link>
    </div>
  );
}
