"use client";

import { useEffect, useState } from "react";
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";

import API from "../lib/api";

const COLORS = ["#22C55E", "#EF4444"];

export default function EmployeeStatusChart() {

    const [data, setData] = useState([
        { name: "Active", value: 0 },
        { name: "Inactive", value: 0 }
    ]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEmployeeStatus = async () => {
            try {
                const response = await API.get(
                    "/dashboard/employee-status"
                );
                console.log("Employee status response:", response.data);

                const { active, inactive } = response.data.data;

                setData([
                    { name: "Active", value: active },
                    { name: "Inactive", value: inactive }
                ]);

            } catch (error) {
                console.error(
                    "Error fetching employee status:",
                    error
                );
            } finally {
                setLoading(false);
            }
        };

        fetchEmployeeStatus();
    }, []);

    if (loading) {
        
        return <p>Loading employee statistics...</p>;
    }

    return (
        <div className="bg-white p-6 rounded-xl shadow-md">

            <h2 className="text-xl font-semibold mb-4">
                Employee Status
            </h2>

            <div className="w-full h-[300px]">

                <ResponsiveContainer width="100%" height="100%">

                    <PieChart>

                        <Pie
                            data={data}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            outerRadius={100}
                            label
                        >

                            {data.map((entry, index) => (
                                <Cell
                                    key={entry.name}
                                    fill={COLORS[index]}
                                />
                            ))}

                        </Pie>

                        <Tooltip />

                        <Legend />

                    </PieChart>

                </ResponsiveContainer>

            </div>

        </div>
    );
}