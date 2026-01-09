// // my-react-app/src/pages/superadmin/FacultyDetails.jsx
// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import { getSuperadminFacultyDetailsRequest } from "../../services/superAdminApi";

// export default function FacultyDetailsPage() {
//   const { enrollmentNo } = useParams();
//   const [data, setData] = useState(null);

//   useEffect(() => {
//     (async () => {
//       try {
//         const res = await getSuperadminFacultyDetailsRequest(enrollmentNo);
//         setData(res.data);
//       } catch (err) {
//         console.error("faculty details error:", err);
//       }
//     })();
//   }, [enrollmentNo]);

//   if (!data) {
//     return <p className="text-sm text-gray-500">Loading faculty details...</p>;
//   }

//   const { teacher, assignments, submissions } = data;

//   const totalStudents = new Set(
//     (submissions || []).map((s) => s.student_enrollment)
//   ).size;

//   return (
//     <div className="space-y-6">
//       <div className="flex justify-between items-start">
//         <div>
//           <h2 className="text-xl font-bold">{teacher.teacher_name}</h2>
//           <p className="text-xs text-gray-500">
//             Enrollment: {teacher.enrollment_no} • Email: {teacher.gmail}
//           </p>
//         </div>
//       </div>

//       <section className="bg-white rounded-xl shadow p-4 text-sm">
//         <h3 className="font-semibold mb-2">Overview</h3>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs">
//           <Field label="Total Assignments" value={assignments?.length ?? 0} />
//           <Field label="Total Submissions" value={submissions?.length ?? 0} />
//           <Field label="Unique Students" value={totalStudents} />
//         </div>
//       </section>

//       <section className="bg-white rounded-xl shadow p-4 text-sm">
//         <h3 className="font-semibold mb-2">Assignments</h3>
//         {(!assignments || assignments.length === 0) ? (
//           <p className="text-xs text-gray-500">No assignments created.</p>
//         ) : (
//           <div className="space-y-1 text-xs">
//             {assignments.map((a) => (
//               <div key={a.id} className="border rounded-lg px-3 py-2">
//                 <div className="font-semibold">{a.title}</div>
//                 <div className="text-[11px] text-gray-500">
//                   Due: {a.due_date || "N/A"}
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </section>
//     </div>
//   );
// }

// const Field = ({ label, value }) => (
//   <div>
//     <div className="text-[11px] text-gray-500 uppercase">{label}</div>
//     <div className="font-medium">{value ?? "-"}</div>
//   </div>
// );







// my-react-app/src/pages/superadmin/FacultyDetails.jsx// my-react-app/src/pages/superadmin/FacultyDetails.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getSuperadminFacultyDetailsRequest } from "../../services/superAdminApi";

const Field = ({ label, value }) => (
  <div>
    <p className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-wide">
      {label}
    </p>
    <p className="font-semibold text-gray-800 text-xs sm:text-sm">
      {value ?? "-"}
    </p>
  </div>
);

export default function FacultyDetailsPage() {
  const { enrollmentNo } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await getSuperadminFacultyDetailsRequest(enrollmentNo);
        setData(res.data);
      } catch (err) {
        console.error("faculty details error:", err);
      }
    })();
  }, [enrollmentNo]);

  if (!data) {
    return (
      <p className="text-sm text-gray-500 px-2 sm:px-0 py-6">
        Loading faculty details...
      </p>
    );
  }

  const { teacher, assignments, submissions } = data;

  const totalStudents = new Set(
    (submissions || []).map((s) => s.student_enrollment)
  ).size;

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-gray-50">
      <div className="max-w-5xl mx-auto space-y-5">
        {/* HEADER */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold text-gray-800">
              {teacher.teacher_name}
            </h2>
            <p className="text-[11px] sm:text-sm text-gray-500">
              Enrollment: {teacher.enrollment_no} • {teacher.gmail}
            </p>
          </div>

          <span className="inline-flex items-center self-start sm:self-auto px-3 py-1 text-[10px] sm:text-xs font-medium bg-blue-50 text-blue-700 rounded-full">
            Faculty Profile
          </span>
        </div>

        {/* OVERVIEW SECTION */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 sm:p-5">
          <h3 className="font-semibold text-gray-700 mb-3 text-sm sm:text-base">
            Overview
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            <Field
              label="Total Assignments"
              value={assignments?.length ?? 0}
            />
            <Field
              label="Total Submissions"
              value={submissions?.length ?? 0}
            />
            <Field label="Unique Students" value={totalStudents} />
          </div>
        </section>

        {/* ASSIGNMENTS SECTION */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 sm:p-5">
          <h3 className="font-semibold text-gray-700 mb-3 text-sm sm:text-base">
            Assignments Created
          </h3>

          {!assignments || assignments.length === 0 ? (
            <p className="text-xs sm:text-sm text-gray-500">
              No assignments created.
            </p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {assignments.map((a) => (
                <div
                  key={a.id}
                  className="border border-gray-200 rounded-lg px-3 py-2.5 sm:py-3.5 hover:bg-gray-50 transition"
                >
                  <div className="font-semibold text-sm text-gray-800">
                    {a.title}
                  </div>
                  <div className="text-[11px] sm:text-xs text-gray-500 mt-1">
                    Due Date: {a.due_date || "N/A"}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
