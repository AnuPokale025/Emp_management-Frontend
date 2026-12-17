"use client";

export default function EmployeeTable({ employees, onDelete, onToggle }) {
  if (!employees.length) return <p className="p-6 text-center text-slate-500">No employees found.</p>;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-slate-600">
          <tr>{["Name", "Email", "Department", "Designation", "Status", "Actions"].map(x =>
            <th key={x} className="whitespace-nowrap px-4 py-3 font-semibold">{x}</th>)}</tr>
        </thead>
        <tbody className="divide-y">
          {employees.map((emp) => (
            <tr key={emp.id} className="bg-white">
              <td className="whitespace-nowrap px-4 py-3 font-medium">{emp.name}</td>
              <td className="px-4 py-3">{emp.email}</td>
              <td className="px-4 py-3">{emp.department_name || "—"}</td>
              <td className="px-4 py-3">{emp.designation || "—"}</td>
              <td className="px-4 py-3">
                <span className={`rounded-full px-2 py-1 text-xs ${emp.is_active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                  {emp.is_active ? "Active" : "Inactive"}
                </span>
              </td>
              <td className="whitespace-nowrap px-4 py-3">
                <button onClick={() => onToggle(emp.id)} className="mr-3 text-blue-600 hover:underline">
                  {emp.is_active ? "Deactivate" : "Activate"}
                </button>
                <button onClick={() => onDelete(emp.id)} className="text-red-600 hover:underline">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
