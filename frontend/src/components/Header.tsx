import { ChevronDown, ChevronUp, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useMatch } from "react-router-dom";

const megaMenuItems = [
  { label: "All Services", to: "/services" },
  { label: "Web Development", to: "/services/web-development" },
  { label: "Mobile Development", to: "/services/mobile-development" },
  { label: "Cloud Solutions", to: "/services/cloud" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const isServicesActive = useMatch("/services/*");
  const menuRef = useRef<HTMLDivElement>(null);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? "text-blue-600"
      : "text-gray-600 hover:text-blue-600";

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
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
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-2xl font-bold text-blue-600"
        >
          <Zap className="w-6 h-6" />
          <span>My First App</span>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-8">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          {/* Mega Menu */}
          <div
            ref={menuRef}
            className="relative"
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setIsOpen((prev) => !prev)}
              className={`flex items-center gap-1 cursor-pointer ${
                isServicesActive
                  ? "text-blue-600"
                  : "text-gray-600 hover:text-blue-600"
              }`}
            >
              Services
              <span>
                {isOpen ? (
                  <ChevronDown className="w-4 h-4 inline-block" />
                ) : (
                  <ChevronUp className="w-4 h-4 inline-block" />
                )}
              </span>
            </button>

            {isOpen && (
              <div className="absolute top-full left-0 pt-2 w-64 z-50">
                <div className="bg-white border border-slate-200 rounded-lg shadow-lg p-2">
                  {megaMenuItems.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setIsOpen(false)}
                      className="block p-3 rounded-md hover:bg-slate-100"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
        </nav>

        {/* CTA */}
        <Link
          to="/contact"
          className="bg-blue-600 text-white px-5 py-3 rounded-lg"
        >
          Get in touch
        </Link>
      </div>
    </header>
  );
}
