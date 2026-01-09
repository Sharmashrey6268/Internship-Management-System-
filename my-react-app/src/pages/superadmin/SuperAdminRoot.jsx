// // my-react-app/src/pages/superadmin/SuperAdminRoot.jsx
// import { NavLink, Outlet } from "react-router-dom";

// const navLinkClasses = ({ isActive }) =>
//   `block px-4 py-2 rounded-lg text-sm font-medium ${
//     isActive ? "bg-blue-600 text-white" : "text-gray-800 hover:bg-gray-100"
//   }`;

// export default function SuperAdminRoot({ user, onLogout }) {
//   return (
//     <div className="min-h-screen flex bg-gray-100">
//       {/* Sidebar */}
//       <aside className="w-64 bg-white border-r flex flex-col">
//         <div className="p-4 border-b">
//           <h1 className="text-lg font-bold">SVVV Internships</h1>
//           <p className="text-xs text-gray-500">Super Admin Panel</p>
//         </div>

//         <nav className="flex-1 p-4 space-y-3 text-sm overflow-visible">

//           {/* <NavLink to="dashboard" className={navLinkClasses}>
//             Dashboard
//           </NavLink>
//           <NavLink to="students" className={navLinkClasses}>
//             Students
//           </NavLink>
//           <NavLink to="faculty" className={navLinkClasses}>
//             Faculty
//           </NavLink> */}
//           {/* Future: Downloads tab */}
//           <NavLink to="/superadmin/dashboard" className={navLinkClasses}>Dashboard</NavLink>
// <NavLink to="/superadmin/students" className={navLinkClasses}>Students</NavLink>
// <NavLink to="/superadmin/faculty" className={navLinkClasses}>Faculty</NavLink>

//         </nav>

//         <div className="p-4 border-t text-xs text-gray-600">
//           <div className="mb-2">
//             Logged in as <b>{user?.name}</b>
//           </div>
//           <button
//             onClick={onLogout}
//             className="w-full bg-red-500 text-white rounded-lg py-1.5 text-sm"
//           >
//             Logout
//           </button>
//         </div>
//       </aside>

//       {/* Main */}
//       <main className="flex-1 p-6">
//         <Outlet />
//       </main>
//     </div>
//   );
// }






// my-react-app/src/pages/superadmin/SuperAdminRoot.jsx
import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

const navLinkClasses = ({ isActive }) =>
  `block px-3 py-2 rounded-lg text-sm font-medium transition ${
    isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-gray-200"
  }`;

export default function SuperAdminRoot({ user, onLogout }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* --------- MOBILE TOP BAR --------- */}
      <header className="fixed top-0 left-0 right-0 bg-white border-b px-4 py-2 flex justify-between items-center z-50 md:hidden">
        <div>
          <h1 className="text-sm font-semibold text-gray-800">
            SVVV Internships
          </h1>
          <p className="text-[11px] text-gray-500">Super Admin Panel</p>
        </div>

        <button
          className="border px-3 py-1 text-xs rounded-lg"
          onClick={() => setIsSidebarOpen(true)}
        >
          Menu
        </button>
      </header>

      {/* ---------- SIDEBAR ---------- */}
      <aside
        className={`fixed md:static top-0 left-0 h-full w-64 bg-white border-r shadow-lg z-40 transition-transform duration-200 flex flex-col
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
      `}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b hidden md:block">
          <h1 className="font-bold text-lg">SVVV Internships</h1>
          <p className="text-xs text-gray-500">Super Admin Panel</p>
        </div>

        {/* Sidebar Links */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <NavLink to="/superadmin/dashboard" className={navLinkClasses} onClick={closeSidebar}>
            Dashboard
          </NavLink>

          <NavLink to="/superadmin/students" className={navLinkClasses} onClick={closeSidebar}>
            Students
          </NavLink>

          <NavLink to="/superadmin/faculty" className={navLinkClasses} onClick={closeSidebar}>
            Faculty
          </NavLink>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t text-xs text-gray-600 bg-gray-50">
          <p className="mb-2">
            Logged in as <b>{user?.name || "User"}</b>
          </p>

          <button
            onClick={() => {
              closeSidebar();
              onLogout();
            }}
            className="w-full bg-red-600 text-white py-2 rounded-lg text-sm hover:bg-red-700 transition"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 md:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* ----------- MAIN CONTENT ----------- */}
      <section className="flex-1 overflow-y-auto pt-12 md:pt-0">
        <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto">
          <Outlet />
        </div>
      </section>
    </div>
  );
}
