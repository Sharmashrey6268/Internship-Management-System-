// // src/pages/faculty/FacultySubmissionsPage.jsx
// import React, { useEffect, useState } from "react";
// import { getAssignmentSubmissions, updateSubmissionStatus, exportSubmissionsCsv } from "../../services/assignmentApi";
// import { useParams } from "react-router-dom";

// const FacultySubmissionsPage = () => {
//   const { assignmentId } = useParams();
//   const [rows, setRows] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const load = async () => {
//     setLoading(true);
//     try {
//       const res = await getAssignmentSubmissions(assignmentId);
//       setRows(res.data || []);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => { load(); }, [assignmentId]);

//   const changeStatus = async (id, status) => {
//     const comment = prompt("Add a comment (optional):") || "";
//     await updateSubmissionStatus(id, { status, teacherComment: comment });
//     load();
//   };

//   const downloadCsv = async () => {
//     const res = await exportSubmissionsCsv(assignmentId);
//     const blob = new Blob([res.data], { type: "text/csv" });
//     const url = window.URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = `submissions-${assignmentId}.csv`;
//     a.click();
//     window.URL.revokeObjectURL(url);
//   };

//   return (
//     <div className="p-4">
//       <div className="flex justify-between items-center mb-4">
//         <h2 className="text-xl font-semibold">Submissions</h2>
//         <button onClick={downloadCsv} className="bg-gray-800 text-white px-3 py-1 rounded">Export CSV</button>
//       </div>

//       {loading ? <div>Loading...</div> : (
//         <div className="space-y-3">
//           {rows.map(r => (
//             <div key={r.id} className="bg-white p-3 rounded shadow flex flex-col md:flex-row md:justify-between">
//               <div>
//                 <div className="font-semibold">{r.student_enrollment}</div>
//                 <div className="text-sm text-gray-600">{r.message}</div>
//                 <div className="text-xs text-gray-400">{r.created_at}</div>
//                 {r.file_url && <a href={r.file_url} target="_blank" rel="noreferrer" className="text-blue-600 underline">{r.file_name}</a>}
//               </div>
//               <div className="mt-3 md:mt-0 flex gap-2">
//                 <button onClick={()=>changeStatus(r.id,"approved")} className="px-3 py-1 bg-green-600 text-white rounded">Approve</button>
//                 <button onClick={()=>changeStatus(r.id,"rejected")} className="px-3 py-1 bg-red-600 text-white rounded">Reject</button>
//               </div>
//             </div>
//           ))}
//           {rows.length === 0 && <div className="text-gray-500">No submissions yet.</div>}
//         </div>
//       )}
//     </div>
//   );
// };

// export default FacultySubmissionsPage;




// src/pages/faculty/FacultySubmissionsPage.jsx
import React, { useEffect, useState } from "react";
import {
  getAssignmentSubmissions,
  updateSubmissionStatus,
  exportSubmissionsCsv,
} from "../../services/assignmentApi";
import { useParams } from "react-router-dom";

const FacultySubmissionsPage = () => {
  const { assignmentId } = useParams();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await getAssignmentSubmissions(assignmentId);
      setRows(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [assignmentId]);

  const changeStatus = async (id, status) => {
    const comment = prompt("Add a comment (optional):") || "";
    await updateSubmissionStatus(id, { status, teacherComment: comment });
    load();
  };

  const downloadCsv = async () => {
    const res = await exportSubmissionsCsv(assignmentId);
    const blob = new Blob([res.data], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `submissions-${assignmentId}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-gray-50 px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-800 sm:text-2xl">
              Submissions
            </h2>
            <p className="text-xs text-gray-500 sm:text-sm">
              Review and update the status of student submissions.
            </p>
          </div>
          <button
            onClick={downloadCsv}
            className="inline-flex items-center justify-center px-4 py-2 text-xs font-medium text-white bg-gray-800 rounded-lg hover:bg-gray-900 transition sm:text-sm"
          >
            Export CSV
          </button>
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex items-center justify-center py-10">
            <p className="text-sm text-gray-500">Loading submissions...</p>
          </div>
        ) : (
          <div className="space-y-3">
            {rows.map((r) => (
              <div
                key={r.id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 sm:p-4 flex flex-col gap-3 md:flex-row md:items-start md:justify-between"
              >
                {/* Left content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="text-sm font-semibold text-gray-800 break-all">
                      {r.student_enrollment}
                    </div>
                    {r.status && (
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${
                          r.status === "approved"
                            ? "bg-green-50 text-green-700"
                            : r.status === "rejected"
                            ? "bg-red-50 text-red-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {r.status.charAt(0).toUpperCase() + r.status.slice(1)}
                      </span>
                    )}
                  </div>

                  {r.message && (
                    <p className="text-xs sm:text-sm text-gray-700 break-words">
                      {r.message}
                    </p>
                  )}

                  <div className="mt-1 text-[11px] text-gray-400 sm:text-xs">
                    {r.created_at}
                  </div>

                  {r.file_url && (
                    <a
                      href={r.file_url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-block text-xs sm:text-sm text-blue-600 underline break-all"
                    >
                      {r.file_name}
                    </a>
                  )}

                  {r.teacher_comment && (
                    <p className="mt-2 text-[11px] sm:text-xs text-gray-500">
                      <span className="font-medium">Your comment: </span>
                      {r.teacher_comment}
                    </p>
                  )}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-2 md:flex-col md:items-end md:justify-center">
                  <button
                    onClick={() => changeStatus(r.id, "approved")}
                    className="px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg bg-green-600 text-white hover:bg-green-700 transition"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => changeStatus(r.id, "rejected")}
                    className="px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg bg-red-600 text-white hover:bg-red-700 transition"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}

            {rows.length === 0 && (
              <div className="py-8 text-center text-sm text-gray-500">
                No submissions yet.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default FacultySubmissionsPage;
