// import { useEffect, useState } from "react";
// import { getAllReports, acceptReport, rejectReport } from "../../services/reportApi";

// export default function ReportReviewPage() {
//   const [reports, setReports] = useState([]);
//   const [filtered, setFiltered] = useState([]);
//   const [filter, setFilter] = useState("all");
//   const [search, setSearch] = useState("");

//   const [activeRejectId, setActiveRejectId] = useState(null);
//   const [rejectReason, setRejectReason] = useState("");

//   const [page, setPage] = useState(1);
//   const perPage = 5;

//   const loadReports = async () => {
//     try {
//       const res = await getAllReports();
//       setReports(res.data.reports);
//       setFiltered(res.data.reports);
//     } catch (err) {
//       console.error("Error fetching reports:", err);
//     }
//   };

//   useEffect(() => {
//     loadReports();
//   }, []);

//   // FILTER REPORTS
//   useEffect(() => {
//     let data = [...reports];

//     if (filter !== "all") {
//       data = data.filter((r) => r.status === filter);
//     }

//     if (search.trim() !== "") {
//       data = data.filter((r) =>
//         r.student_enrollment.toLowerCase().includes(search.toLowerCase())
//       );
//     }

//     setFiltered(data);
//     setPage(1);
//   }, [filter, search, reports]);

//   const paginated = filtered.slice((page - 1) * perPage, page * perPage);
//   const totalPages = Math.ceil(filtered.length / perPage);

//   const handleAccept = async (id) => {
//     await acceptReport(id);
//     loadReports();
//   };

//   const handleReject = async (id) => {
//     if (!rejectReason.trim()) return alert("Enter rejection reason");

//     await rejectReport(id, rejectReason);
//     setRejectReason("");
//     setActiveRejectId(null);
//     loadReports();
//   };

//   return (
//     <div className="p-6 bg-gray-100 min-h-screen">
//       <h2 className="text-2xl font-bold mb-4">Review Student Reports</h2>

//       {/* FILTER + SEARCH BAR */}
//       <div className="flex items-center gap-4 mb-4">
//         {/* Filter */}
//         <select
//           value={filter}
//           onChange={(e) => setFilter(e.target.value)}
//           className="border rounded px-2 py-1"
//         >
//           <option value="all">All</option>
//           <option value="pending">Pending</option>
//           <option value="accepted">Accepted</option>
//           <option value="rejected">Rejected</option>
//         </select>

//         {/* Search */}
//         <input
//           type="text"
//           placeholder="Search Enrollment..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="border rounded px-3 py-1 w-60"
//         />
//       </div>

//       {/* TABLE */}
//       <div className="overflow-auto rounded-lg shadow bg-white">
//         <table className="min-w-full text-sm">
//           <thead className="bg-gray-200 text-gray-700">
//             <tr>
//               <th className="py-3 px-4 text-left">Student Name</th>
//               <th className="py-3 px-4 text-left">Enrollment No</th>
//               <th className="py-3 px-4 text-left">Period</th>
//               <th className="py-3 px-4 text-left">PDF</th>
//               <th className="py-3 px-4 text-left">Status</th>
//               <th className="py-3 px-4 text-left">Action</th>
//             </tr>
//           </thead>

//           <tbody>
//             {paginated.map((r) => (
//               <tr key={r.id} className="border-b">
//                 <td className="py-3 px-4 font-medium">{r.student_name}</td>
//                 <td className="py-3 px-4">{r.student_enrollment}</td>
//                 <td className="py-3 px-4">
//                   {r.period_from} → {r.period_to}
//                 </td>
//                 <td className="py-3 px-4">
//                   <a
//                     href={r.file_url}
//                     target="_blank"
//                     className="text-blue-600 underline"
//                   >
//                     Open PDF
//                   </a>
//                 </td>
//                 <td className="py-3 px-4">
//                   {r.status === "pending" && (
//                     <span className="text-yellow-600 font-semibold">Pending</span>
//                   )}
//                   {r.status === "accepted" && (
//                     <span className="text-green-600 font-semibold">Accepted</span>
//                   )}
//                   {r.status === "rejected" && (
//                     <span className="text-red-600 font-semibold">Rejected</span>
//                   )}
//                 </td>

//                 {/* ACTION BUTTONS */}
//                 <td className="py-3 px-4">
//                   {r.status === "pending" ? (
//                     <div className="flex gap-2">
//                       <button
//                         onClick={() => handleAccept(r.id)}
//                         className="bg-green-600 text-white px-3 py-1 rounded"
//                       >
//                         Accept
//                       </button>

//                       <button
//                         onClick={() => setActiveRejectId(r.id)}
//                         className="bg-red-600 text-white px-3 py-1 rounded"
//                       >
//                         Reject
//                       </button>
//                     </div>
//                   ) : (
//                     "—"
//                   )}

//                   {activeRejectId === r.id && (
//                     <div className="mt-2">
//                       <input
//                         type="text"
//                         className="border px-2 py-1 rounded w-48"
//                         placeholder="Reason"
//                         value={rejectReason}
//                         onChange={(e) => setRejectReason(e.target.value)}
//                       />
//                       <button
//                         onClick={() => handleReject(r.id)}
//                         className="bg-red-600 text-white px-3 py-1 rounded ml-2"
//                       >
//                         Submit
//                       </button>
//                     </div>
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* PAGINATION */}
//       <div className="flex items-center justify-center gap-3 mt-4">
//         <button
//           disabled={page === 1}
//           onClick={() => setPage(page - 1)}
//           className={`px-3 py-1 rounded ${
//             page === 1 ? "bg-gray-300" : "bg-blue-500 text-white"
//           }`}
//         >
//           Prev
//         </button>

//         <span>
//           Page {page} / {totalPages}
//         </span>

//         <button
//           disabled={page === totalPages}
//           onClick={() => setPage(page + 1)}
//           className={`px-3 py-1 rounded ${
//             page === totalPages ? "bg-gray-300" : "bg-blue-500 text-white"
//           }`}
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// }









// src/pages/faculty/ReportReviewPage.jsx
import { useEffect, useState } from "react";
import {
  getAllReports,
  acceptReport,
  rejectReport,
} from "../../services/reportApi";

export default function ReportReviewPage() {
  const [reports, setReports] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const [activeRejectId, setActiveRejectId] = useState(null);
  const [rejectReason, setRejectReason] = useState("");

  const [page, setPage] = useState(1);
  const perPage = 5;

  const loadReports = async () => {
    try {
      const res = await getAllReports();
      const list = res?.data?.reports || [];
      setReports(list);
      setFiltered(list);
    } catch (err) {
      console.error("Error fetching reports:", err);
    }
  };

  useEffect(() => {
    loadReports();
  }, []);

  // FILTER REPORTS
  useEffect(() => {
    let data = [...reports];

    if (filter !== "all") {
      data = data.filter((r) => r.status === filter);
    }

    if (search.trim() !== "") {
      data = data.filter((r) =>
        r.student_enrollment
          ?.toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    setFiltered(data);
    setPage(1);
  }, [filter, search, reports]);

  const paginated = filtered.slice((page - 1) * perPage, page * perPage);
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));

  const handleAccept = async (id) => {
    await acceptReport(id);
    loadReports();
  };

  const handleReject = async (id) => {
    if (!rejectReason.trim()) return alert("Enter rejection reason");

    await rejectReport(id, rejectReason);
    setRejectReason("");
    setActiveRejectId(null);
    loadReports();
  };

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-gray-50 px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
      <div className="max-w-6xl mx-auto space-y-4">
        {/* Header */}
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-800 sm:text-2xl">
              Review Student Reports
            </h2>
            <p className="text-xs text-gray-500 sm:text-sm">
              Filter, search and review internship reports submitted by students.
            </p>
          </div>
          {filtered.length > 0 && (
            <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-[11px] font-medium text-blue-700 sm:text-xs">
              Total: {filtered.length}
            </span>
          )}
        </div>

        {/* FILTER + SEARCH BAR */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 sm:p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <label className="text-xs text-gray-600 sm:text-sm">
              Status:
            </label>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-2 py-1 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="all">All</option>
              <option value="pending">Pending</option>
              <option value="accepted">Accepted</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          <div className="flex-1 flex justify-start sm:justify-end">
            <input
              type="text"
              placeholder="Search Enrollment..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full max-w-xs border border-gray-300 rounded-lg px-3 py-1.5 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* TABLE */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-[720px] w-full text-xs sm:text-sm">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="py-3 px-4 text-left font-medium">
                    Student Name
                  </th>
                  <th className="py-3 px-4 text-left font-medium">
                    Enrollment No
                  </th>
                  <th className="py-3 px-4 text-left font-medium">
                    Period
                  </th>
                  <th className="py-3 px-4 text-left font-medium">
                    PDF
                  </th>
                  <th className="py-3 px-4 text-left font-medium">
                    Status
                  </th>
                  <th className="py-3 px-4 text-left font-medium">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {paginated.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-6 px-4 text-center text-gray-500 text-xs sm:text-sm"
                    >
                      No reports found for the selected filters.
                    </td>
                  </tr>
                ) : (
                  paginated.map((r) => (
                    <tr key={r.id} className="border-t border-gray-100">
                      <td className="py-3 px-4 font-medium text-gray-800">
                        {r.student_name}
                      </td>
                      <td className="py-3 px-4 text-gray-700">
                        {r.student_enrollment}
                      </td>
                      <td className="py-3 px-4 text-gray-700">
                        {r.period_from} → {r.period_to}
                      </td>
                      <td className="py-3 px-4">
                        <a
                          href={r.file_url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-600 underline break-all"
                        >
                          Open PDF
                        </a>
                      </td>
                      <td className="py-3 px-4">
                        {r.status === "pending" && (
                          <span className="text-yellow-600 font-semibold">
                            Pending
                          </span>
                        )}
                        {r.status === "accepted" && (
                          <span className="text-green-600 font-semibold">
                            Accepted
                          </span>
                        )}
                        {r.status === "rejected" && (
                          <span className="text-red-600 font-semibold">
                            Rejected
                          </span>
                        )}
                      </td>

                      {/* ACTION BUTTONS */}
                      <td className="py-3 px-4">
                        {r.status === "pending" ? (
                          <div className="flex flex-wrap gap-2">
                            <button
                              onClick={() => handleAccept(r.id)}
                              className="bg-green-600 text-white px-3 py-1.5 rounded-lg text-xs sm:text-sm hover:bg-green-700 transition"
                            >
                              Accept
                            </button>

                            <button
                              onClick={() => {
                                setActiveRejectId(r.id);
                                setRejectReason("");
                              }}
                              className="bg-red-600 text-white px-3 py-1.5 rounded-lg text-xs sm:text-sm hover:bg-red-700 transition"
                            >
                              Reject
                            </button>
                          </div>
                        ) : (
                          <span className="text-gray-400 text-xs">—</span>
                        )}

                        {activeRejectId === r.id && (
                          <div className="mt-2 flex flex-wrap items-center gap-2">
                            <input
                              type="text"
                              className="border border-gray-300 px-2 py-1 rounded-lg w-full max-w-xs text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-red-500"
                              placeholder="Reason"
                              value={rejectReason}
                              onChange={(e) =>
                                setRejectReason(e.target.value)
                              }
                            />
                            <button
                              onClick={() => handleReject(r.id)}
                              className="bg-red-600 text-white px-3 py-1.5 rounded-lg text-xs sm:text-sm hover:bg-red-700 transition"
                            >
                              Submit
                            </button>
                            <button
                              onClick={() => {
                                setActiveRejectId(null);
                                setRejectReason("");
                              }}
                              className="text-xs text-gray-500 hover:underline"
                            >
                              Cancel
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <p className="px-4 py-2 text-[11px] text-gray-500 sm:text-xs">
            Tip: On smaller screens, swipe/scroll horizontally to see full
            table.
          </p>
        </div>

        {/* PAGINATION */}
        <div className="flex flex-col items-center justify-between gap-2 sm:flex-row sm:gap-3 mt-3">
          <div className="text-xs text-gray-500 sm:text-sm">
            Showing{" "}
            <span className="font-medium">
              {filtered.length === 0
                ? 0
                : (page - 1) * perPage + 1}
            </span>{" "}
            -{" "}
            <span className="font-medium">
              {Math.min(page * perPage, filtered.length)}
            </span>{" "}
            of <span className="font-medium">{filtered.length}</span>{" "}
            reports
          </div>

          <div className="flex items-center gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm ${
                page === 1
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-blue-600 text-white hover:bg-blue-700 transition"
              }`}
            >
              Prev
            </button>

            <span className="text-xs text-gray-700 sm:text-sm">
              Page <span className="font-medium">{page}</span> /{" "}
              <span className="font-medium">{totalPages}</span>
            </span>

            <button
              disabled={page === totalPages || filtered.length === 0}
              onClick={() => setPage((p) => p + 1)}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm ${
                page === totalPages || filtered.length === 0
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-blue-600 text-white hover:bg-blue-700 transition"
              }`}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
