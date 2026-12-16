import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "./useAuth";

// Pages that need a signed-in user. Add roles to limit it, e.g. roles={["ADMIN"]}.
export function ProtectedRoute({ roles }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Wait for saved-session lookup before deciding whether the visitor is signed in.
  if (loading) return null;
  // Remember the requested page so GuestRoute can send the user back after login.
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  // Optional role check for pages limited to specific user roles.
  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }
  // Render the protected child route when the user is allowed through.
  return <Outlet />;
}

// Sign in / Sign up pages: signed-in users go to the dashboard instead
export function GuestRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Avoid briefly showing a guest page while a saved session is being checked.
  if (loading) return null;
  if (user) {
    // Return to the original protected URL when possible; otherwise use the dashboard.
    const target = location.state?.from?.pathname ?? "/dashboard";
    return <Navigate to={target} replace />;
  }
  // Signed-out visitors can render sign-in and sign-up pages.
  return <Outlet />;
}
