import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { useTranslation } from "react-i18next";
import "react-toastify/dist/ReactToastify.css";
import { ThemeProvider } from "./context/ThemeContext";
import { StoreProvider } from "./context/StoreProvider";
import { AuthProvider } from "./context/AuthProvider";
import AppRoutes from "./routes/AppRoutes";

export default function App() {
  const { i18n } = useTranslation();
  const rtl = i18n.language === "fa";
  return (
    <ThemeProvider>
      <AuthProvider>
        <StoreProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
          <ToastContainer
            position={rtl ? "top-left" : "top-right"}
            rtl={rtl}
            limit={3}
            theme="colored"
          />
        </StoreProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
