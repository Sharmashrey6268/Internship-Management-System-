// // src/components/faculty/Sidebar.jsx
// import React from "react";
// import { NavLink } from "react-router-dom";

// const Sidebar = ({ user, onLogout }) => {
//   return (
//     <aside className="w-64 fixed left-0 top-0 bottom-0 bg-white shadow-lg p-5">
      
//       <div className="flex items-center space-x-3 mb-8">
//         <div className="font-bold text-xl">SVVV</div>
//         <div className="text-xs text-gray-500">Internship Portal</div>
//       </div>

//       <nav className="flex flex-col space-y-2 text-sm">
//         <NavLink to="/faculty/dashboard" className="py-2 px-3 rounded hover:bg-blue-100">
//           Dashboard
//         </NavLink>
//         <NavLink to="/faculty/pending" className="py-2 px-3 rounded hover:bg-blue-100">
//           Pending Approvals
//         </NavLink>
//         <NavLink to="/faculty/approved" className="py-2 px-3 rounded hover:bg-blue-100">
//           Approved Internships
//         </NavLink>
//         <NavLink to="/faculty/assignments" className="py-2 px-3 rounded hover:bg-blue-100">
//           Assignments
//         </NavLink>
//         <NavLink to="/faculty/students" className="py-2 px-3 rounded hover:bg-blue-100">
//           Students
//         </NavLink>

//         {/* NEW → Review Reports */}
//         <NavLink
//           to="/faculty/review-reports"
//           className="py-2 px-3 rounded hover:bg-blue-100"
//         >
//           Review Reports
//         </NavLink>
//       </nav>

//       <button
//         onClick={onLogout}
//         className="mt-10 w-full py-2 bg-red-600 text-white rounded-lg font-semibold"
//       >
//         Logout
//       </button>
//     </aside>
//   );
// };

// export default Sidebar;










// src/components/faculty/Sidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";

const linkClasses = ({ isActive }) =>
  `py-2 px-3 rounded-lg text-sm font-medium ${
    isActive
      ? "bg-blue-600 text-white"
      : "text-gray-700 hover:bg-blue-50"
  }`;

const Sidebar = ({ user, onLogout, isOpen, onClose }) => {
  return (
    <aside
      className={`w-64 bg-white shadow-lg p-5 flex flex-col border-r border-gray-100
      fixed top-16 bottom-0 left-0 z-40 transform transition-transform duration-200
      md:static md:top-0 md:bottom-auto md:translate-x-0
      ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
    `}
    >
      {/* Brand */}
     

      {/* Nav Links */}
      <nav className="flex-1 flex flex-col space-y-2 text-sm overflow-y-auto">
        <NavLink
          to="/faculty/dashboard"
          className={linkClasses}
          onClick={onClose}
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/faculty/pending"
          className={linkClasses}
          onClick={onClose}
        >
          Pending Approvals
        </NavLink>

        <NavLink
          to="/faculty/approved"
          className={linkClasses}
          onClick={onClose}
        >
          Approved Internships
        </NavLink>

        <NavLink
          to="/faculty/assignments"
          className={linkClasses}
          onClick={onClose}
        >
          Assignments
        </NavLink>

        <NavLink
          to="/faculty/students"
          className={linkClasses}
          onClick={onClose}
        >
          Students
        </NavLink>

        <NavLink
          to="/faculty/review-reports"
          className={linkClasses}
          onClick={onClose}
        >
          Review Reports
        </NavLink>
      </nav>

      {/* User + Logout */}
      <div className="mt-6 pt-4 border-t border-gray-100 text-xs text-gray-600">
        {user?.name && (
          <p className="mb-2">
            Logged in as{" "}
            <span className="font-semibold text-gray-800">
              {user.name}
            </span>
          </p>
        )}
        <button
          onClick={() => {
            onClose?.();
            onLogout();
          }}
          className="w-full py-2 bg-red-600 text-white rounded-lg font-semibold text-sm hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
