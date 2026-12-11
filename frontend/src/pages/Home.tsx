import { ArrowRight, Star } from "lucide-react";
import { Link } from "react-router-dom";
import platformIsometric from "../assets/platform-isometric.svg";
import Hero from "../components/Hero";
import { services } from "../data/service";
import { siteConfig } from "../data/site";
import { testimonials } from "../data/testimonials";
import { works } from "../data/works";

function Home() {
  return (
    <div className="bg-white">
      <Hero />

      {/* Stats Strip */}
      <section className="border-y border-slate-100 bg-slate-50/60 py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 text-center sm:grid-cols-3 sm:px-10">
          {siteConfig.stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl font-extrabold text-slate-800">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-slate-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-600">
              What We Build
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-800">
              Our Services
            </h2>
            <p className="mt-3 text-slate-500">
              End-to-end engineering capabilities designed to take your product
              from concept to production.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-emerald-400 hover:shadow-md"
              >
                <h3 className="text-lg font-semibold text-slate-900 group-hover:text-emerald-600">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {service.shortDescription}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Platform & Recent Work */}
      <section className="bg-slate-50/70 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-block rounded-full bg-amber-50 px-3.5 py-1 text-xs font-semibold text-amber-600">
                Recent Work
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-800">
                Built for Speed &amp; Scale
              </h2>
              <p className="mt-3 text-slate-500">
                Selected projects delivered across web storefronts, mobile apps,
                and automated cloud infrastructure.
              </p>
            </div>
            <div className="flex justify-center lg:col-span-7 lg:justify-end">
              <img
                src={platformIsometric}
                alt="Connected web, mobile, and cloud architecture showcase"
                className="w-full max-w-md rounded-2xl object-contain"
              />
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {works.map((work) => (
              <div
                key={work.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-600">
                    {work.category}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    {work.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    {work.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {work.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-slate-800">
              What Clients Say
            </h2>
            <p className="mt-3 text-slate-500">
              Trusted by product and engineering teams worldwide.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <div className="text-sm font-semibold text-slate-900">
                    {item.name}
                  </div>
                  <div className="text-xs text-slate-500">
                    {item.role}, {item.company}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
