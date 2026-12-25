"use client";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import API from "../lib/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import EmployeeTable from "../components/Employeetable";

export default function EmployeesPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const loadEmployees = useCallback(async (term = "") => {
    try {
      const { data } = await API.get("/employees", { params: { search: term } });
      setEmployees(data.employees);
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) router.replace("/login");
      else setMessage(err.response?.data?.message || "Could not load employees");
    }
  }, [router]);

  useEffect(() => {
    async function init() {
      try {
        const { data } = await API.get("/auth/me");
        if (data.user.role !== "admin") return router.replace("/employee/dashboard");
        setUser(data.user);
        await loadEmployees();
      } catch { router.replace("/login"); }
    }
    init();
  }, [router, loadEmployees]);

  async function removeEmployee(id) {
    if (!window.confirm("Permanently delete this employee and their login account?")) return;
    try {
      await API.delete(`/employees/${id}`);
      setMessage("Employee deleted.");
      loadEmployees(search);
    } catch (err) { setMessage(err.response?.data?.message || "Delete failed"); }
  }

  async function toggleEmployee(id) {
    try {
      await API.patch(`/employees/${id}/deactivate`);
      loadEmployees(search);
    } catch (err) { setMessage(err.response?.data?.message || "Status update failed"); }
  }

  return (
    <div className="min-h-screen md:flex">
      <Sidebar role="admin" />
      <div className="min-w-0 flex-1">
        <Navbar user={user} />
        <main className="p-6 pb-24 md:pb-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div><h2 className="text-2xl font-bold">Employees</h2><p className="text-sm text-slate-500">Manage employee accounts.</p></div>
            <Link href="/employees/add" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white">+ Add employee</Link>
          </div>
          {message && <p className="mb-4 text-sm text-slate-600">{message}</p>}
          <div className="mb-4 flex gap-2">
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name, email or designation"
              className="w-full max-w-md rounded-lg border bg-white px-3 py-2" />
            <button onClick={() => loadEmployees(search)} className="rounded-lg border bg-white px-4 py-2">Search</button>
          </div>
          <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
            <EmployeeTable employees={employees} onDelete={removeEmployee} onToggle={toggleEmployee} />
          </div>
        </main>
      </div>
    </div>
  );
}
