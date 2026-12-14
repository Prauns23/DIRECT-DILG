import { Link } from "react-router-dom";
import logo from "../../assets/images/direct-logo-3.png";
import AuthShowcase from "./AuthShowcase";

export default function AuthLayout({ children, slideStart = 0 }) {
  return (
    <div className="min-h-screen bg-sky lg:grid lg:grid-cols-2">
      {/* Left: logo and form */}
      <div className="relative flex min-h-screen flex-col items-center justify-center px-6 py-24 lg:py-12">
        <Link to="/" className="absolute top-[26px] left-8">
          <img src={logo} alt="DIRECT home" className="h-10 w-auto" />
        </Link>
        <div className="w-full max-w-[537px]">{children}</div>
      </div>

      {/* Right: carousel (desktop only) */}
      <div className="hidden py-8 pr-11 lg:block">
        <AuthShowcase startAt={slideStart} />
      </div>
    </div>
  );
}
