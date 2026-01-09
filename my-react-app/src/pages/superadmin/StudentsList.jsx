// // my-react-app/src/pages/superadmin/StudentsList.jsx
// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { getSuperadminStudentsRequest } from "../../services/superAdminApi";

// export default function StudentsListPage() {
//   const [students, setStudents] = useState([]);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   const load = async () => {
//     try {
//       setLoading(true);
//       const res = await getSuperadminStudentsRequest(search);
//       setStudents(res.data.students || []);
//     } catch (err) {
//       console.error("students load error:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     load();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const handleSearch = (e) => {
//     e.preventDefault();
//     load();
//   };

//   return (
//     <div className="space-y-4">
//       <h2 className="text-xl font-bold">All Students</h2>

//       <form onSubmit={handleSearch} className="flex gap-2">
//         <input
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           placeholder="Search by name or enrollment..."
//           className="border rounded-lg px-3 py-2 flex-1 text-sm"
//         />
//         <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">
//           Search
//         </button>
//       </form>

//       {loading && <p className="text-sm text-gray-500">Loading...</p>}

//       <div className="bg-white rounded-xl shadow overflow-auto">
//         <table className="min-w-full text-sm">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="text-left px-3 py-2">Enrollment</th>
//               <th className="text-left px-3 py-2">Name</th>
//               <th className="text-left px-3 py-2">Email</th>
//               <th className="text-left px-3 py-2">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {students.length === 0 && !loading && (
//               <tr>
//                 <td colSpan={4} className="px-3 py-4 text-center text-gray-500">
//                   No students found.
//                 </td>
//               </tr>
//             )}

//             {students.map((s) => (
//               <tr key={s.id} className="border-t hover:bg-gray-50">
//                 <td className="px-3 py-2 font-mono text-xs">{s.enrollment_no}</td>
//                 <td className="px-3 py-2">{s.student_name}</td>
//                 <td className="px-3 py-2 text-xs">{s.gmail}</td>
//                 <td className="px-3 py-2">
//                   <button
//                     onClick={() =>
//                       navigate(`/superadmin/students/${s.enrollment_no}`)
//                     }
//                     className="text-blue-600 text-xs underline"
//                   >
//                     View details
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }







// my-react-app/src/pages/superadmin/StudentsList.jsx// my-react-app/src/pages/superadmin/StudentsList.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getSuperadminStudentsRequest } from "../../services/superAdminApi";

export default function StudentsListPage() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const load = async () => {
    try {
      setLoading(true);
      const res = await getSuperadminStudentsRequest(search);
      setStudents(res.data.students || []);
    } catch (err) {
      console.error("students load error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    load();
  };

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-gray-50">
      <div className="max-w-6xl mx-auto space-y-4">
        {/* Header */}
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold text-gray-800">
              All Students
            </h2>
            <p className="text-[11px] sm:text-sm text-gray-500">
              Search and view all registered students.
            </p>
          </div>
          {students.length > 0 && !loading && (
            <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-[10px] sm:text-xs font-medium text-blue-700">
              Total: {students.length}
            </span>
          )}
        </div>

        {/* Search Form */}
        <form
          onSubmit={handleSearch}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 sm:p-4 flex flex-col gap-2 sm:flex-row sm:items-center"
        >
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or enrollment..."
            className="border border-gray-300 rounded-lg px-3 py-2 flex-1 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <button
            className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-lg text-xs sm:text-sm font-medium hover:bg-blue-700 active:scale-[0.98] transition"
          >
            Search
          </button>
        </form>

        {loading && (
          <p className="text-xs sm:text-sm text-gray-500">
            Loading students...
          </p>
        )}

        {/* Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-[520px] w-full text-[11px] sm:text-sm">
              <thead className="bg-gray-50 text-gray-700">
                <tr>
                  <th className="text-left px-3 py-2 sm:py-3 font-medium">
                    Enrollment
                  </th>
                  <th className="text-left px-3 py-2 sm:py-3 font-medium">
                    Name
                  </th>
                  <th className="text-left px-3 py-2 sm:py-3 font-medium">
                    Email
                  </th>
                  <th className="text-left px-3 py-2 sm:py-3 font-medium">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {students.length === 0 && !loading && (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-3 py-4 sm:py-6 text-center text-gray-500"
                    >
                      No students found.
                    </td>
                  </tr>
                )}

                {students.map((s) => (
                  <tr
                    key={s.id}
                    className="border-t border-gray-100 hover:bg-gray-50"
                  >
                    <td className="px-3 py-2 sm:py-3 font-mono text-[10px] sm:text-xs">
                      {s.enrollment_no}
                    </td>
                    <td className="px-3 py-2 sm:py-3 text-gray-800">
                      {s.student_name}
                    </td>
                    <td className="px-3 py-2 sm:py-3 text-[10px] sm:text-xs text-gray-700 break-all">
                      {s.gmail}
                    </td>
                    <td className="px-3 py-2 sm:py-3">
                      <button
                        onClick={() =>
                          navigate(`/superadmin/students/${s.enrollment_no}`)
                        }
                        className="text-blue-600 text-[11px] sm:text-xs underline hover:text-blue-700"
                      >
                        View details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="px-4 py-2 text-[10px] sm:text-xs text-gray-500">
            Tip: On smaller screens, scroll horizontally to see the full table.
          </p>
        </div>
      </div>
    </div>
  );
}
