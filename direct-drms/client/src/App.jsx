import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import AuthLayout from "./components/auth/AuthLayout";
import SignIn from "./pages/auth/Signin";
import SignUp from "./pages/auth/Signup";
import { GuestRoute, ProtectedRoute } from "./auth/RouteGuards";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />

      {/* Only for signed-out visitors. AuthLayout keeps the carousel mounted */}
      <Route element={<GuestRoute />}>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
        </Route>
      </Route>

      {/* Only for signed-in users */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
      </Route>
    </Routes>
  );
}