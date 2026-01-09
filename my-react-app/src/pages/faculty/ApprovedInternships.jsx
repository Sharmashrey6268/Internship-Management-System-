// // src/pages/faculty/ApprovedInternships.jsx
// import React, { useEffect, useState } from "react";
// import { getApprovedInternships } from "../../services/facultyApi";
// import { useOutletContext } from "react-router-dom";

// const ApprovedInternships = () => {
//   const { user } = useOutletContext();
//   const [rows, setRows] = useState([]);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     if (!user?.userId) return;
//     const load = async () => {
//       setLoading(true);
//       try {
//         const res = await getApprovedInternships(user.enrollmentNo);
//         setRows(res.data || []);
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     load();
//   }, [user]);

//   return (
//     <div>
//       <h2 className="text-xl font-bold mb-4">Approved Internships</h2>
//       {loading ? <p>Loading...</p> : (
//         <div>
//           {rows.length === 0 ? <p>No approved internships</p> : (
//             <ul>
//               {rows.map(r => (
//                 <li key={r.id} className="p-2 border-b">
//                   <strong>{r.company_name}</strong> — Student: {r.enrollment_no} ({r.self_registration?.name})
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default ApprovedInternships;




// src/pages/faculty/ApprovedInternships.jsx
import React, { useEffect, useState } from "react";
import { getApprovedInternships } from "../../services/facultyApi";
import { useOutletContext } from "react-router-dom";

const ApprovedInternships = () => {
  const { user } = useOutletContext();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user?.userId) return;

    const load = async () => {
      setLoading(true);
      try {
        const res = await getApprovedInternships(user.enrollmentNo);
        setRows(res.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [user]);

  return (
    <div className="w-full px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8 bg-gray-50 min-h-[calc(100vh-4rem)]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-800">
            Approved Internships
          </h2>
          {rows.length > 0 && (
            <p className="text-xs sm:text-sm text-gray-500">
              Total approved: <span className="font-semibold">{rows.length}</span>
            </p>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-10">
            <p className="text-gray-500 text-sm sm:text-base">Loading...</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && rows.length === 0 && (
          <div className="flex justify-center items-center py-10">
            <p className="text-gray-500 text-sm sm:text-base text-center">
              No approved internships found.
            </p>
          </div>
        )}

        {/* Data Grid */}
        {!loading && rows.length > 0 && (
          <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rows.map((r) => (
              <article
                key={r.id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-5 flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                {/* Company Name */}
                <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-2">
                  {r.company_name}
                </h3>

                {/* Student Info */}
                <div className="space-y-1 text-xs sm:text-sm text-gray-600 mb-3">
                  <p>
                    <span className="font-medium">Student:</span>{" "}
                    {r.self_registration?.name || "N/A"}
                  </p>
                  <p>
                    <span className="font-medium">Enrollment No:</span>{" "}
                    {r.enrollment_no}
                  </p>
                </div>

                {/* Footer / Badge */}
                <div className="mt-auto flex items-center justify-between pt-2 border-t border-gray-100">
                  <span className="inline-flex items-center rounded-full px-2.5 py-1 text-[11px] sm:text-xs font-medium bg-green-50 text-green-700">
                    Approved
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ApprovedInternships;
