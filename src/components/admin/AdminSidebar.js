import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Building2,
  ClipboardList,
  ShieldCheck,
} from "lucide-react";

const navigation = [
  {
    to: "/admin",
    label: "Dashboard",
    icon: LayoutDashboard,
    end: true,
  },
  {
    to: "/admin/users",
    label: "Users",
    icon: Users,
  },
  {
    to: "/admin/companies",
    label: "Companies",
    icon: Building2,
  },
  {
    to: "/admin/audit-logs",
    label: "Audit Logs",
    icon: ClipboardList,
  },
];

const AdminSidebar = () => {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-zinc-200 bg-white lg:flex lg:min-h-screen lg:flex-col">
      <div className="border-b border-zinc-200 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center bg-zinc-900 text-white">
            <ShieldCheck className="h-4 w-4" />
          </div>

          <div className="min-w-0">
            <div className="truncate text-sm font-semibold text-zinc-900">
              Client Portal
            </div>

            <div className="mt-0.5 text-xs text-zinc-500">
              Administration
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 px-4 py-6">
        <div className="px-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
          Management
        </div>

        <nav className="mt-3 space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-zinc-900 text-white"
                      : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-zinc-200 px-5 py-4">
        <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
          Access
        </div>

        <div className="mt-1 text-sm font-medium text-zinc-700">
          Administrator
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;