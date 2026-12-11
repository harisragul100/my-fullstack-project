import { ChevronDown, ChevronUp, Menu, X, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useMatch } from "react-router-dom";
import { services } from "../data/service";
import { siteConfig } from "../data/site";

export default function Header() {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isServicesActive = useMatch("/services/*");
  const menuRef = useRef<HTMLDivElement>(null);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors ${
      isActive ? "text-emerald-600" : "text-slate-500 hover:text-slate-900"
    }`;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMegaMenuOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMegaMenuOpen(false);
        setIsMobileMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="bg-white border-b border-slate-100">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-10">
        {/* Logo matching golden badge + bold dark brand */}
        <Link
          to="/"
          onClick={() => setIsMobileMenuOpen(false)}
          className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-slate-900"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-yellow-500 text-slate-900 shadow-xs">
            <Zap className="h-4 w-4 fill-current" />
          </span>
          <span>{siteConfig.name}</span>
        </Link>

        {/* Right-aligned Navigation & Outlined Pill CTA */}
        <div className="hidden items-center gap-9 md:flex">
          <nav className="flex items-center gap-8" aria-label="Main navigation">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>

            {/* Services Mega Menu */}
            <div
              ref={menuRef}
              className="relative"
              onMouseEnter={() => setIsMegaMenuOpen(true)}
              onMouseLeave={() => setIsMegaMenuOpen(false)}
            >
              <button
                type="button"
                aria-expanded={isMegaMenuOpen}
                onClick={() => setIsMegaMenuOpen((prev) => !prev)}
                className={`flex cursor-pointer items-center gap-1 text-sm font-medium transition-colors ${
                  isServicesActive
                    ? "text-emerald-600"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                <span>Services</span>
                {isMegaMenuOpen ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>

              {isMegaMenuOpen && (
                <div className="absolute right-0 top-full z-50 w-72 pt-3">
                  <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                    <Link
                      to="/services"
                      onClick={() => setIsMegaMenuOpen(false)}
                      className="block rounded-lg p-3 transition-colors hover:bg-emerald-50/70"
                    >
                      <div className="text-sm font-semibold text-slate-900">
                        All Services
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500">
                        Browse everything we build
                      </p>
                    </Link>

                    <div className="my-1 border-t border-slate-100" />

                    {services.map((service) => (
                      <Link
                        key={service.slug}
                        to={`/services/${service.slug}`}
                        onClick={() => setIsMegaMenuOpen(false)}
                        className="block rounded-lg p-3 transition-colors hover:bg-emerald-50/70"
                      >
                        <div className="text-sm font-medium text-slate-900">
                          {service.title}
                        </div>
                        <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                          {service.shortDescription}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>

            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Outlined Mint-Emerald Pill CTA */}
          <Link
            to="/contact"
            className="rounded-full border border-emerald-400 px-6 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-emerald-500 hover:bg-emerald-500 hover:text-white"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 md:hidden"
          aria-controls="mobile-menu"
          aria-expanded={isMobileMenuOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <nav
          id="mobile-menu"
          className="border-t border-slate-100 bg-white px-6 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-3">
            <NavLink
              to="/"
              end
              className={navLinkClass}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </NavLink>

            <div className="flex flex-col gap-2">
              <NavLink
                to="/services"
                end
                className={navLinkClass}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Services
              </NavLink>
              <div className="flex flex-col gap-1.5 border-l border-slate-200 pl-3">
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    className="py-1 text-xs text-slate-500 hover:text-emerald-600"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            </div>

            <NavLink
              to="/about"
              className={navLinkClass}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </NavLink>

            <NavLink
              to="/contact"
              className={navLinkClass}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </NavLink>

            <Link
              to="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full border border-emerald-400 px-6 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-emerald-500 hover:bg-emerald-500 hover:text-white"
            >
              Get Started
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
