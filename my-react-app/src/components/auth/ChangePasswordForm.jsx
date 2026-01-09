// import { useState } from "react";
// import { changePasswordRequest } from "../../services/authApi";

// const ChangePasswordForm = ({ userInfo, onDone }) => {
//   const [newPassword, setNewPassword] = useState("");
//   const [confirm, setConfirm] = useState("");
//   const [loading, setLoading] = useState(false);

//   if (!userInfo) return null;

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (newPassword !== confirm) {
//       alert("Passwords do not match");
//       return;
//     }

//     if (newPassword === userInfo.enrollmentNo) {
//       alert("New password cannot be same as enrollment no");
//       return;
//     }

//     setLoading(true);
//     try {
//       await changePasswordRequest(userInfo.userId, userInfo.role, newPassword);
//       onDone();
//     } catch (error) {
//       console.error(error);
//       alert(error.response?.data?.message || "Failed to change password");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="w-full max-w-md bg-white rounded-xl shadow p-6">
//       <h1 className="text-2xl font-bold mb-4 text-center">
//         Set New Password
//       </h1>

//       <p className="mb-4 text-sm text-gray-600">
//         Logged in as <span className="font-semibold">{userInfo.role}</span>{" "}
//         (Enrollment: <span className="font-mono">{userInfo.enrollmentNo}</span>)
//       </p>

//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div>
//           <label className="block text-sm font-medium mb-1">
//             New Password
//           </label>
//           <input
//             type="password"
//             value={newPassword}
//             onChange={(e) => setNewPassword(e.target.value)}
//             className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
//             required
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-medium mb-1">
//             Confirm Password
//           </label>
//           <input
//             type="password"
//             value={confirm}
//             onChange={(e) => setConfirm(e.target.value)}
//             className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
//             required
//           />
//         </div>

//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition disabled:opacity-60"
//         >
//           {loading ? "Saving..." : "Change Password"}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default ChangePasswordForm;




// my-react-app/src/components/auth/ChangePasswordForm.jsx
import { useState } from "react";
import { changePasswordRequest } from "../../services/authApi";

const ChangePasswordForm = ({ userInfo, onDone }) => {
  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);

  if (!userInfo) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (newPassword !== confirm) {
      alert("Passwords do not match");
      return;
    }

    if (newPassword === userInfo.enrollmentNo) {
      alert("New password cannot be same as enrollment no");
      return;
    }

    setLoading(true);
    try {
      await changePasswordRequest(userInfo.userId, userInfo.role, newPassword);
      onDone();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to change password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-sm sm:max-w-md bg-white rounded-2xl shadow-lg border border-gray-100 p-5 sm:p-6">
      <h1 className="text-lg sm:text-2xl font-semibold mb-3 sm:mb-4 text-center text-gray-800">
        Set New Password
      </h1>

      <p className="mb-4 text-xs sm:text-sm text-gray-600 text-center">
        Logged in as{" "}
        <span className="font-semibold capitalize">{userInfo.role}</span>{" "}
        <br className="sm:hidden" />
        <span className="hidden sm:inline">•</span>{" "}
        Enrollment:{" "}
        <span className="font-mono">{userInfo.enrollmentNo}</span>
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs sm:text-sm font-medium mb-1 text-gray-700">
            New Password
          </label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
            required
          />
          <p className="mt-1 text-[11px] text-gray-400">
            Avoid using your enrollment number or simple patterns.
          </p>
        </div>

        <div>
          <label className="block text-xs sm:text-sm font-medium mb-1 text-gray-700">
            Confirm Password
          </label>
          <input
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 text-white py-2.5 sm:py-3 rounded-lg text-sm font-semibold hover:bg-green-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Saving..." : "Change Password"}
        </button>
      </form>
    </div>
  );
};

export default ChangePasswordForm;
