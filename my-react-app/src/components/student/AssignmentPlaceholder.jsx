// import { useEffect, useState } from "react";
// import { getStudentAssignments } from "../../services/facultyApi";

// const AssignmentPlaceholder = ({ enrollmentNo }) => {
//   const [rows, setRows] = useState([]);

//   useEffect(() => {
//     (async () => {
//       const res = await getStudentAssignments(enrollmentNo);
//       setRows(res.data || []);
//     })();
//   }, [enrollmentNo]);

//   return (
//     <div className="bg-white rounded-xl shadow p-6">
//       <h2 className="text-xl font-bold mb-4">Your Assignments</h2>

//       {rows.length === 0 && (
//         <p className="text-gray-600">No assignments yet.</p>
//       )}

//       {rows.map((a) => (
//         <div key={a.id} className="p-3 border rounded mb-3">
//           <h3 className="font-semibold">{a.title}</h3>
//           <p>{a.description}</p>

//           {/* file link */}
//           {a.file_url && (
//             <a
//               href={a.file_url}
//               target="_blank"
//               className="text-blue-600 underline block mt-1"
//             >
//               {a.file_name}
//             </a>
//           )}

//           <div className="text-sm text-gray-500 mt-1">
//             Due date: {a.due_date}
//           </div>

//           {a.student_enrollment && (
//             <div className="text-xs text-red-500">
//               Assigned only to you ({a.student_enrollment})
//             </div>
//           )}
//         </div>
//       ))}
//     </div>
//   );
// };

// export default AssignmentPlaceholder;





//updated
// src/components/student/AssignmentPlaceholder.jsx
// import React, { useEffect, useState } from "react";
// import { getStudentAssignments } from "../../services/facultyApi";

// const AssignmentPlaceholder = ({ enrollmentNo }) => {
//   const [rows, setRows] = useState([]);

//   useEffect(() => {
//     if (!enrollmentNo) return;

//     (async () => {
//       try {
//         const res = await getStudentAssignments(enrollmentNo);
//         console.log("STUDENT ASSIGNMENTS =", res.data);
//         setRows(res.data || []);
//       } catch (e) {
//         console.error("Error loading student assignments:", e);
//       }
//     })();
//   }, [enrollmentNo]);

//   return (
//     <div className="p-6 bg-white rounded shadow">
//       <h2 className="text-xl font-semibold mb-3">Your Assignments</h2>

//       {rows.length === 0 && (
//         <p className="text-gray-500">No assignments yet.</p>
//       )}

//       {rows.map((a) => (
//         <div key={a.id} className="border p-4 rounded mb-4">
//           <h3 className="text-lg font-semibold">{a.title}</h3>
//           <p className="text-sm text-gray-700">{a.description}</p>

//           {a.file_url && (
//             <a
//               href={a.file_url}
//               target="_blank"
//               className="text-blue-600 underline block mt-1"
//             >
//               {a.file_name}
//             </a>
//           )}

//           <p className="text-xs text-gray-400 mt-2">
//             Due Date: {a.due_date || "No due date"}
//           </p>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default AssignmentPlaceholder;
