import { ChevronDown, ChevronUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";

const serviceItems = [
  {
    title: "All Services",
    description: "Explore our full suite of capabilities.",
    to: "/services",
  },
  {
    title: "Web Development",
    description: "Modern full-stack React and TypeScript apps.",
    to: "/services",
  },
  {
    title: "UI / UX Design",
    description: "Clean, responsive interfaces built with Tailwind.",
    to: "/services",
  },
  {
    title: "Consulting",
    description: "Architecture reviews and technical guidance.",
    to: "/contact",
  },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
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
        <Link to="/" className="text-2xl font-bold text-blue-600">
          My First App
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-8">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          {/* Mega Menu */}
          <div ref={menuRef} className="relative">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setIsOpen((prev) => !prev)}
              className="flex items-center gap-1 text-gray-600 hover:text-blue-600 cursor-pointer"
            >
              <span>Services</span>
              <span>
                {isOpen ? (
                  <ChevronDown className="w-4 h-4 inline-block" />
                ) : (
                  <ChevronUp className="w-4 h-4 inline-block" />
                )}
              </span>
            </button>

            {isOpen && (
              <div className="absolute left-1/2 top-full z-50 mt-4 w-[460px] -translate-x-1/2 rounded-xl border border-slate-200 bg-white p-4 shadow-lg">
                <div className="grid grid-cols-2 gap-3">
                  {serviceItems.map((item) => (
                    <Link
                      key={item.title}
                      to={item.to}
                      onClick={() => setIsOpen(false)}
                      className="rounded-lg p-3 transition-colors hover:bg-slate-50"
                    >
                      <div className="text-sm font-semibold text-gray-900">
                        {item.title}
                      </div>
                      <p className="mt-1 text-xs text-gray-500">
                        {item.description}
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
