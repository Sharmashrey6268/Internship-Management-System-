// // my-react-app/src/pages/superadmin/StudentDetails.jsx
// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import { getSuperadminStudentDetailsRequest } from "../../services/superAdminApi";

// export default function StudentDetailsPage() {
//   const { enrollmentNo } = useParams();
//   const [data, setData] = useState(null);

//   useEffect(() => {
//     (async () => {
//       try {
//         const res = await getSuperadminStudentDetailsRequest(enrollmentNo);
//         setData(res.data);
//       } catch (err) {
//         console.error("student details error:", err);
//       }
//     })();
//   }, [enrollmentNo]);

//   if (!data) {
//     return <p className="text-sm text-gray-500">Loading student details...</p>;
//   }

//   const { student, selfReg, companyReg, reports, submissions } = data;

//   const downloadJson = () => {
//     const blob = new Blob([JSON.stringify(data, null, 2)], {
//       type: "application/json",
//     });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = `student_${enrollmentNo}.json`;
//     a.click();
//     URL.revokeObjectURL(url);
//   };

//   return (
//     <div className="space-y-6">
//       <div className="flex justify-between items-start">
//         <div>
//           <h2 className="text-xl font-bold">Student: {student.student_name}</h2>
//           <p className="text-xs text-gray-500">
//             Enrollment: {student.enrollment_no} • Email: {student.gmail}
//           </p>
//         </div>
//         <button
//           onClick={downloadJson}
//           className="px-4 py-1.5 bg-gray-800 text-white rounded-lg text-xs"
//         >
//           Download JSON
//         </button>
//       </div>

//       {/* Self Registration */}
//       <section className="bg-white rounded-xl shadow p-4 text-sm">
//         <h3 className="font-semibold mb-2">Self Registration</h3>
//         {!selfReg ? (
//           <p className="text-gray-500 text-xs">Not submitted.</p>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs">
//             <Field label="Section" value={selfReg.section} />
//             <Field label="Department" value={selfReg.department} />
//             <Field label="Course" value={selfReg.course} />
//             <Field label="Specialization" value={selfReg.specialization} />
//             <Field label="Mobile" value={selfReg.mobile_no} />
//             <Field label="Year" value={selfReg.year} />
//             <Field label="Internal Mentor" value={selfReg.college_internal_mentor} />
//           </div>
//         )}
//       </section>

//       {/* Company Registration */}
//       <section className="bg-white rounded-xl shadow p-4 text-sm">
//         <h3 className="font-semibold mb-2">Company Registration</h3>
//         {!companyReg ? (
//           <p className="text-gray-500 text-xs">Not submitted.</p>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs">
//             <Field label="Company Name" value={companyReg.company_name} />
//             <Field label="Registration No" value={companyReg.company_registration_no} />
//             <Field label="Mode" value={companyReg.internship_mode} />
//             <Field label="Type" value={companyReg.internship_type} />
//             <Field label="Start Date" value={companyReg.start_date} />
//             <Field label="End Date" value={companyReg.end_date} />
//             <Field label="Contact No" value={companyReg.contact_no} />
//             <Field label="Email" value={companyReg.email} />
//           </div>
//         )}
//       </section>

//       {/* Reports */}
//       <section className="bg-white rounded-xl shadow p-4 text-sm">
//         <h3 className="font-semibold mb-2">Reports</h3>
//         {(!reports || reports.length === 0) ? (
//           <p className="text-gray-500 text-xs">No reports submitted.</p>
//         ) : (
//           <div className="space-y-2 text-xs">
//             {reports.map((r) => (
//               <div
//                 key={r.id}
//                 className="border rounded-lg px-3 py-2 flex justify-between items-center"
//               >
//                 <div>
//                   <div>
//                     {r.period_from} → {r.period_to}
//                   </div>
//                   <div className="text-[11px] text-gray-500">
//                     Status: {r.status}
//                   </div>
//                 </div>
//                 <a
//                   href={r.file_url}
//                   target="_blank"
//                   rel="noreferrer"
//                   className="text-blue-600 underline text-xs"
//                 >
//                   View PDF
//                 </a>
//               </div>
//             ))}
//           </div>
//         )}
//       </section>

//       {/* Submissions */}
//       <section className="bg-white rounded-xl shadow p-4 text-sm">
//         <h3 className="font-semibold mb-2">Assignments & Submissions</h3>
//         {(!submissions || submissions.length === 0) ? (
//           <p className="text-gray-500 text-xs">No assignment submissions.</p>
//         ) : (
//           <div className="space-y-1 text-xs">
//             {submissions.map((s) => (
//               <div key={s.id} className="border rounded-lg px-3 py-2">
//                 <div>Status: {s.status}</div>
//                 {s.marks != null && <div>Marks: {s.marks}</div>}
//                 {s.teacher_comment && (
//                   <div className="text-[11px] text-gray-600">
//                     Comment: {s.teacher_comment}
//                   </div>
//                 )}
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




// my-react-app/src/pages/superadmin/StudentDetails.jsx// my-react-app/src/pages/superadmin/StudentDetails.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getSuperadminStudentDetailsRequest } from "../../services/superAdminApi";

const Field = ({ label, value }) => (
  <div>
    <div className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-wide">
      {label}
    </div>
    <div className="font-medium text-gray-800 text-xs sm:text-sm">
      {value ?? "-"}
    </div>
  </div>
);

export default function StudentDetailsPage() {
  const { enrollmentNo } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await getSuperadminStudentDetailsRequest(enrollmentNo);
        setData(res.data);
      } catch (err) {
        console.error("student details error:", err);
      }
    })();
  }, [enrollmentNo]);

  if (!data) {
    return (
      <p className="text-sm text-gray-500 px-2 sm:px-0 py-6">
        Loading student details...
      </p>
    );
  }

  const { student, selfReg, companyReg, reports, submissions } = data;

  const downloadJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `student_${enrollmentNo}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-gray-50">
      <div className="max-w-6xl mx-auto space-y-5">
        {/* Header */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold text-gray-800">
              Student: {student.student_name}
            </h2>
            <p className="text-[11px] sm:text-sm text-gray-500">
              Enrollment: {student.enrollment_no} • {student.gmail}
            </p>
          </div>
          <button
            onClick={downloadJson}
            className="px-3 sm:px-4 py-1.5 bg-gray-800 text-white rounded-lg text-xs sm:text-sm hover:bg-gray-900 active:scale-[0.98] transition self-start sm:self-auto"
          >
            Download JSON
          </button>
        </div>

        {/* Self Registration */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 sm:p-5 text-xs sm:text-sm">
          <h3 className="font-semibold mb-2 sm:mb-3 text-gray-700 text-sm sm:text-base">
            Self Registration
          </h3>
          {!selfReg ? (
            <p className="text-gray-500 text-xs sm:text-sm">Not submitted.</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              <Field label="Section" value={selfReg.section} />
              <Field label="Department" value={selfReg.department} />
              <Field label="Course" value={selfReg.course} />
              <Field label="Specialization" value={selfReg.specialization} />
              <Field label="Mobile" value={selfReg.mobile_no} />
              <Field label="Year" value={selfReg.year} />
              <Field
                label="Internal Mentor"
                value={selfReg.college_internal_mentor}
              />
            </div>
          )}
        </section>

        {/* Company Registration */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 sm:p-5 text-xs sm:text-sm">
          <h3 className="font-semibold mb-2 sm:mb-3 text-gray-700 text-sm sm:text-base">
            Company Registration
          </h3>
          {!companyReg ? (
            <p className="text-gray-500 text-xs sm:text-sm">Not submitted.</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              <Field label="Company Name" value={companyReg.company_name} />
              <Field
                label="Registration No"
                value={companyReg.company_registration_no}
              />
              <Field label="Mode" value={companyReg.internship_mode} />
              <Field label="Type" value={companyReg.internship_type} />
              <Field label="Start Date" value={companyReg.start_date} />
              <Field label="End Date" value={companyReg.end_date} />
              <Field label="Contact No" value={companyReg.contact_no} />
              <Field label="Email" value={companyReg.email} />
            </div>
          )}
        </section>

        {/* Reports */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 sm:p-5 text-xs sm:text-sm">
          <h3 className="font-semibold mb-2 sm:mb-3 text-gray-700 text-sm sm:text-base">
            Reports
          </h3>
          {!reports || reports.length === 0 ? (
            <p className="text-gray-500 text-xs sm:text-sm">
              No reports submitted.
            </p>
          ) : (
            <div className="space-y-2">
              {reports.map((r) => (
                <div
                  key={r.id}
                  className="border border-gray-200 rounded-lg px-3 py-2 sm:py-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="font-medium text-gray-800">
                      {r.period_from} → {r.period_to}
                    </div>
                    <div className="text-[11px] sm:text-xs text-gray-500 mt-0.5">
                      Status:{" "}
                      <span className="font-semibold capitalize">
                        {r.status}
                      </span>
                    </div>
                  </div>
                  <a
                    href={r.file_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 underline text-xs sm:text-sm break-all"
                  >
                    View PDF
                  </a>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Submissions */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 sm:p-5 text-xs sm:text-sm">
          <h3 className="font-semibold mb-2 sm:mb-3 text-gray-700 text-sm sm:text-base">
            Assignments & Submissions
          </h3>
          {!submissions || submissions.length === 0 ? (
            <p className="text-gray-500 text-xs sm:text-sm">
              No assignment submissions.
            </p>
          ) : (
            <div className="space-y-2">
              {submissions.map((s) => (
                <div
                  key={s.id}
                  className="border border-gray-200 rounded-lg px-3 py-2 sm:py-3"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-gray-700">
                      Status:{" "}
                      <span className="font-semibold capitalize">
                        {s.status}
                      </span>
                    </span>
                    {s.marks != null && (
                      <span className="text-gray-700">
                        • Marks: {s.marks}
                      </span>
                    )}
                  </div>
                  {s.teacher_comment && (
                    <div className="text-[11px] sm:text-xs text-gray-600 mt-1">
                      Comment: {s.teacher_comment}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
