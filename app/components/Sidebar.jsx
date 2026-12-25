
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  UserPlus,
  FileText,
  ClipboardList,
} from "lucide-react";

const adminLinks = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/employees", label: "Employees", icon: Users },
  { href: "/employees/add", label: "Add Employee", icon: UserPlus },
  { href: "/admin/reports", label: "Reports", icon: FileText },
];

const employeeLinks = [
  { href: "/employee/dashboard", label: "My Dashboard", icon: LayoutDashboard },
  { href: "/employee/reports", label: "My Reports", icon: ClipboardList },
];

export default function Sidebar({ role = "admin" }) {
  const pathname = usePathname();
  const normalizedRole = role === "employee" ? "employee" : "admin";
  const items = normalizedRole === "admin" ? adminLinks : employeeLinks;

  function isActive(item) {
    if (item.href === "/employees") {
      return (
        pathname === "/employees" ||
        (pathname.startsWith("/employees/") &&
          pathname !== "/employees/add")
      );
    }

    return pathname === item.href;
  }

  return (
    <>
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-slate-900 p-5 text-white md:flex">
        <h1 className="mb-10 text-2xl font-bold">Emp Management</h1>

        <nav className="flex flex-1 flex-col gap-2" aria-label="Primary navigation">
          {items.map((item) => {
            const Icon = item.icon;
            const active = isActive(item);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                  active
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <Icon aria-hidden="true" size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-slate-700 pt-4 text-sm text-slate-400">
          Employee Management System
        </div>
      </aside>

      <nav
        className="fixed inset-x-0 bottom-0 z-50 flex h-16 items-center justify-around border-t border-slate-200 bg-white px-2 shadow-[0_-4px_12px_rgba(15,23,42,0.08)] md:hidden"
        aria-label="Mobile navigation"
      >
        {items.map((item) => {
          const Icon = item.icon;
          const active = isActive(item);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex min-w-16 flex-col items-center gap-1 rounded-lg px-2 py-2 text-[11px] font-medium ${
                active ? "text-blue-600" : "text-slate-500"
              }`}
            >
              <Icon aria-hidden="true" size={20} />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
