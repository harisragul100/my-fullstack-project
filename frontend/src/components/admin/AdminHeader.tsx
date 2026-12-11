import { Zap } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { adminNavigation } from "../../data/adminNavigation";
import { adminProfile } from "../../data/admin";

export default function AdminHeader() {
  return <header className="border-b border-slate-200 bg-white"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4 sm:px-10"><Link to="/admin" className="inline-flex items-center gap-2 font-bold text-slate-900"><Zap className="h-5 w-5 text-emerald-600" /> Studio admin</Link><nav aria-label="Admin navigation" className="flex flex-wrap items-center gap-2">{adminNavigation.map(({ label, to, icon: Icon }) => <NavLink key={to} to={to} end={to === "/admin"} className={({ isActive }) => `inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium ${isActive ? "bg-emerald-50 text-emerald-700" : "text-slate-600 hover:bg-slate-100"}`}><Icon className="h-4 w-4" />{label}</NavLink>)}</nav><div className="flex items-center gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-700" aria-hidden="true">{adminProfile.initials}</span><span className="text-sm font-medium text-slate-700">{adminProfile.name}</span></div></div></header>;
}
