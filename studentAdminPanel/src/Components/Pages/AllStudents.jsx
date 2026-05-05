import { useState, useEffect } from "react";
import fetchDatabase from "../apiFetch/StudentApi";
import { useNavigate } from "react-router-dom";
import Pagination from "./Pagination";
function AllStudents() {
  const navigate = useNavigate();
  const [studentsData, setStudentsData] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({
    key: "",
    direction: "ascending",
  });

  useEffect(() => {
    const loadStudent = async () => {
      const data = await fetchDatabase();
      if (!data) return;

      setStudentsData(data?.students || []);
    };

    loadStudent();
  }, []);

  const filterData = studentsData.filter(
    (student) =>
      String(student.name).toLowerCase().includes(search.toLowerCase()) ||
      String(student.class).toLowerCase().includes(search.toLowerCase()) ||
      String(student.section).toLowerCase().includes(search.toLowerCase()),
  );

  const handleSortField = (key) => {
    setSortConfig((prev) => ({
      ...prev,
      key,
    }));
  };
  const toggleSortDirection = () => {
    setSortConfig((prev) => ({
      ...prev,
      direction: prev.direction === "ascending" ? "descending" : "ascending",
    }));
  };
  const sortedStudents = [...filterData].sort((a, b) => {
    if (!sortConfig.key) return 0;

    const aValue = a[sortConfig.key];
    const bValue = b[sortConfig.key];

    if (sortConfig.key === "class") {
      return sortConfig.direction === "ascending"
        ? Number(aValue) - Number(bValue)
        : Number(bValue) - Number(aValue);
    }

    if (typeof aValue === "string" && typeof bValue === "string") {
      return sortConfig.direction === "ascending"
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }
    return 0;
  });
  const postsPerPage = 10;
  const totalPosts = studentsData.length;
  const totalPages = Math.max(1, Math.ceil(totalPosts / postsPerPage));
  const firstPostIndex = (currentPage - 1) * postsPerPage;
  const lastPostIndex = firstPostIndex + postsPerPage;
  const currentPosts = sortedStudents.slice(firstPostIndex, lastPostIndex);
  function openDetails(studentid) {
    navigate(`/studentDetails/${studentid}`);
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-4xl rounded-xl bg-white p-6 shadow-md">
        <h1 className="mb-6 text-2xl font-bold text-gray-800">All Students</h1>

        <div className="mb-6 flex flex-col gap-3 md:flex-row">
          <input
            type="text"
            value={search}
            placeholder="Search by Name, Class or Section"
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 md:flex-1"
          />

          <div className="flex gap-3">
            <select
              name="sort"
              value={sortConfig.key}
              onChange={(e) => handleSortField(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 md:w-28"
            >
              <option value="">Sort By</option>
              <option value="name">Name</option>
              <option value="class">Class</option>
            </select>
            {sortConfig.key && (
              <button
                type="button"
                onClick={toggleSortDirection}
                className="rounded-lg border border-slate-300 px-4 py-3 text-slate-700"
              >
                {sortConfig.direction === "ascending" ? "↓" : "↑"}
              </button>
            )}
          </div>
        </div>

        <ul className="space-y-4">
          {currentPosts.length > 0 ? (
            currentPosts.map((student, index) => (
              <li
                key={student.user_id}
                className="cursor-pointer rounded-lg border border-gray-200 bg-gray-50 p-4 shadow-sm"
                onClick={() => openDetails(student.user_id)}
              >
                <div className="flex flex-col gap-2 text-gray-700 md:flex-row md:flex-wrap md:gap-6">
                  <span className="font-medium">
                    {firstPostIndex + index + 1}
                  </span>
                  <span className="font-medium">Name: {student.name}</span>
                  <span className="font-medium">Class: {student.class}</span>
                  <span className="font-medium">Gender: {student.gender}</span>
                  <span className="font-medium">
                    Section: {student.section}
                  </span>
                </div>
              </li>
            ))
          ) : (
            <p className="rounded-lg bg-red-50 px-4 py-3 text-center font-medium text-red-600">
              No Student Found
            </p>
          )}
        </ul>
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            disabled={currentPage <= 1}
            onClick={() => {
              setCurrentPage((prevPage) => prevPage - 1);
            }}
            className="rounded-md border border-black bg-black px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            ←
          </button>

          <Pagination totalPages={totalPages} setCurrentPage={setCurrentPage} currentPage={currentPage}/>

          <button
            disabled={currentPage >= totalPages}
            onClick={() => {
              setCurrentPage((prevPage) => prevPage + 1);
            }}
            className="rounded-md border border-black bg-black px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}

export default AllStudents;
