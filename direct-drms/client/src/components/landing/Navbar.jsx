import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
      <Link to="/" className="text-xl font-bold text-navy">
        direct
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
