import { Outlet } from "react-router-dom";
import AdminHeader from "../components/admin/AdminHeader";

export default function AdminLayout() {
  return <div className="min-h-screen bg-slate-50"><AdminHeader /><main className="mx-auto max-w-7xl px-6 py-8 sm:px-10"><Outlet /></main></div>;
}
