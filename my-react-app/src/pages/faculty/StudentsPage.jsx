// import React, { useEffect, useState } from "react";
// import { getFacultyStudentsRequest } from "../../services/facultyApi";
// import { useOutletContext } from "react-router-dom";

// const StudentsPage = () => {
//   const { user } = useOutletContext();
//   const [students, setStudents] = useState([]);
//   const [search, setSearch] = useState("");

//   useEffect(() => {
//     if (!user?.enrollmentNo) return;

//     const load = async () => {
//       try {
//         const res = await getFacultyStudentsRequest(user.enrollmentNo, search);
//         setStudents(res.data || []);
//       } catch (err) {
//         console.error(err);
//         alert("Failed to load students");
//       }
//     };
//     load();
//   }, [user, search]);

//   if (!user) return <div>Please login</div>;

//   return (
//     <div className="p-4">
//       <h1 className="text-2xl font-bold mb-4">My Students</h1>

//       <input
//         placeholder="Search by name"
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         className="border px-3 py-2 rounded w-full mb-4"
//       />

//       <table className="w-full border">
//         <thead>
//           <tr className="bg-gray-200">
//             <th className="p-2 border">Name</th>
//             <th className="p-2 border">Enrollment</th>
//             <th className="p-2 border">Section</th>
//             <th className="p-2 border">Department</th>
//             <th className="p-2 border">Mobile</th>
//             <th className="p-2 border">Year</th>
//           </tr>
//         </thead>

//         <tbody>
//           {students.length === 0 ? (
//             <tr>
//               <td colSpan={6} className="text-center p-4 text-gray-500">
//                 No students found.
//               </td>
//             </tr>
//           ) : (
//             students.map((s) => (
//               <tr key={s.id} className="hover:bg-gray-100">
//                 <td className="p-2 border">{s.name}</td>
//                 <td className="p-2 border">{s.enrollment_no}</td>
//                 <td className="p-2 border">{s.section}</td>
//                 <td className="p-2 border">{s.department}</td>
//                 <td className="p-2 border">{s.mobile_no}</td>
//                 <td className="p-2 border">{s.year}</td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default StudentsPage;








// src/pages/faculty/StudentsPage.jsx
import React, { useEffect, useState } from "react";
import { getFacultyStudentsRequest } from "../../services/facultyApi";
import { useOutletContext } from "react-router-dom";

const StudentsPage = () => {
  const { user } = useOutletContext();
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!user?.enrollmentNo) return;

    const load = async () => {
      try {
        const res = await getFacultyStudentsRequest(user.enrollmentNo, search);
        setStudents(res.data || []);
      } catch (err) {
        console.error(err);
        alert("Failed to load students");
      }
    };
    load();
  }, [user, search]);

  if (!user) return <div>Please login</div>;

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-gray-50 px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
      <div className="max-w-6xl mx-auto space-y-4">
        {/* Header */}
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-semibold text-gray-800 sm:text-2xl">
              My Students
            </h1>
            <p className="text-xs text-gray-500 sm:text-sm">
              View and search students assigned under your mentorship.
            </p>
          </div>
          {students.length > 0 && (
            <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-[11px] font-medium text-blue-700 sm:text-xs">
              Total: {students.length}
            </span>
          )}
        </div>

        {/* Search bar card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 sm:p-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <label className="text-xs text-gray-600 sm:text-sm">
              Search by name:
            </label>
            <input
              placeholder="Type student name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full sm:w-72 border border-gray-300 rounded-lg px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Students table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="overflow-x-auto">
            <table className="min-w-[720px] w-full text-xs sm:text-sm">
              <thead>
                <tr className="bg-gray-100 text-gray-700">
                  <th className="p-2 sm:p-3 text-left font-medium border-b border-gray-100">
                    Name
                  </th>
                  <th className="p-2 sm:p-3 text-left font-medium border-b border-gray-100">
                    Enrollment
                  </th>
                  <th className="p-2 sm:p-3 text-left font-medium border-b border-gray-100">
                    Section
                  </th>
                  <th className="p-2 sm:p-3 text-left font-medium border-b border-gray-100">
                    Department
                  </th>
                  <th className="p-2 sm:p-3 text-left font-medium border-b border-gray-100">
                    Mobile
                  </th>
                  <th className="p-2 sm:p-3 text-left font-medium border-b border-gray-100">
                    Year
                  </th>
                </tr>
              </thead>

              <tbody>
                {students.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="text-center p-4 sm:p-6 text-gray-500 text-xs sm:text-sm"
                    >
                      No students found.
                    </td>
                  </tr>
                ) : (
                  students.map((s) => (
                    <tr
                      key={s.id}
                      className="hover:bg-gray-50 border-t border-gray-100"
                    >
                      <td className="p-2 sm:p-3 align-middle">
                        <span className="font-medium text-gray-800">
                          {s.name}
                        </span>
                      </td>
                      <td className="p-2 sm:p-3 align-middle text-gray-700">
                        {s.enrollment_no}
                      </td>
                      <td className="p-2 sm:p-3 align-middle text-gray-700">
                        {s.section}
                      </td>
                      <td className="p-2 sm:p-3 align-middle text-gray-700">
                        {s.department}
                      </td>
                      <td className="p-2 sm:p-3 align-middle text-gray-700">
                        {s.mobile_no}
                      </td>
                      <td className="p-2 sm:p-3 align-middle text-gray-700">
                        {s.year}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <p className="px-4 py-2 text-[11px] text-gray-500 sm:text-xs">
            Tip: On smaller screens, swipe/scroll horizontally to view all
            columns.
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudentsPage;
