"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import API from "../../lib/api";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

export default function EmployeeDashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [employee, setEmployee] = useState(null);


  useEffect(() => {
    async function load() {
      try {
        const me = await API.get("/auth/me");
        if (me.data.user.role !== "employee") return router.replace("/admin/dashboard");
        setUser(me.data.user);
        const profile = await API.get("/employees/my-profile");
        setEmployee(profile.data.employee);
      } catch { router.replace("/login"); }
    }
    load();
  }, [router]);

  const details = employee ? [
    ["Full name", employee.name],
    ["Email", employee.email],
    ["Department", employee.department_name || "Not assigned"],
    ["Designation", employee.designation || "Not assigned"],
    ["Phone", employee.phone || "Not provided"],
    ["Joining date", employee.joining_date ? new Date(employee.joining_date).toLocaleDateString() : "Not provided"],
    ["Account status", employee.is_active ? "Active" : "Inactive"],
  ] : [];

  return (
    <div className="min-h-screen md:flex">
      <Sidebar role="employee" />
      <div className="min-w-0 flex-1">
        <Navbar user={user} />
        <main className="p-6 pb-24 md:pb-6">
          <h2 className="mb-2 text-2xl font-bold">My dashboard</h2>
          <p className="mb-6 text-slate-500">Your employee information.</p>
          {!employee ? <p>Loading profile...</p> :
            <div className="max-w-3xl rounded-xl border bg-white p-6 shadow-sm">
              <h3 className="mb-5 text-lg font-semibold">Personal profile</h3>
              <div className="grid gap-5 sm:grid-cols-2">
                {details.map(([label, value]) => <div key={label}>
                  <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
                  <p className="mt-1 font-medium">{value}</p>
                </div>)}
              </div>
            </div>}
        </main>
      </div>
    </div>
  );
}
