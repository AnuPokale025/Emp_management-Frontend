"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/employees", label: "Employees" },
  { href: "/employees/add", label: "Add employee" },
  { href: "/admin/reports", label: " Reports" },
];

export default function Sidebar({ role = "admin" }) {
  const pathname = usePathname();
  const items = role === "admin" ? links : [{ href: "/employee/dashboard", label: "My dashboard" },{ href: "/employee/reports", label: "My reports" }];

  return (
    <aside className="w-full shrink-0 bg-slate-900 p-5 text-white md:min-h-screen md:w-64">
      <h1 className="mb-8 text-xl font-bold">Emp Management</h1>
      <nav className="flex gap-2 md:flex-col">
        {items.map((item) => (
          <Link key={item.href} href={item.href}
            className={`rounded-lg px-4 py-3 text-sm ${pathname === item.href ? "bg-blue-600" : "text-slate-300 hover:bg-slate-800"}`}>
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
