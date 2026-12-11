import { Link } from "react-router-dom";
import { notFoundContent } from "../data/notfound";

function NotFound() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center px-6 py-16 text-center">
      <span className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">{notFoundContent.code}</span>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{notFoundContent.title}</h1>
      <p className="mt-3 max-w-md text-slate-500">{notFoundContent.description}</p>
      <Link to={notFoundContent.actionTo} className="mt-7 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700">{notFoundContent.actionLabel}</Link>
    </main>
  );
}

export default NotFound;
