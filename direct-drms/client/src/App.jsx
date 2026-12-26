import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Homepage from "./pages/Homepage";
import ComingSoon from "./pages/ComingSoon";
import AuthLayout from "./components/auth/AuthLayout";
import DashboardLayout from "./components/dashboard/DashboardLayout";
import SignIn from "./pages/auth/Signin";
import SignUp from "./pages/auth/Signup";
import { GuestRoute, ProtectedRoute } from "./auth/RouteGuards";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />

      <Route element={<GuestRoute />}>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
        </Route>
      </Route>

      {/* Signed-in area: the sidebar stays while the page changes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Homepage />} />
          <Route path="/workspace" element={<ComingSoon title="Workspace" />} />
          <Route
            path="/notifications"
            element={<ComingSoon title="Notifications" />}
          />
          <Route path="/settings" element={<ComingSoon title="Settings" />} />

          {/* Admin only */}
          <Route element={<ProtectedRoute roles={["ADMIN"]} />}>
            <Route
              path="/controls"
              element={<ComingSoon title="User & Controls" />}
            />
          </Route>
        </Route>
      </Route>
    </Routes>
  );
}
