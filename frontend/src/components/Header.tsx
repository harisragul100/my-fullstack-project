import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-blue-600">
          My First App
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-8">
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/about">About</Link>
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
