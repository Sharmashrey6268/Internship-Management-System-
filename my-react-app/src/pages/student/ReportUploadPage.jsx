// import { useState } from "react";
// import { uploadReport } from "../../services/reportApi";

// export default function ReportUploadPage({ enrollmentNo }) {
//   const [file, setFile] = useState(null);
//   const [periodFrom, setPeriodFrom] = useState("");
//   const [periodTo, setPeriodTo] = useState("");
//   const [message, setMessage] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!periodFrom || !periodTo) {
//       return setMessage("❗ Please select report period (From – To)");
//     }

//     if (!file) {
//       return setMessage("❗ Please upload a signed PDF report.");
//     }

//     const fd = new FormData();
//     fd.append("file", file);
//     fd.append("studentId", enrollmentNo);   // ✅ FIXED
//     fd.append("periodFrom", periodFrom);
//     fd.append("periodTo", periodTo);

//     try {
//       await uploadReport(fd);
//       setMessage("✅ Report uploaded successfully!");
//     } catch (err) {
//       console.error(err);
//       setMessage("❌ Upload failed. Try again.");
//     }
//   };

//   return (
//     <div className="max-w-xl bg-white p-6 rounded shadow">
//       <h2 className="text-2xl font-bold mb-4">Upload Internship Report</h2>

//       <p className="text-gray-600 text-sm mb-4">
//         Upload your <b>15-Day Internship Progress Report (PDF)</b> signed by your 
//         company mentor.
//       </p>

//       <form onSubmit={handleSubmit} className="space-y-4">
        
//         {/* Period From */}
//         <div>
//           <label className="block text-sm font-semibold">Report Period - From</label>
//           <input
//             type="date"
//             value={periodFrom}
//             onChange={(e) => setPeriodFrom(e.target.value)}
//             className="border p-2 rounded w-full"
//           />
//         </div>

//         {/* Period To */}
//         <div>
//           <label className="block text-sm font-semibold">Report Period - To</label>
//           <input
//             type="date"
//             value={periodTo}
//             onChange={(e) => setPeriodTo(e.target.value)}
//             className="border p-2 rounded w-full"
//           />
//         </div>

//         {/* File Upload */}
//         <div>
//           <label className="block text-sm font-semibold">Upload Signed PDF Report</label>
//           <input
//             type="file"
//             accept="application/pdf"
//             onChange={(e) => setFile(e.target.files[0])}
//             className="border p-2 rounded w-full"
//           />
//         </div>

//         {file && (
//           <p className="text-sm text-green-600">
//             Selected File: <b>{file.name}</b>
//           </p>
//         )}

//         <button
//           type="submit"
//           className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700 transition"
//         >
//           Upload Report
//         </button>

//         {message && <p className="mt-2 text-sm">{message}</p>}
//       </form>
//     </div>
//   );
// }






// src/pages/student/ReportUploadPage.jsx
import { useState } from "react";
import { uploadReport } from "../../services/reportApi";

export default function ReportUploadPage({ enrollmentNo }) {
  const [file, setFile] = useState(null);
  const [periodFrom, setPeriodFrom] = useState("");
  const [periodTo, setPeriodTo] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!periodFrom || !periodTo) {
      return setMessage("❗ Please select report period (From – To)");
    }

    if (!file) {
      return setMessage("❗ Please upload a signed PDF report.");
    }

    const fd = new FormData();
    fd.append("file", file);
    fd.append("studentId", enrollmentNo); // ✅ FIXED
    fd.append("periodFrom", periodFrom);
    fd.append("periodTo", periodTo);

    try {
      await uploadReport(fd);
      setMessage("✅ Report uploaded successfully!");
      // optionally reset form
      // setFile(null);
      // setPeriodFrom("");
      // setPeriodTo("");
    } catch (err) {
      console.error(err);
      setMessage("❌ Upload failed. Try again.");
    }
  };

  const getMessageClasses = () => {
    if (message.startsWith("✅")) return "text-green-600";
    if (message.startsWith("❌")) return "text-red-600";
    if (message.startsWith("❗")) return "text-amber-600";
    return "text-gray-700";
  };

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-gray-50 px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8 flex items-start justify-center">
      <div className="w-full max-w-xl bg-white p-4 sm:p-6 lg:p-7 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-3">
          Upload Internship Report
        </h2>

        <p className="text-xs sm:text-sm text-gray-600 mb-4">
          Upload your <b>15-Day Internship Progress Report (PDF)</b> signed by
          your company mentor.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Period From */}
          <div className="space-y-1">
            <label className="block text-xs sm:text-sm font-semibold text-gray-700">
              Report Period - From
            </label>
            <input
              type="date"
              value={periodFrom}
              onChange={(e) => setPeriodFrom(e.target.value)}
              className="border border-gray-300 p-2 rounded-lg w-full text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Period To */}
          <div className="space-y-1">
            <label className="block text-xs sm:text-sm font-semibold text-gray-700">
              Report Period - To
            </label>
            <input
              type="date"
              value={periodTo}
              onChange={(e) => setPeriodTo(e.target.value)}
              className="border border-gray-300 p-2 rounded-lg w-full text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* File Upload */}
          <div className="space-y-1">
            <label className="block text-xs sm:text-sm font-semibold text-gray-700">
              Upload Signed PDF Report
            </label>
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => setFile(e.target.files[0])}
              className="border border-gray-300 p-2 rounded-lg w-full text-xs sm:text-sm file:mr-3 file:py-1 file:px-3 file:border-0 file:rounded-md file:bg-blue-600 file:text-xs file:text-white cursor-pointer focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {file && (
            <p className="text-xs sm:text-sm text-green-600">
              Selected File: <b>{file.name}</b>
            </p>
          )}

          <button
            type="submit"
            className="w-full py-2.5 sm:py-3 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition"
          >
            Upload Report
          </button>

          {message && (
            <p className={`mt-1 text-xs sm:text-sm ${getMessageClasses()}`}>
              {message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
