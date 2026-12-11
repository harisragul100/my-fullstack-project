import { LayoutDashboard, Package, Users } from "lucide-react";

export const adminNavigation = [
  { label: "Overview", to: "/admin", icon: LayoutDashboard },
  { label: "Products", to: "/admin/products", icon: Package },
  { label: "Clients", to: "/admin/clients", icon: Users },
];
