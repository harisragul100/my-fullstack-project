import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import heroImg from "../assets/hero.png";
import { siteConfig } from "../data/site";

export default function Hero() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block rounded-full bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-600">
            {siteConfig.tagline}
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            {siteConfig.heroTitle}{" "}
            <span className="text-blue-600">{siteConfig.heroHighlight}</span>
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-gray-600">
            {siteConfig.heroDescription}
          </p>

          <ul className="mt-6 space-y-2.5">
            {siteConfig.highlights.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm text-gray-700">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to={siteConfig.primaryCta.to}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-700"
            >
              <span>{siteConfig.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to={siteConfig.secondaryCta.to}
              className="inline-flex items-center rounded-lg border border-slate-200 px-6 py-3 font-medium text-gray-700 transition-colors hover:bg-slate-50"
            >
              {siteConfig.secondaryCta.label}
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-slate-200 pt-8">
            {siteConfig.stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                <div className="mt-1 text-xs text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <img
            src={heroImg}
            alt="Digital product engineering showcase"
            className="w-full max-w-lg rounded-2xl border border-slate-200 object-cover shadow-sm"
          />
        </div>
      </div>
    </section>
  );
}
