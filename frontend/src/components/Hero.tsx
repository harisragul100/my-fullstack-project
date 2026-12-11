import { Link } from "react-router-dom";
import heroIsometric from "../assets/hero-isometric.svg";
import { heroContent } from "../data/hero";
import { siteConfig } from "../data/site";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white py-12 lg:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 sm:px-10 lg:grid-cols-12">
        {/* Left copy + gradient pill CTA matching reference screenshot */}
        <div className="lg:col-span-5">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">{heroContent.eyebrow}</p>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-700 leading-[1.15] sm:text-5xl">
            {heroContent.title}
            <span className="block text-slate-800">{heroContent.highlight}</span>
          </h1>

          <p className="mt-5 text-sm leading-relaxed text-slate-500 sm:text-base">
            {siteConfig.heroDescription}
          </p>

          <div className="mt-8">
            <Link
              to={siteConfig.secondaryCta.to}
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#8BE86E] to-[#42D68A] px-9 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-400/30 transition-all hover:brightness-105"
            >
              {siteConfig.secondaryCta.label}
            </Link>
          </div>
        </div>

        {/* Right custom isometric illustration */}
        <div className="flex justify-center lg:col-span-7 lg:justify-end">
          <img
            src={heroIsometric}
            alt={heroContent.imageAlt}
            className="w-full max-w-2xl object-contain"
          />
        </div>
      </div>
    </section>
  );
}
