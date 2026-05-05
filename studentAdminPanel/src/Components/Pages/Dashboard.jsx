import { useState, useEffect } from "react";
import fetchDatabase from "../apiFetch/StudentApi";

function Dashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const loadStudent = async () => {
      const data = await fetchDatabase();
      if (!data) return;
      setData(data?.students);
    };

    loadStudent();
  }, []);

  function distinctClasses() {
    const classes = data.map((student) => student.class);
    const distinctClassesnow = [...new Set(classes)];
    return distinctClassesnow.length;
  }

  return (
    <>
      <div className="min-h-screen px-6 py-8 bg-slate-100">
        <div className="mb-8">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-800">
            Dashboard
          </h1>
          <p className="mt-2 text-blue-500 text-base">
            Student overview and quick insights
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">
                Total Students
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                Overview
              </span>
            </div>
            <h2 className="text-4xl font-extrabold text-slate-800">
              {data?.length}
            </h2>
            <div className="mt-4 h-1.5 w-20 rounded-full bg-black"></div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">
                Male Students
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                Count
              </span>
            </div>
            <h2 className="text-4xl font-extrabold text-slate-800">
              {data.filter((student) => student.gender === "Male").length}
            </h2>
            <div className="mt-4 h-1.5 w-20 rounded-full bg-slate-700"></div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">
                Female Students
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                Count
              </span>
            </div>
            <h2 className="text-4xl font-extrabold text-slate-800">
              {data.filter((student) => student.gender === "Female").length}
            </h2>
            <div className="mt-4 h-1.5 w-20 rounded-full bg-slate-500"></div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">
                Distinct Classes
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                Unique
              </span>
            </div>
            <h2 className="text-4xl font-extrabold text-slate-800">
              {distinctClasses()}
            </h2>
            <div className="mt-4 h-1.5 w-20 rounded-full bg-slate-900"></div>
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h3 className="text-2xl font-bold text-slate-800">
            Student Statistics
          </h3>
          <p className="mt-2 text-blue-500">
            This section gives you a quick summary of the current student data
            in your panel.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-5 border border-slate-200">
              <p className="text-sm font-medium text-slate-500">
                Total students currently available in the system
              </p>
              <p className="mt-2 text-2xl font-bold text-slate-800">
                {data?.length}
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-5 border border-slate-200">
              <p className="text-sm font-medium text-slate-500">
                Unique classes currently present
              </p>
              <p className="mt-2 text-2xl font-bold text-slate-800">
                {distinctClasses()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;