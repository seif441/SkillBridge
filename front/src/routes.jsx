import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "./App.jsx";
import Home from "./pages/public/Home.jsx";
import { Login } from "./pages/login/login.jsx";
import { Register } from "./pages/register/register.jsx";
import { ForgetPassword } from "./pages/forget-password/forget-password.jsx";
import { ProviderDashboard } from "./pages/dashboard/provider-dashboard/providerdashboard.jsx";
import ProviderChatPage from "./pages/provider/ProviderChatPage.jsx";
import { AdminDashboard } from "./pages/dashboard/admin-dashboard/admin-dashboard.jsx";
import Categories from "./pages/public/Categories.jsx";
import Services from "./pages/public/Services.jsx";
import ServiceDetail from "./pages/public/ServiceDetail.jsx";
import ChatPage from "./pages/client/ChatPage.jsx";
import ProtectedRoute from "./components/common/ProtectedRoute.jsx";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      // ── Public Pages ──────────────────────────────────────
      { path: "/", element: <Home /> },
      { path: "/categories", element: <Categories /> },
      { path: "/services", element: <Services /> },
      { path: "/services/:id", element: <ServiceDetail /> },
      { path: "/chat", element: <ChatPage /> },

      // ── Auth Pages ────────────────────────────────────────
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
      { path: "/forget-password", element: <ForgetPassword /> },

      // ── Protected: Admin Only ─────────────────────────────
      {
        element: <ProtectedRoute allowedRoles={["Admin"]} />,
        children: [
          { path: "/admin-dashboard", element: <AdminDashboard /> },
        ],
      },

      // ── Protected: Service Provider Only ─────────────────
      {
        element: <ProtectedRoute allowedRoles={["ServiceProvider"]} />,
        children: [
          { path: "/provider", element: <ProviderDashboard /> },
          { path: "/provider-chat", element: <ProviderChatPage /> },
        ],
      },

      // ── Fallback ──────────────────────────────────────────
      { path: "*", element: <Navigate to="/" /> },
    ],
  },
]);
