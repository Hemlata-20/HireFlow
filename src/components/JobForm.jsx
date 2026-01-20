import { useState } from "react";

function JobForm({ onAddJob }) {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!company || !role || !status) return;

    onAddJob({ company, role, status });

    setCompany("");
    setRole("");
    setStatus("");
  };

  return (
    <form className="space-y-3 mb-6" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Company Name"
        className="w-full border border-gray-400 rounded p-2 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />

      <input
        type="text"
        placeholder="Job Role"
        className="w-full border border-gray-400  rounded p-2 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      <select
        className={`w-full border rounded p-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500
          ${status === "" ? "text-gray-400" : "text-black"}
        `}
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="" disabled hidden>
          Select Status
        </option>
        <option value="Applied">Applied</option>
        <option value="Not Applied">Not Applied</option>
      </select>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
      >
        Add Job
      </button>
    </form>
  );
}

export default JobForm;
