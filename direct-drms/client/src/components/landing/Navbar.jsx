import { Link } from "react-router-dom";
import logo from "../../assets/images/direct-logo-3.png";


export default function Navbar() {
  return (
    <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
      <Link to="/">
        <img src={logo} alt="DIRECT logo" className="h-9 w-auto pt-0.5 m-0" />
      </Link>
      <div className="flex gap-2">
        <Link
          to="/login"
          className="rounded-md bg-gray-300 px-3 py-1 text-sm text-navy"
        >
          Login
        </Link>
        <Link
          to="/signup"
          className="rounded-md bg-navy px-3 py-1 text-sm text-white"
        >
          Signup
        </Link>
      </div>
    </header>
  );
}
