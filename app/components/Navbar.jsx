"use client";
import { useRouter } from "next/navigation";
import API from "../lib/api";

export default function Navbar({ user }) {
  const router = useRouter();

  async function logout() {
    try {
      await API.post("/auth/logout");
    } catch (error) {
      console.error(error);
    } finally {
      router.replace("/login");
    }
  }

  return (
    <header className="flex items-center justify-between border-b bg-white px-6 py-4">
      <div>
        <p className="font-semibold">{user?.name || "User"}</p>
        <p className="text-xs capitalize text-slate-500">{user?.role || "Account"}</p>
      </div>
      <button onClick={logout} className="rounded-lg border px-4 py-2 text-sm hover:bg-slate-50">
        Logout
      </button>
    </header>
  );
}
