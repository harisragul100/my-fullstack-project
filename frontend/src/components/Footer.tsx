import { Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "../data/service";
import { siteConfig } from "../data/site";

function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Brand matching Header */}
          <div className="md:col-span-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-slate-900"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-yellow-500 text-slate-900 shadow-xs">
                <Zap className="h-4 w-4 fill-current" />
              </span>
              <span>{siteConfig.name}</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-500">
              {siteConfig.heroDescription}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Company</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-500">
              <li>
                <Link to="/" className="transition-colors hover:text-slate-900">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="transition-colors hover:text-slate-900"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="transition-colors hover:text-slate-900"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="transition-colors hover:text-slate-900"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services & Contact */}
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Services</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-500">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="transition-colors hover:text-slate-900"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="font-medium text-emerald-600 transition-colors hover:text-emerald-700"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>{siteConfig.copyright}</p>
          <p>{siteConfig.contact.location}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
