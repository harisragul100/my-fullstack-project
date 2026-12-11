import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { works } from "../data/works";

export default function WorkSection() {
  return (
    <section className="py-16 lg:py-20" aria-labelledby="work-heading">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-amber-50 px-3.5 py-1 text-xs font-semibold text-amber-600">Selected work</span>
          <h2 id="work-heading" className="mt-3 text-3xl font-bold tracking-tight text-slate-800">Made to solve real problems</h2>
          <p className="mt-3 text-slate-500">A few examples of the digital products and platforms we help teams bring to life.</p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {works.map((work) => (
            <article key={work.id} className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-md">
              <div>
                <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">{work.category}</span>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{work.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{work.description}</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {work.techStack.map((tech) => <span key={tech} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">{tech}</span>)}
              </div>
              <Link to={`/services/${work.serviceSlug}`} className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-emerald-700 hover:text-emerald-800">Explore this service <ArrowUpRight className="h-4 w-4" /></Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
