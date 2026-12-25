"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import API from "../../lib/api";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import EmployeeStatusChart from "../../components/EmployeeStatusChart";

export default function AdminDashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const [me, result] = await Promise.all([API.get("/auth/me"), API.get("/employees/stats")]);
        if (me.data.user.role !== "admin") return router.replace("/employee/dashboard");
        setUser(me.data.user);
        setStats(result.data);
      } catch {
        router.replace("/login");
      }
    }
    load();
  }, [router]);

  const cards = stats ? [
    ["Total employees", stats.totalEmployees],
    ["Active employees", stats.activeEmployees],
    ["Inactive employees", stats.inactiveEmployees],
    ["Departments", stats.totalDepartments],
  ] : [];

  return (
    <div className="min-h-screen md:flex">
      <Sidebar role="admin" />
      <div className="min-w-0 flex-1">
        <Navbar user={user} />
        <main className="p-6 pb-24 md:pb-6">
          <h2 className="mb-2 text-2xl font-bold">Admin dashboard</h2>
          <p className="mb-6 text-slate-500">Overview of your organization.</p>
          {!stats ? <p>Loading dashboard...</p> :
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {cards.map(([label, value]) => (
                <div key={label} className="rounded-xl border bg-white p-6 shadow-sm">
                  <p className="text-sm text-slate-500">{label}</p>
                  <p className="mt-3 text-3xl font-bold">{value}</p>
                </div>
              ))}
            </div>}
        </main>
        <EmployeeStatusChart />
      </div>
      
    </div>
    
  );
}
