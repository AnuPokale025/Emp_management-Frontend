"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import API from "../../lib/api";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

export default function AdminReports() {
    const router = useRouter();
    const [user, setUser] = useState(null);
    const [reports, setReports] = useState([]);

    const fetchReports = async () => {
        try {
            const res = await API.get("/reports");
            setReports(res.data.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        async function init() {
            try {
                const me = await API.get("/auth/me");
                if (me.data.user.role !== "admin") {
                    return router.replace("/employee/dashboard");
                }
                setUser(me.data.user);
                await fetchReports();
            } catch {
                router.replace("/login");
            }
        }
        init();
    }, [router]);

    const updateReport = async (id, status, admin_response) => {
        try {
            const res = await API.patch(`/reports/${id}`, {
                status,
                admin_response
            });

            alert(res.data.message);
            fetchReports();

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Update failed"
            );
        }
    };

    return (
        <div className="min-h-screen md:flex">
            <Sidebar role="admin" />
            <div className="min-w-0 flex-1">
                <Navbar user={user} />
                <main className="p-6 pb-24 md:pb-6">
                    <h1 className="text-2xl font-bold mb-6">
                        Employee Reports
                    </h1>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        <div className="bg-yellow-100 p-5 rounded">
                            Pending: {
                                reports.filter(
                                    r => r.status === "pending"
                                ).length
                            }
                        </div>

                        <div className="bg-blue-100 p-5 rounded">
                            In Progress: {
                                reports.filter(
                                    r => r.status === "in_progress"
                                ).length
                            }
                        </div>

                        <div className="bg-green-100 p-5 rounded">
                            Resolved: {
                                reports.filter(
                                    r => r.status === "resolved"
                                ).length
                            }
                        </div>
                    </div>

                    <div className="space-y-4">
                        {reports.map((report) => (
                            <ReportCard
                                key={report.id}
                                report={report}
                                onUpdate={updateReport}
                            />
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
}

function ReportCard({ report, onUpdate }) {
    const [status, setStatus] = useState(report.status);
    const [response, setResponse] = useState(
        report.admin_response || ""
    );

    return (
        <div className="border rounded-lg p-5 shadow-sm">

            <h2 className="text-lg font-bold">
                {report.subject}
            </h2>

            <p>
                Employee: {report.employee_name}
            </p>

            <p>
                Email: {report.employee_email}
            </p>

            <p>
                Category: {report.category}
            </p>

            <p>
                Priority: {report.priority}
            </p>

            <p className="my-3">
                {report.description}
            </p>

            <p>
                Current Status: {report.status}
            </p>
            <p>
                Current Status: {report.date}
            </p>

            <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="border p-2 rounded w-full mt-3"
            >
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="rejected">Rejected</option>
            </select>

            <textarea
                value={response}
                onChange={(e) => setResponse(e.target.value)}
                placeholder="Write admin response"
                className="border p-3 rounded w-full mt-3"
                rows="3"
            />

            <button
                onClick={() =>
                    onUpdate(report.id, status, response)
                }
                className="bg-green-600 text-white px-5 py-2 rounded mt-3"
            >
                Update Report
            </button>
        </div>
    );
}