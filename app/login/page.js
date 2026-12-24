"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import API from "../../app/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await API.post("/auth/login", form);
      router.replace(data.user.role === "admin" ? "/admin/dashboard" : "/employee/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Check the backend server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-2xl border bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold">Welcome back</h1>
        <p className="mb-6 mt-2 text-sm text-slate-500">Sign in to Employee Management</p>
        {error && <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <label className="mb-2 block text-sm font-medium">Email</label>
        <input type="email" required value={form.email}
        placeholder="Enter Email"
          onChange={e => setForm({ ...form, email: e.target.value })}
          className="mb-4 w-full rounded-lg border px-3 py-3 outline-none focus:border-blue-500" />
        <label className="mb-2 block text-sm font-medium">Password</label>
        <input type="password" required value={form.password}
        placeholder="Enter Password"
          onChange={e => setForm({ ...form, password: e.target.value })}
          className="mb-6 w-full rounded-lg border px-3 py-3 outline-none focus:border-blue-500" />
        <button disabled={loading} className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60">
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>
    </main>
  );
}
