import { NavLink } from "react-router-dom";
import { adminNavigation } from "../../data/adminNavigation";

export default function AdminSidebar() {
  return <nav aria-label="Admin sections" className="flex flex-col gap-1">{adminNavigation.map(({ label, to, icon: Icon }) => <NavLink key={to} to={to} end={to === "/admin"} className={({ isActive }) => `inline-flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${isActive ? "bg-emerald-50 text-emerald-700" : "text-slate-600 hover:bg-slate-100"}`}><Icon className="h-4 w-4" />{label}</NavLink>)}</nav>;
}
