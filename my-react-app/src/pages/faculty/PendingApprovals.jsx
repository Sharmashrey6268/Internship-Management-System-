// import React, { useEffect, useState } from "react";
// import {
//   getPendingCompanies,
//   approveCompanyRequest,
//   rejectCompanyRequest,
// } from "../../services/facultyApi";

// const PendingApprovals = () => {
//   const [pending, setPending] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [rejecting, setRejecting] = useState({ id: null, reason: "" });

//   const load = async () => {
//     setLoading(true);
//     try {
//       const res = await getPendingCompanies();
//       setPending(res.data || []);
//     } catch (err) {
//       console.error("load pending error:", err);
//       alert("Failed to load pending companies");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     load();
//   }, []);

//   const onApprove = async (id) => {
//     try {
//       await approveCompanyRequest(id);
//       load();
//     } catch (err) {
//       console.error(err);
//       alert("Failed to approve");
//     }
//   };

//   const onReject = async () => {
//     if (!rejecting.id) return;
//     try {
//       await rejectCompanyRequest(rejecting.id, rejecting.reason);
//       setRejecting({ id: null, reason: "" });
//       load();
//     } catch (err) {
//       console.error(err);
//       alert("Failed to reject");
//     }
//   };

//   return (
//     <div>
//       <h2 className="text-xl font-bold mb-4">Company Registrations - Pending</h2>

//       {loading ? (
//         <p>Loading...</p>
//       ) : pending.length === 0 ? (
//         <p>No pending companies</p>
//       ) : (
//         <table className="w-full border">
//           <thead>
//             <tr className="bg-gray-100">
//               <th className="p-2 border">Company</th>
//               <th className="p-2 border">Contact</th>
//               <th className="p-2 border">Student</th>
//               <th className="p-2 border">Start</th>
//               <th className="p-2 border">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {pending.map((p) => (
//               <tr key={p.id} className="hover:bg-gray-50">
//                 <td className="p-2 border">{p.company_name}</td>
//                 <td className="p-2 border">{p.hr_name} / {p.contact_no}</td>
//                 <td className="p-2 border">{p.enrollment_no}</td>
//                 <td className="p-2 border">{p.start_date}</td>
//                 <td className="p-2 border">
//                   <button
//                     onClick={() => onApprove(p.id)}
//                     className="mr-2 px-3 py-1 bg-green-600 text-white rounded"
//                   >
//                     Approve
//                   </button>
//                   <button
//                     onClick={() => setRejecting({ id: p.id, reason: "" })}
//                     className="px-3 py-1 bg-red-600 text-white rounded"
//                   >
//                     Reject
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}

//       {rejecting.id && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
//           <div className="bg-white p-4 rounded w-96">
//             <h3 className="font-semibold mb-2">Reject Company</h3>
//             <textarea
//               value={rejecting.reason}
//               onChange={(e) => setRejecting((r) => ({ ...r, reason: e.target.value }))}
//               className="w-full border p-2"
//               rows={4}
//             />
//             <div className="flex justify-end gap-2 mt-3">
//               <button
//                 onClick={() => setRejecting({ id: null, reason: "" })}
//                 className="px-3 py-1 border rounded"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={onReject}
//                 className="px-3 py-1 bg-red-600 text-white rounded"
//               >
//                 Submit
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default PendingApprovals;











// src/pages/faculty/PendingApprovals.jsx
import React, { useEffect, useState } from "react";
import {
  getPendingCompanies,
  approveCompanyRequest,
  rejectCompanyRequest,
} from "../../services/facultyApi";

const PendingApprovals = () => {
  const [pending, setPending] = useState([]);
  const [loading, setLoading] = useState(false);
  const [rejecting, setRejecting] = useState({ id: null, reason: "" });

  const load = async () => {
    setLoading(true);
    try {
      const res = await getPendingCompanies();
      setPending(res.data || []);
    } catch (err) {
      console.error("load pending error:", err);
      alert("Failed to load pending companies");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onApprove = async (id) => {
    try {
      await approveCompanyRequest(id);
      load();
    } catch (err) {
      console.error(err);
      alert("Failed to approve");
    }
  };

  const onReject = async () => {
    if (!rejecting.id) return;
    try {
      await rejectCompanyRequest(rejecting.id, rejecting.reason);
      setRejecting({ id: null, reason: "" });
      load();
    } catch (err) {
      console.error(err);
      alert("Failed to reject");
    }
  };

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-gray-50 px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-800 sm:text-2xl">
              Company Registrations - Pending
            </h2>
            <p className="text-xs text-gray-500 sm:text-sm">
              Review and approve or reject company internship requests.
            </p>
          </div>
          {pending.length > 0 && !loading && (
            <span className="inline-flex items-center self-start sm:self-auto rounded-full bg-amber-50 px-3 py-1 text-[11px] font-medium text-amber-700 sm:text-xs">
              Pending: {pending.length}
            </span>
          )}
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex items-center justify-center py-10">
            <p className="text-sm text-gray-500">Loading...</p>
          </div>
        ) : pending.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-6 text-center">
            <p className="text-sm text-gray-500">No pending companies.</p>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 sm:p-4">
            <div className="overflow-x-auto">
              <table className="min-w-[680px] w-full text-xs sm:text-sm">
                <thead>
                  <tr className="bg-gray-50 text-gray-700">
                    <th className="p-2 text-left font-medium border-b border-gray-100">
                      Company
                    </th>
                    <th className="p-2 text-left font-medium border-b border-gray-100">
                      Contact
                    </th>
                    <th className="p-2 text-left font-medium border-b border-gray-100">
                      Student
                    </th>
                    <th className="p-2 text-left font-medium border-b border-gray-100">
                      Start
                    </th>
                    <th className="p-2 text-left font-medium border-b border-gray-100">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {pending.map((p) => (
                    <tr
                      key={p.id}
                      className="hover:bg-gray-50 border-b border-gray-50"
                    >
                      <td className="p-2 align-top">
                        <div className="font-medium text-gray-800">
                          {p.company_name}
                        </div>
                        {p.company_address && (
                          <div className="mt-1 text-[11px] text-gray-500 line-clamp-2">
                            {p.company_address}
                          </div>
                        )}
                      </td>
                      <td className="p-2 align-top text-gray-700">
                        <div className="text-xs sm:text-sm">
                          {p.hr_name || "-"}
                        </div>
                        <div className="text-[11px] text-gray-500">
                          {p.contact_no}
                        </div>
                        {p.hr_email && (
                          <div className="text-[11px] text-gray-500 break-all">
                            {p.hr_email}
                          </div>
                        )}
                      </td>
                      <td className="p-2 align-top text-gray-700">
                        <div className="text-xs sm:text-sm">
                          {p.enrollment_no}
                        </div>
                        {p.student_name && (
                          <div className="text-[11px] text-gray-500">
                            {p.student_name}
                          </div>
                        )}
                      </td>
                      <td className="p-2 align-top text-gray-700">
                        <div className="text-xs sm:text-sm">
                          {p.start_date}
                        </div>
                        {p.end_date && (
                          <div className="text-[11px] text-gray-500">
                            to {p.end_date}
                          </div>
                        )}
                      </td>
                      <td className="p-2 align-top">
                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => onApprove(p.id)}
                            className="px-3 py-1.5 text-xs sm:text-sm rounded-lg bg-green-600 text-white hover:bg-green-700 transition"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() =>
                              setRejecting({ id: p.id, reason: "" })
                            }
                            className="px-3 py-1.5 text-xs sm:text-sm rounded-lg bg-red-600 text-white hover:bg-red-700 transition"
                          >
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-[11px] text-gray-500">
              Tip: Scroll horizontally on smaller screens to view all columns.
            </p>
          </div>
        )}

        {/* Reject Modal */}
        {rejecting.id && (
          <div className="fixed inset-0 z-40 flex items-center justify-center bg-black bg-opacity-40 px-4">
            <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-4 sm:p-5">
              <h3 className="text-base font-semibold text-gray-800 mb-3">
                Reject Company
              </h3>
              <p className="text-xs text-gray-500 mb-2 sm:text-sm">
                Please provide a reason for rejection. This may be shared with
                the student/company.
              </p>
              <textarea
                value={rejecting.reason}
                onChange={(e) =>
                  setRejecting((r) => ({ ...r, reason: e.target.value }))
                }
                className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:outline-none focus:ring-1 focus:ring-red-500"
                rows={4}
                placeholder="Reason for rejection..."
              />
              <div className="mt-4 flex items-center justify-end gap-2">
                <button
                  onClick={() => setRejecting({ id: null, reason: "" })}
                  className="px-3 py-1.5 text-xs sm:text-sm rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={onReject}
                  className="px-3 py-1.5 text-xs sm:text-sm rounded-lg bg-red-600 text-white hover:bg-red-700 transition disabled:opacity-60"
                  disabled={!rejecting.reason.trim()}
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PendingApprovals;
