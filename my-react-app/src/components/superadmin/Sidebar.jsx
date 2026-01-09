// import { NavLink, Outlet } from "react-router-dom";

// const navLinkClasses = ({ isActive }) =>
//   `block px-4 py-2 rounded-lg text-sm font-medium ${
//     isActive ? "bg-blue-600 text-white" : "text-gray-800 hover:bg-gray-100"
//   }`;

// export default function SuperAdminRoot({ user, onLogout }) {
//   return (
//     <div className="min-h-screen flex bg-gray-100">

//       {/* LEFT SIDEBAR */}
//       <aside className="w-64 bg-white border-r flex flex-col">
//         <div className="p-4 border-b">
//           <h1 className="text-lg font-bold">SVVV Internships</h1>
//           <p className="text-xs text-gray-500">Super Admin Panel</p>
//         </div>

//         <nav className="flex-1 p-4 space-y-2 text-sm">
//           <NavLink to="dashboard" className={navLinkClasses}>
//             Dashboard
//           </NavLink>

//           <NavLink to="students" className={navLinkClasses}>
//             Students
//           </NavLink>

//           <NavLink to="faculty" className={navLinkClasses}>
//             Faculty
//           </NavLink>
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

//       {/* MAIN CONTENT AREA */}
//       <main className="flex-1 p-6">
//         <Outlet />
//       </main>
//     </div>
//   );
// }



// src/pages/superadmin/SuperAdminRoot.jsx
import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

const navLinkClasses = ({ isActive }) =>
  `block px-4 py-2 rounded-lg text-sm font-medium ${
    isActive
      ? "bg-blue-600 text-white"
      : "text-gray-800 hover:bg-gray-100"
  }`;

export default function SuperAdminRoot({ user, onLogout }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Mobile top bar */}
      <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between bg-white border-b px-4 py-2 md:hidden">
        <div>
          <h1 className="text-sm font-semibold text-gray-800">
            SVVV Internships
          </h1>
          <p className="text-[11px] text-gray-500">Super Admin Panel</p>
        </div>
        <button
          onClick={() => setIsSidebarOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md border border-gray-300 px-2.5 py-1.5 text-xs font-medium text-gray-700 shadow-sm hover:bg-gray-50"
        >
          Menu
        </button>
      </header>

      {/* Mobile overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black bg-opacity-40 md:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* LEFT SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r flex flex-col transform transition-transform duration-200 md:static md:translate-x-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Desktop header inside sidebar */}
        <div className="hidden md:block p-4 border-b">
          <h1 className="text-lg font-bold">SVVV Internships</h1>
          <p className="text-xs text-gray-500">Super Admin Panel</p>
        </div>

        <nav className="flex-1 p-4 space-y-2 text-sm overflow-y-auto">
          <NavLink
            to="dashboard"
            className={navLinkClasses}
            onClick={closeSidebar}
          >
            Dashboard
          </NavLink>

          <NavLink
            to="students"
            className={navLinkClasses}
            onClick={closeSidebar}
          >
            Students
          </NavLink>

          <NavLink
            to="faculty"
            className={navLinkClasses}
            onClick={closeSidebar}
          >
            Faculty
          </NavLink>
        </nav>

        <div className="p-4 border-t text-xs text-gray-600">
          <div className="mb-2">
            Logged in as <b>{user?.name}</b>
          </div>
          <button
            onClick={() => {
              closeSidebar();
              onLogout();
            }}
            className="w-full bg-red-500 text-white rounded-lg py-1.5 text-sm hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col">
        {/* spacer for mobile top bar */}
        <div className="h-12 md:h-0" />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
