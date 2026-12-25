"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import API from "../../lib/api";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

const initial = { name: "", email: "", password: "", department_id: "", designation: "", salary: "", phone: "", joining_date: "" };

export default function AddEmployeePage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function init() {
      try {
        const me = await API.get("/auth/me");
        if (me.data.user.role !== "admin") return router.replace("/employee/dashboard");
        setUser(me.data.user);
        const dept = await API.get("/employees/departments");
        setDepartments(dept.data.departments);
      } catch { router.replace("/login"); }
    }
    init();
  }, [router]);

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function submit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await API.post("/employees", form);
      router.push("/employees");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create employee");
    } finally { setLoading(false); }
  }

  const fields = [
    ["name", "Full name", "text", true],
    ["email", "Email address", "email", true],
    ["password", "Temporary password (min 8 characters)", "password", true],
    ["designation", "Designation", "text", false],
    ["salary", "Salary", "number", false],
    ["phone", "Phone", "tel", false],
    ["joining_date", "Joining date", "date", false],
  ];

  return (
    <div className="min-h-screen md:flex">
      <Sidebar role="admin" />
      <div className="min-w-0 flex-1">
        <Navbar user={user} />
        <main className="p-6 pb-24 md:pb-6">
          <Link href="/employees" className="text-sm text-blue-600 hover:underline">← Back to employees</Link>
          <h2 className="my-4 text-2xl font-bold">Add employee</h2>
          <form onSubmit={submit} className="max-w-3xl rounded-xl border bg-white p-6 shadow-sm">
            {error && <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
            <div className="grid gap-4 sm:grid-cols-2">
              {fields.map(([name, label, type, required]) => (
                <label key={name} className="text-sm font-medium">
                  {label}{required && " *"}
                  <input name={name} type={type} required={required} min={type === "number" ? "0" : undefined}
                    minLength={name === "password" ? 8 : undefined} value={form[name]} onChange={change}
                    className="mt-2 w-full rounded-lg border px-3 py-2.5 outline-none focus:border-blue-500" />
                </label>
              ))}
              <label className="text-sm font-medium">
                Department
                <select name="department_id" value={form.department_id} onChange={change}
                  className="mt-2 w-full rounded-lg border bg-white px-3 py-2.5">
                  <option value="">Select department</option>
                  {departments.map(d => <option key={d.id} value={d.id}>{d.department_name}</option>)}
                </select>
              </label>
            </div>
            <button disabled={loading} className="mt-6 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white disabled:opacity-60">
              {loading ? "Creating..." : "Create employee"}
            </button>
          </form>
        </main>
      </div>
    </div>
  );
}
