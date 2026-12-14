import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import AuthLayout from "./components/auth/AuthLayout";
import SignIn from "./pages/auth/Signin";
import SignUp from "./pages/auth/Signup";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />

      {/* AuthLayout stays on screen while /login and /signup swap inside it */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
      </Route>
    </Routes>
  );
}