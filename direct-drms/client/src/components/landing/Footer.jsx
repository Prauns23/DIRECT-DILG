import { Link } from "react-router-dom";
import { legalLinks } from "../../data/footer-links";

export default function Footer() {
  return (
    <footer className="bg-navy-section px-6 text-lg font-medium tracking-[-0.04em] text-white">
      <div className="mx-auto flex min-h-[89px] max-w-[1257px] flex-col items-center justify-center gap-4 py-6 md:flex-row md:justify-between md:py-0">
        <p>© {new Date().getFullYear()} DIRECT · DILG</p>
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 md:gap-0">
          {legalLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="md:w-[123px] md:text-center"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
