import { Link } from "react-router-dom";

const styles = {
  primary: "bg-navy text-white hover:bg-navy-light",
  outline: "border border-navy/30 text-navy hover:bg-white/60",
};

export default function Button({ to, variant = "primary", children }) {
  return (
    <Link
      to={to}
      className={`inline-block rounded-lg px-5 py-3 font-medium transition ${styles[variant]}`}
    >
      {children}
    </Link>
  );
}
