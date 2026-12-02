import { Link } from "react-router-dom";
import { legalLinks } from "../../data/footer-links";

export default function Footer() {
  return (
    <footer className="bg-navy px-6 py-5 text-sm text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <p>© {new Date().getFullYear()} DIRECT · DILG</p>
        <nav className="flex gap-6">
          {legalLinks.map((link) => (
            <Link key={link.to} to={link.to}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
