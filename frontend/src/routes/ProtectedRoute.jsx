import { useEffect } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";
import { useAuth } from "../hooks/useAuth";

export default function ProtectedRoute() {
  const { user } = useAuth();
  const { t } = useTranslation();
  const location = useLocation();

  useEffect(() => {
    if (!user)
      toast.warning(t("toast.loginRequired"), { toastId: "login-required" });
  }, [user, t]);

  if (!user)
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  return <Outlet />;
}
