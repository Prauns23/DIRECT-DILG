import { Link, Outlet } from "react-router-dom";
import logo from "../../assets/images/direct-logo-3.png";
import AuthShowcase from "./AuthShowcase";

// 0.8 = 20% smaller. Change this one number to resize the whole auth page.
const AUTH_ZOOM = 0.8;

export default function AuthLayout() {
  return (
    <div
      className="bg-sky lg:grid lg:grid-cols-2"
      style={{ zoom: AUTH_ZOOM, minHeight: `calc(100dvh / ${AUTH_ZOOM})` }}
    >
      {/* Left: logo and the form (Sign in or Sign up) */}
      <div className="relative flex min-h-[inherit] flex-col items-center justify-center px-6 py-24 lg:py-12">
        <Link to="/" className="absolute top-[26px] left-8">
          <img src={logo} alt="DIRECT home" className="h-10 w-auto" />
        </Link>
        <div className="w-full max-w-[640px]">
          <Outlet />
        </div>
      </div>

      {/* Right: carousel (desktop only). Stays mounted when the route changes */}
      <div className="hidden py-8 pr-11 lg:mr-18 lg:block">
        <AuthShowcase />
      </div>
    </div>
  );
}
