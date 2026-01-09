// import { useState } from "react";
// import { loginRequest } from "../../services/authApi";

// const LoginForm = ({ onLoginSuccess }) => {
//   const [enrollmentNo, setEnrollmentNo] = useState("");   // ← SAME naam har jagah
//   const [password, setPassword] = useState("");
//   const [mode, setMode] = useState("user"); // "user" = student/teacher, "superadmin"
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       // 🔥 Backend ab super_admins table bhi check kar raha hai
//       // isliye yahan sirf ek hi API call karni hai
//       const res = await loginRequest(enrollmentNo, password);
//       onLoginSuccess(res.data);
//     } catch (error) {
//       console.error(error);
//       alert(error.response?.data?.message || "Login failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="w-full max-w-md bg-white rounded-xl shadow p-6">
//       <h1 className="text-2xl font-bold mb-4 text-center">
//         Internship Portal Login
//       </h1>

//       {/* MODE TOGGLE */}
//       <div className="flex mb-6 bg-gray-200 rounded-lg overflow-hidden">
//         <button
//           type="button"
//           className={`w-1/2 py-2 font-semibold ${
//             mode === "user" ? "bg-blue-600 text-white" : "text-gray-600"
//           }`}
//           onClick={() => setMode("user")}
//         >
//           Student / Faculty
//         </button>
//         <button
//           type="button"
//           className={`w-1/2 py-2 font-semibold ${
//             mode === "superadmin" ? "bg-blue-600 text-white" : "text-gray-600"
//           }`}
//           onClick={() => setMode("superadmin")}
//         >
//           SuperAdmin
//         </button>
//       </div>

//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div>
//           <label className="block text-sm font-medium mb-1">
//             {mode === "superadmin" ? "Admin Email" : "Enrollment Number"}
//           </label>
//           <input
//             type="text"
//             value={enrollmentNo}
//             onChange={(e) => setEnrollmentNo(e.target.value)}
//             className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
//             placeholder={
//               mode === "superadmin"
//                 ? "admin@svvv.edu.in"
//                 : "Enter your Enrollment No"
//             }
//             required
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-medium mb-1">Password</label>
//           <input
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
//             placeholder="Enter password"
//             required
//           />
//           {mode === "user" && (
//             <p className="text-xs text-gray-500 mt-1">
//               First time login: password = your enrollment no
//             </p>
//           )}
//         </div>

//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-60"
//         >
//           {loading ? "Logging in..." : "Login"}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default LoginForm;







// my-react-app/src/components/auth/LoginForm.jsx
import { useState } from "react";
import { loginRequest } from "../../services/authApi";

const LoginForm = ({ onLoginSuccess }) => {
  const [enrollmentNo, setEnrollmentNo] = useState(""); // enrollment/email (same field)
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState("user"); // "user" = student/teacher, "superadmin"
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Backend handles student/teacher/superadmin
      const res = await loginRequest(enrollmentNo, password);
      onLoginSuccess(res.data);
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-sm sm:max-w-md bg-white rounded-2xl shadow-lg border border-gray-100 p-5 sm:p-6">
      <h1 className="text-lg sm:text-2xl font-semibold mb-4 text-center text-gray-800">
        Internship Portal Login
      </h1>

      {/* MODE TOGGLE */}
      <div className="flex mb-6 bg-gray-100 rounded-full p-1">
        <button
          type="button"
          className={`w-1/2 py-2 text-xs sm:text-sm font-semibold rounded-full transition ${
            mode === "user"
              ? "bg-blue-600 text-white shadow"
              : "text-gray-600"
          }`}
          onClick={() => setMode("user")}
        >
          Student / Faculty
        </button>
        <button
          type="button"
          className={`w-1/2 py-2 text-xs sm:text-sm font-semibold rounded-full transition ${
            mode === "superadmin"
              ? "bg-blue-600 text-white shadow"
              : "text-gray-600"
          }`}
          onClick={() => setMode("superadmin")}
        >
          SuperAdmin
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Enrollment / Email */}
        <div>
          <label className="block text-xs sm:text-sm font-medium mb-1 text-gray-700">
            {mode === "superadmin" ? "Admin Email" : "Enrollment Number"}
          </label>
          <input
            type="text"
            value={enrollmentNo}
            onChange={(e) => setEnrollmentNo(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
            placeholder={
              mode === "superadmin"
                ? "admin@svvv.edu.in"
                : "Enter your Enrollment No"
            }
            required
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-xs sm:text-sm font-medium mb-1 text-gray-700">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
            placeholder="Enter password"
            required
          />
          {mode === "user" && (
            <p className="text-[11px] sm:text-xs text-gray-500 mt-1">
              First time login: password = your enrollment no.
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2.5 sm:py-3 rounded-lg text-sm font-semibold hover:bg-blue-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default LoginForm;
