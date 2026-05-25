import { Navigate, Outlet } from "react-router-dom";
import { getAuthToken } from "../../helpers/auth.jsx";
import { jwtDecode } from "jwt-decode";

/**
 * ProtectedRoute — wraps routes that require authentication and/or specific roles.
 * Usage in routes.jsx:
 *   element: <ProtectedRoute allowedRoles={["Admin"]} />
 *   children: [{ path: "/admin-dashboard", element: <AdminDashboard /> }]
 */
const ProtectedRoute = ({ allowedRoles }) => {
  const token = getAuthToken();

  // No token → redirect to login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  try {
    const decoded = jwtDecode(token);

    // Check role if allowedRoles is specified
    if (allowedRoles && allowedRoles.length > 0) {
      const userRole =
        decoded.role ||
        decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];

      if (!allowedRoles.includes(userRole)) {
        // Wrong role → redirect to home
        return <Navigate to="/" replace />;
      }
    }

    // Authenticated and authorized → render children via Outlet
    return <Outlet />;
  } catch {
    // Malformed token → redirect to login
    return <Navigate to="/login" replace />;
  }
};

export default ProtectedRoute;
