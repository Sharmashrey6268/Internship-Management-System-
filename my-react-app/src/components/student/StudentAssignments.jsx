// import React, { useEffect, useState } from "react";
// import { getStudentAssignments } from "../../services/facultyApi";
// import { submitAssignmentRequest } from "../../services/assignmentApi";

// const StudentAssignments = ({ enrollmentNo }) => {

//   const [rows, setRows] = useState([]);
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [message, setMessage] = useState("");
//   const [submitting, setSubmitting] = useState(false);

//   // Load assignments
//   useEffect(() => {
//     if (!enrollmentNo) return;

//     (async () => {
//       const res = await getStudentAssignments(enrollmentNo);
//       setRows(res.data || []);
//     })();
//   }, [enrollmentNo]);

//   // Submit assignment
//   const submit = async (assignmentId) => {
//     if (!selectedFile && !message)
//       return alert("Attach file or enter a message.");

//     setSubmitting(true);

//     try {
//       const fd = new FormData();
//       fd.append("assignmentId", assignmentId);
//       fd.append("studentEnrollment", enrollmentNo);
//       fd.append("message", message || "");
//       if (selectedFile) fd.append("file", selectedFile);

//       await submitAssignmentRequest(fd);

//       alert("Submitted Successfully!");

//       // Reload assignments after submit
//       const res = await getStudentAssignments(enrollmentNo);
//       setRows(res.data || []);

//       setSelectedFile(null);
//       setMessage("");

//     } catch (err) {
//       console.error(err);
//       alert("Submission failed.");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <div className="p-4">
//       <h2 className="text-xl font-semibold mb-4">Your Assignments</h2>

//       {rows.length === 0 && (
//         <p className="text-gray-600">No assignments yet.</p>
//       )}

//       <div className="grid gap-4">
//         {rows.map((a) => (
//           <div key={a.id} className="bg-white p-4 rounded shadow border">

//             <h3 className="font-semibold">{a.title}</h3>
//             <p className="text-sm">{a.description}</p>

//             <div className="text-xs text-gray-500">
//               Due: {a.due_date || "No deadline"}
//             </div>

//             {a.file_url && (
//               <a
//                 href={a.file_url}
//                 className="text-blue-600 underline text-sm block mt-1"
//                 target="_blank"
//               >
//                 {a.file_name}
//               </a>
//             )}

//             {/* Upload section */}
//             <div className="mt-3">
//               <input
//                 type="file"
//                 onChange={(e) => setSelectedFile(e.target.files[0])}
//                 className="mb-2"
//               />

//               <textarea
//                 value={message}
//                 onChange={(e) => setMessage(e.target.value)}
//                 placeholder="Optional message"
//                 className="w-full border p-2 rounded mb-2"
//               ></textarea>

//               <button
//                 onClick={() => submit(a.id)}
//                 disabled={submitting}
//                 className="bg-green-600 text-white px-3 py-1 rounded"
//               >
//                 {submitting ? "Submitting..." : "Submit"}
//               </button>
//             </div>

//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default StudentAssignments;





// src/components/student/StudentAssignments.jsx
import React, { useEffect, useState } from "react";
import { getStudentAssignments } from "../../services/facultyApi";
import { submitAssignmentRequest } from "../../services/assignmentApi";

const StudentAssignments = ({ enrollmentNo }) => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  // Per-assignment submission state: { [id]: { file, message, submitting } }
  const [submissionState, setSubmissionState] = useState({});

  // Load assignments
  useEffect(() => {
    if (!enrollmentNo) return;

    const load = async () => {
      try {
        setLoading(true);
        const res = await getStudentAssignments(enrollmentNo);
        setRows(res.data || []);
      } catch (err) {
        console.error("Error loading assignments:", err);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [enrollmentNo]);

  const updateSubmissionState = (assignmentId, patch) => {
    setSubmissionState((prev) => ({
      ...prev,
      [assignmentId]: {
        file: prev[assignmentId]?.file || null,
        message: prev[assignmentId]?.message || "",
        submitting: prev[assignmentId]?.submitting || false,
        ...patch,
      },
    }));
  };

  const handleFileChange = (assignmentId, file) => {
    updateSubmissionState(assignmentId, { file });
  };

  const handleMessageChange = (assignmentId, value) => {
    updateSubmissionState(assignmentId, { message: value });
  };

  // Submit assignment
  const submit = async (assignmentId) => {
    const state = submissionState[assignmentId] || {};
    const file = state.file || null;
    const message = state.message || "";

    if (!file && !message.trim()) {
      alert("Attach a file or enter a message before submitting.");
      return;
    }

    updateSubmissionState(assignmentId, { submitting: true });

    try {
      const fd = new FormData();
      fd.append("assignmentId", assignmentId);
      fd.append("studentEnrollment", enrollmentNo);
      fd.append("message", message || "");
      if (file) fd.append("file", file);

      await submitAssignmentRequest(fd);

      alert("Submitted successfully!");

      // Reload assignments after submit
      const res = await getStudentAssignments(enrollmentNo);
      setRows(res.data || []);

      // Clear only this assignment's state
      updateSubmissionState(assignmentId, { file: null, message: "" });
    } catch (err) {
      console.error(err);
      alert("Submission failed.");
    } finally {
      updateSubmissionState(assignmentId, { submitting: false });
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-transparent">
      <h2 className="text-lg sm:text-2xl font-semibold mb-4 text-gray-800">
        Your Assignments
      </h2>

      {loading && (
        <p className="text-xs sm:text-sm text-gray-500 mb-2">
          Loading assignments...
        </p>
      )}

      {!loading && rows.length === 0 && (
        <p className="text-sm sm:text-base text-gray-600">
          No assignments yet.
        </p>
      )}

      <div className="grid gap-4">
        {rows.map((a) => {
          const state = submissionState[a.id] || {};
          const isSubmitting = !!state.submitting;

          return (
            <div
              key={a.id}
              className="bg-white border border-gray-100 rounded-2xl shadow-sm p-4 sm:p-5"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-sm sm:text-base text-gray-900">
                    {a.title}
                  </h3>
                  {a.description && (
                    <p className="text-xs sm:text-sm text-gray-700 mt-1">
                      {a.description}
                    </p>
                  )}
                </div>
                <div className="text-[11px] sm:text-xs text-gray-500">
                  <span className="font-medium">Due:</span>{" "}
                  {a.due_date || "No deadline"}
                </div>
              </div>

              {/* Assignment file link */}
              {a.file_url && (
                <a
                  href={a.file_url}
                  className="text-blue-600 underline text-xs sm:text-sm block mt-2 break-all"
                  target="_blank"
                  rel="noreferrer"
                >
                  {a.file_name || "View attached file"}
                </a>
              )}

              {/* Upload / submission section */}
              <div className="mt-4 space-y-2">
                <input
                  type="file"
                  onChange={(e) =>
                    handleFileChange(a.id, e.target.files[0] || null)
                  }
                  className="w-full text-xs sm:text-sm"
                />

                <textarea
                  value={state.message || ""}
                  onChange={(e) =>
                    handleMessageChange(a.id, e.target.value)
                  }
                  placeholder="Optional message for your teacher"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                  rows={2}
                />

                <button
                  onClick={() => submit(a.id)}
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center px-4 py-2 bg-green-600 text-white rounded-lg text-xs sm:text-sm font-semibold hover:bg-green-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Submitting..." : "Submit Assignment"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StudentAssignments;
