// // src/pages/faculty/AssignmentsPage.jsx  (updated)
// import React, { useState, useEffect } from "react";
// import {
//   createAssignmentRequest,
//   getAssignments,
//   getFacultyStudentsRequest,
// } from "../../services/facultyApi";
// import { useOutletContext } from "react-router-dom";

// const AssignmentsPage = () => {
//   const { user } = useOutletContext();
//   const [students, setStudents] = useState([]);
//   const [rows, setRows] = useState([]);
//   const [search, setSearch] = useState("");
//   const [selectAll, setSelectAll] = useState(false);
//   const [selected, setSelected] = useState({}); // { enrollment_no: true }

//   const [form, setForm] = useState({
//     title: "",
//     description: "",
//     dueDate: "",
//     studentEnrollment: "", // NOT used when using checkboxes
//     file: null,
//   });

//   useEffect(() => {
//     if (!user?.enrollmentNo) return;
//     loadStudents();
//     loadAssignments();
//   }, [user]);

//   useEffect(() => {
//     // when search changes, fetch students filtered on name
//     if (!user?.enrollmentNo) return;
//     const t = setTimeout(() => loadStudents(search), 300);
//     return () => clearTimeout(t);
//   }, [search]);

//   const loadStudents = async (q = "") => {
//     const res = await getFacultyStudentsRequest(user.enrollmentNo, q);
//     setStudents(res.data || []);
//     // reset selection
//     setSelected({});
//     setSelectAll(false);
//   };

//   const loadAssignments = async () => {
//     const res = await getAssignments(user.enrollmentNo);
//     setRows(res.data || []);
//   };

//   const toggleSelect = (enr) => {
//     setSelected(prev => {
//       const next = { ...prev };
//       if (next[enr]) delete next[enr];
//       else next[enr] = true;
//       // update selectAll
//       const allSelected = students.length > 0 && students.every(s => next[s.enrollment_no]);
//       setSelectAll(allSelected);
//       return next;
//     });
//   };

//   const onSelectAllClick = () => {
//     if (selectAll) {
//       setSelected({});
//       setSelectAll(false);
//     } else {
//       const map = {};
//       students.forEach(s => { map[s.enrollment_no] = true });
//       setSelected(map);
//       setSelectAll(true);
//     }
//   };

//   const handleFileChange = (e) => setForm({ ...form, file: e.target.files[0] });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     // If teacher chose checkboxes -> we will create N assignments each with studentEnrollment = enrollment (OR create single assignment with student_enrollment null?)
//     // Simpler: create one assignment per selected student. If none selected, create assignment for all (teacher's students).
//     const targetStudents = Object.keys(selected);
//     let targetList = [];

//     if (targetStudents.length > 0) {
//       targetList = targetStudents; // only selected
//     } else {
//       // no specific => all teacher's students
//       targetList = students.map(s => s.enrollment_no);
//     }

//     try {
//       for (let enr of targetList) {
//         const fd = new FormData();
//         fd.append("teacherId", user.enrollmentNo); // backend resolves to enrollment_no
//         fd.append("title", form.title);
//         fd.append("description", form.description);
//         fd.append("dueDate", form.dueDate);
//         fd.append("studentEnrollment", enr); // per-student assignment
//         if (form.file) fd.append("file", form.file);

//         await createAssignmentRequest(fd);
//       }

//       alert("Assignment(s) created for selected students.");
//       setForm({ title: "", description: "", dueDate: "", studentEnrollment: "", file: null });
//       loadAssignments();
//     } catch (err) {
//       console.error(err);
//       alert("Failed to create assignment.");
//     }
//   };

//   return (
//     <div className="container mx-auto p-4">
//       <h2 className="text-2xl font-semibold mb-4">Assignments</h2>

//       <div className="bg-white p-4 rounded shadow mb-6">
//         <form onSubmit={handleSubmit} className="grid gap-3 md:grid-cols-3">
//           <input className="col-span-2 border p-2 rounded" placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required />
//           <input type="date" className="border p-2 rounded" value={form.dueDate} onChange={e=>setForm({...form,dueDate:e.target.value})} />

//           <textarea className="md:col-span-3 border p-2 rounded" placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />

//           <input type="file" onChange={handleFileChange} className="border p-2 rounded" />

//           <div className="md:col-span-3 flex items-center gap-3">
//             <button className="px-4 py-2 bg-blue-600 text-white rounded">Send Assignment</button>
//             <div className="ml-auto">
//               <label className="text-sm mr-2">Select Students:</label>
//             </div>
//           </div>
//         </form>

//         {/* Students list + search (select only teacher's students) */}
//         <div className="mt-4">
//           <input
//             placeholder="Search students by name"
//             value={search}
//             onChange={(e)=>setSearch(e.target.value)}
//             className="border p-2 rounded w-full md:w-1/2 mb-3"
//           />

//           <div className="overflow-auto">
//             <table className="w-full text-sm">
//               <thead>
//                 <tr className="bg-gray-100">
//                   <th className="p-2">
//                     <input type="checkbox" checked={selectAll} onChange={onSelectAllClick} />
//                   </th>
//                   <th className="p-2 text-left">Name</th>
//                   <th className="p-2 text-left">Enrollment</th>
//                   <th className="p-2 text-left">Dept</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {students.map(s => (
//                   <tr key={s.enrollment_no} className="hover:bg-gray-50">
//                     <td className="p-2">
//                       <input type="checkbox" checked={!!selected[s.enrollment_no]} onChange={()=>toggleSelect(s.enrollment_no)} />
//                     </td>
//                     <td className="p-2">{s.name}</td>
//                     <td className="p-2">{s.enrollment_no}</td>
//                     <td className="p-2">{s.department}</td>
//                   </tr>
//                 ))}
//                 {students.length === 0 && (
//                   <tr><td colSpan={4} className="p-4 text-gray-500 text-center">No students found.</td></tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>

//       {/* Existing assignments */}
//       <div>
//         <h3 className="text-xl font-semibold mb-2">Sent Assignments</h3>
//         <div className="grid gap-3">
//           {rows.map(a => (
//             <div key={a.id} className="p-3 bg-white rounded shadow">
//               <div className="flex justify-between">
//                 <div>
//                   <div className="font-semibold">{a.title}</div>
//                   <div className="text-sm text-gray-600">{a.description}</div>
//                 </div>
//                 <div className="text-xs text-gray-500">{a.due_date}</div>
//               </div>

//               <div className="mt-2 text-sm">
//                 {a.file_url && <a className="text-blue-600 underline" href={a.file_url} target="_blank" rel="noreferrer">{a.file_name}</a>}
//                 <div>For: {a.student_enrollment || "All (for selected students)"}</div>
//               </div>

//               <div className="mt-2">
//                 <a className="text-sm text-blue-600 mr-3" href={`/faculty/submissions/${a.id}`}>View Submissions</a>
//                 <a className="text-sm text-gray-500" href="#" onClick={async (e)=>{ e.preventDefault(); /* call export API */ }}>
//                   Export CSV
//                 </a>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AssignmentsPage;






// src/pages/faculty/AssignmentsPage.jsx
import React, { useState, useEffect } from "react";
import {
  createAssignmentRequest,
  getAssignments,
  getFacultyStudentsRequest,
} from "../../services/facultyApi";
import { useOutletContext } from "react-router-dom";

const AssignmentsPage = () => {
  const { user } = useOutletContext();
  const [students, setStudents] = useState([]);
  const [rows, setRows] = useState([]);
  const [search, setSearch] = useState("");
  const [selectAll, setSelectAll] = useState(false);
  const [selected, setSelected] = useState({}); // { enrollment_no: true }

  const [form, setForm] = useState({
    title: "",
    description: "",
    dueDate: "",
    studentEnrollment: "",
    file: null,
  });

  useEffect(() => {
    if (!user?.enrollmentNo) return;
    loadStudents();
    loadAssignments();
  }, [user]);

  useEffect(() => {
    if (!user?.enrollmentNo) return;
    const t = setTimeout(() => loadStudents(search), 300);
    return () => clearTimeout(t);
  }, [search]);

  const loadStudents = async (q = "") => {
    const res = await getFacultyStudentsRequest(user.enrollmentNo, q);
    setStudents(res.data || []);
    setSelected({});
    setSelectAll(false);
  };

  const loadAssignments = async () => {
    const res = await getAssignments(user.enrollmentNo);
    setRows(res.data || []);
  };

  const toggleSelect = (enr) => {
    setSelected((prev) => {
      const next = { ...prev };
      if (next[enr]) delete next[enr];
      else next[enr] = true;

      const allSelected =
        students.length > 0 && students.every((s) => next[s.enrollment_no]);
      setSelectAll(allSelected);
      return next;
    });
  };

  const onSelectAllClick = () => {
    if (selectAll) {
      setSelected({});
      setSelectAll(false);
    } else {
      const map = {};
      students.forEach((s) => {
        map[s.enrollment_no] = true;
      });
      setSelected(map);
      setSelectAll(true);
    }
  };

  const handleFileChange = (e) =>
    setForm({ ...form, file: e.target.files[0] });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const targetStudents = Object.keys(selected);
    let targetList = [];

    if (targetStudents.length > 0) {
      targetList = targetStudents;
    } else {
      targetList = students.map((s) => s.enrollment_no);
    }

    try {
      for (let enr of targetList) {
        const fd = new FormData();
        fd.append("teacherId", user.enrollmentNo);
        fd.append("title", form.title);
        fd.append("description", form.description);
        fd.append("dueDate", form.dueDate);
        fd.append("studentEnrollment", enr);
        if (form.file) fd.append("file", form.file);

        await createAssignmentRequest(fd);
      }

      alert("Assignment(s) created for selected students.");
      setForm({
        title: "",
        description: "",
        dueDate: "",
        studentEnrollment: "",
        file: null,
      });
      loadAssignments();
    } catch (err) {
      console.error(err);
      alert("Failed to create assignment.");
    }
  };

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-gray-50 px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Page header */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-xl font-semibold text-gray-800 sm:text-2xl">
            Assignments
          </h2>
          {rows.length > 0 && (
            <p className="text-xs text-gray-500 sm:text-sm">
              Total assignments:{" "}
              <span className="font-semibold text-gray-700">{rows.length}</span>
            </p>
          )}
        </div>

        {/* Form + students card */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Assignment Form */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-5">
            <h3 className="text-base font-semibold text-gray-800 mb-3 sm:text-lg">
              Create New Assignment
            </h3>

            <form onSubmit={handleSubmit} className="grid gap-3">
              <input
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                placeholder="Title"
                value={form.title}
                onChange={(e) =>
                  setForm({ ...form, title: e.target.value })
                }
                required
              />

              <input
                type="date"
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                value={form.dueDate}
                onChange={(e) =>
                  setForm({ ...form, dueDate: e.target.value })
                }
              />

              <textarea
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm min-h-[90px] focus:outline-none focus:ring-1 focus:ring-blue-500"
                placeholder="Description"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />

              <input
                type="file"
                onChange={handleFileChange}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm file:mr-3 file:py-1 file:px-3 file:border-0 file:rounded-md file:bg-blue-600 file:text-xs file:text-white cursor-pointer"
              />

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <button className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition">
                  Send Assignment
                </button>

                <p className="text-xs text-gray-500 sm:ml-auto sm:text-right">
                  Select specific students below, or leave none selected to send
                  to all your students.
                </p>
              </div>
            </form>
          </div>

          {/* Students list + search */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-3">
              <h3 className="text-base font-semibold text-gray-800 sm:text-lg">
                Select Students
              </h3>
              <input
                placeholder="Search students by name"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full sm:w-60 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div className="overflow-x-auto rounded-lg border border-gray-100">
              <table className="min-w-[520px] w-full text-xs sm:text-sm">
                <thead>
                  <tr className="bg-gray-50 text-gray-700">
                    <th className="p-2 text-left">
                      <input
                        type="checkbox"
                        checked={selectAll}
                        onChange={onSelectAllClick}
                      />
                    </th>
                    <th className="p-2 text-left font-medium">Name</th>
                    <th className="p-2 text-left font-medium">Enrollment</th>
                    <th className="p-2 text-left font-medium">Dept</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((s) => (
                    <tr
                      key={s.enrollment_no}
                      className="border-t border-gray-100 hover:bg-gray-50"
                    >
                      <td className="p-2 align-middle">
                        <input
                          type="checkbox"
                          checked={!!selected[s.enrollment_no]}
                          onChange={() => toggleSelect(s.enrollment_no)}
                        />
                      </td>
                      <td className="p-2 align-middle">{s.name}</td>
                      <td className="p-2 align-middle">
                        {s.enrollment_no}
                      </td>
                      <td className="p-2 align-middle">
                        {s.department}
                      </td>
                    </tr>
                  ))}
                  {students.length === 0 && (
                    <tr>
                      <td
                        colSpan={4}
                        className="p-4 text-center text-gray-500 text-xs sm:text-sm"
                      >
                        No students found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <p className="mt-2 text-[11px] text-gray-500 sm:text-xs">
              Tip: Use the search box to quickly filter your students.
            </p>
          </div>
        </div>

        {/* Existing assignments section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-800 sm:text-lg">
              Sent Assignments
            </h3>
            {rows.length > 0 && (
              <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-[11px] font-medium text-blue-700 sm:text-xs">
                {rows.length} active
              </span>
            )}
          </div>

          {rows.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-4">
              No assignments created yet.
            </p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {rows.map((a) => (
                <div
                  key={a.id}
                  className="flex flex-col h-full bg-gray-50 rounded-lg border border-gray-100 p-3 sm:p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-sm font-semibold text-gray-800">
                        {a.title}
                      </div>
                      {a.description && (
                        <div className="mt-1 text-xs text-gray-600 line-clamp-3">
                          {a.description}
                        </div>
                      )}
                    </div>
                    <div className="text-[11px] text-gray-500 text-right">
                      {a.due_date && (
                        <>
                          <p className="font-medium">Due</p>
                          <p>{a.due_date}</p>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="mt-3 text-xs text-gray-700 space-y-1">
                    {a.file_url && (
                      <a
                        className="text-blue-600 underline break-all"
                        href={a.file_url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {a.file_name}
                      </a>
                    )}
                    <p>
                      <span className="font-medium">For:</span>{" "}
                      {a.student_enrollment || "Selected students"}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-[11px] sm:text-xs text-blue-600">
                    <a
                      href={`/faculty/submissions/${a.id}`}
                      className="hover:underline"
                    >
                      View Submissions
                    </a>
                    <button
                      className="text-gray-500 hover:underline"
                      onClick={async (e) => {
                        e.preventDefault();
                        // TODO: call export API
                      }}
                    >
                      Export CSV
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AssignmentsPage;
