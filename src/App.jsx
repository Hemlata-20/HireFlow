import { useEffect, useState } from "react";
import JobForm from "./components/JobForm";

function App() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("jobs")) || [];
    setJobs(stored);
  }, []);

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  const addJob = (job) => setJobs([...jobs, job]);

  const updateJobStatus = (index, newStatus) => {
    const updated = [...jobs];
    updated[index].status = newStatus;
    setJobs(updated);
  };

  const deleteJob = (index) => {
    setJobs(jobs.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-bold text-center text-blue-600 mb-4">
          HireFlow
        </h1>

        <JobForm onAddJob={addJob} />

        <ul className="space-y-2">
          {jobs.map((job, index) => (
            <li
              key={index}
              className="
                 bg-slate-100 p-3 rounded-lg border border-slate-200
                  flex flex-col gap-2
                  sm:flex-row sm:justify-between sm:items-center
                  "
            >
              <div>
                <span className="font-semibold">{job.company}</span> —{" "}
                {job.role}
              </div>

              <div className="flex items-center gap-2">
                {/* STATUS SELECT */}
                <select
                  className={`border h-9 rounded-md px-2 text-sm transition-colors
                    ${
                      job.status === "Selected"
                        ? "bg-emerald-800 text-white"
                        : job.status === "Rejected"
                        ? "bg-red-800 text-white"
                        : job.status === "Not Applied"
                        ? "bg-gray-300"
                        : "bg-gray-100"
                    }
                    ${
                      job.status !== "Applied"
                        ? "pointer-events-none cursor-not-allowed opacity-80"
                        : "cursor-pointer"
                    }
                  `}
                  value={job.status === "Applied" ? "" : job.status}
                  onChange={(e) =>
                    job.status === "Applied" &&
                    updateJobStatus(index, e.target.value)
                  }
                >
                  {job.status === "Applied" && (
                    <>
                      <option value="" disabled hidden>
                        Result
                      </option>
                      <option value="Selected">Selected</option>
                      <option value="Rejected">Rejected</option>
                    </>
                  )}

                  {job.status !== "Applied" && (
                    <option value={job.status}>{job.status}</option>
                  )}
                </select>

                <button
                  className="bg-red-700 text-white px-3 py-2 rounded-md
                        hover:bg-red-800 transition w-full sm:w-auto"
                  onClick={() => deleteJob(index)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
