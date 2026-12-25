"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import API from "../../lib/api";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

export default function EmployeeReports() {
    const router = useRouter();
    const [user, setUser] = useState(null);
    const [form, setForm] = useState({
        subject: "",
        category: "Technical Issue",
        description: "",
        priority: "medium",
        date: ""
    });

    const [reports, setReports] = useState([]);

    const fetchReports = async () => {
        try {
            const res = await API.get("/reports/my");
            setReports(res.data.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        setForm(current => ({
            ...current,
            date: new Date().toISOString().split("T")[0]
        }));
    }, []);

    useEffect(() => {
        async function init() {
            try {
                const me = await API.get("/auth/me");
                if (me.data.user.role !== "employee") {
                    return router.replace("/admin/dashboard");
                }
                setUser(me.data.user);
                await fetchReports();
            } catch {
                router.replace("/login");
            }
        }
        init();
    }, [router]);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await API.post("/reports", form);

            alert(res.data.message);

            setForm({
                subject: "",
                category: "Technical Issue",
                description: "",
                priority: "medium",
                date: ""
            });

            fetchReports();

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Report submission failed"
            );
        }
    };

    return (
        <div className="min-h-screen md:flex">
            <Sidebar role="employee" />
            <div className="min-w-0 flex-1">
                <Navbar user={user} />
                <main className="p-6 pb-24 md:pb-6">
                    <h1 className="text-2xl font-bold mb-5">
                        Report an Issue
                    </h1>

                    <form
                        onSubmit={handleSubmit}
                        className="max-w-xl space-y-4"
                    >
                        <input
                            name="subject"
                            placeholder="Enter subject"
                            value={form.subject}
                            onChange={handleChange}
                            required
                            className="w-full border p-3 rounded"
                        />

                        <select
                            name="category"
                            value={form.category}
                            onChange={handleChange}
                            className="w-full border p-3 rounded"
                        >
                            <option>Technical Issue</option>
                            <option>Salary</option>
                            <option>Attendance</option>
                            <option>Leave</option>
                            <option>Work Environment</option>
                            <option>Other</option>
                        </select>

                        <select
                            name="priority"
                            value={form.priority}
                            onChange={handleChange}
                            className="w-full border p-3 rounded"
                        >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </select>
                        <input
                            type="date"
                            name="date"
                            value={form.date}
                            onChange={handleChange}
                            required
                            className="w-full border p-3 rounded"
                        />

                        <textarea
                            name="description"
                            placeholder="Describe your issue"
                            value={form.description}
                            onChange={handleChange}
                            required
                            className="w-full border p-3 rounded"
                            rows="5"
                        />

                        <button
                            type="submit"
                            className="bg-blue-600 text-white px-6 py-3 rounded"
                        >
                            Submit Report
                        </button>
                    </form>

                    <h2 className="text-xl font-bold mt-10 mb-4">
                        My Reports
                    </h2>

                    {reports.map((report) => (
                        <div
                            key={report.id}
                            className="border p-4 rounded mb-3"
                        >
                            <h3 className="font-bold">
                                {report.subject}
                            </h3>

                            <p>{report.description}</p>

                            <p>
                                Status: {report.status}
                            </p>
                             <p>
                                Status: {report.date}
                            </p>

                            <p>
                                Admin Response:{" "}
                                {report.admin_response || "Waiting for admin"}
                            </p>
                        </div>
                    ))}
                </main>
            </div>
        </div>
    );
}