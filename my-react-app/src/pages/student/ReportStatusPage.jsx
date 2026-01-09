// import { useEffect, useState } from "react";
// import { getStudentReports } from "../../services/reportApi";

// export default function ReportStatusPage({ enrollmentNo }) {
//   const [reports, setReports] = useState([]);

//   const load = async () => {
//     try {
//       const res = await getStudentReports(enrollmentNo);
//       setReports(res.data?.reports || []);
//     } catch (err) {
//       console.error("Error loading reports:", err);
//     }
//   };

//   useEffect(() => {
//     if (enrollmentNo) load();
//   }, [enrollmentNo]);

//   const statusColor = {
//     pending: "text-yellow-600 font-bold",
//     accepted: "text-green-600 font-bold",
//     rejected: "text-red-600 font-bold",
//   };

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-bold mb-6">My Internship Reports</h2>

//       {reports.length === 0 ? (
//         <p className="text-gray-500">No reports submitted yet.</p>
//       ) : (
//         <div className="space-y-4">
//           {reports.map((r) => (
//             <div key={r.id} className="bg-white shadow p-4 rounded border">
//               <p className="font-semibold">
//                 Period: {r.period_from} → {r.period_to}
//               </p>

//               <p>
//                 Status:{" "}
//                 <span className={statusColor[r.status]}>{r.status}</span>
//               </p>

//               <p>
//                 PDF:{" "}
//                 <a
//                   href={r.file_url}
//                   target="_blank"
//                   className="text-blue-600 underline"
//                 >
//                   View Report
//                 </a>
//               </p>

//               {r.status === "rejected" && (
//                 <p className="text-red-600 mt-2">Reason: {r.reject_reason}</p>
//               )}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }




// src/pages/student/ReportStatusPage.jsx (or wherever you keep it)
import { useEffect, useState } from "react";
import { getStudentReports } from "../../services/reportApi";

export default function ReportStatusPage({ enrollmentNo }) {
  const [reports, setReports] = useState([]);

  const load = async () => {
    try {
      const res = await getStudentReports(enrollmentNo);
      setReports(res.data?.reports || []);
    } catch (err) {
      console.error("Error loading reports:", err);
    }
  };

  useEffect(() => {
    if (enrollmentNo) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enrollmentNo]);

  const statusStyles = {
    pending: "bg-yellow-50 text-yellow-700",
    accepted: "bg-green-50 text-green-700",
    rejected: "bg-red-50 text-red-700",
  };

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-gray-50 px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
      <div className="max-w-4xl mx-auto space-y-4">
        {/* Header */}
        <div>
          <h2 className="text-xl font-semibold text-gray-800 sm:text-2xl">
            My Internship Reports
          </h2>
          <p className="text-xs text-gray-500 sm:text-sm">
            Track the status of your submitted internship reports.
          </p>
        </div>

        {/* Content */}
        {reports.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-6">
            <p className="text-sm text-gray-500">
              No reports submitted yet.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {reports.map((r) => (
              <div
                key={r.id}
                className="bg-white shadow-sm border border-gray-100 p-4 sm:p-5 rounded-xl flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-gray-800">
                    Period:{" "}
                    <span className="font-normal text-gray-700">
                      {r.period_from} → {r.period_to}
                    </span>
                  </p>

                  <p className="text-sm text-gray-700 flex items-center gap-2">
                    <span className="font-medium">Status:</span>
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        statusStyles[r.status] || "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {r.status?.charAt(0).toUpperCase() +
                        r.status?.slice(1)}
                    </span>
                  </p>

                  <p className="text-sm text-gray-700">
                    PDF:{" "}
                    <a
                      href={r.file_url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 underline break-all"
                    >
                      View Report
                    </a>
                  </p>

                  {r.status === "rejected" && r.reject_reason && (
                    <p className="text-xs sm:text-sm text-red-600 mt-1">
                      <span className="font-semibold">Reason:</span>{" "}
                      {r.reject_reason}
                    </p>
                  )}
                </div>

                {r.submitted_at && (
                  <p className="mt-3 text-[11px] sm:text-xs text-gray-400">
                    Submitted on: {r.submitted_at}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
