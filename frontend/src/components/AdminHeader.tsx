import { Link } from "react-router-dom";

export default function AdminHeader() {
  return <header className="border-b border-slate-200 bg-white"><div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10"><Link to="/" className="font-bold text-slate-900">My First App <span className="ml-2 rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">Admin</span></Link><Link to="/" className="text-sm font-medium text-emerald-700 hover:text-emerald-800">View public site</Link></div></header>;
}
