// import React from "react";

// const Topbar = ({ user }) => {
//   return (
//     <header className="fixed top-0 left-0 right-0 h-16 bg-white shadow flex items-center px-6 z-20">
//       {/* LEFT SIDE LOGO + NAME */}
//       <div className="flex items-center gap-3">
//         <img
//           src="/LOGO.jpg"
//           alt="SVVV Logo"
//           className="h-10 w-10 object-contain"
//         />
//         <div className="text-lg font-semibold">
//           Shri Vaishnav Vidyapeeth Vishwavidyalaya
//         </div>
//       </div>

//       {/* RIGHT SIDE USER INFO */}
//       <div className="ml-auto flex items-center gap-4">
//         <div className="text-right">
//           <div className="font-semibold">{user?.name || "Faculty"}</div>
//           <div className="text-xs text-gray-500">{user?.enrollmentNo}</div>
//         </div>

//         <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center">
//           {user?.name ? user.name[0] : "D"}
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Topbar;







// src/components/faculty/Topbar.jsx
import React, { useState } from "react";

const Topbar = ({ user, onToggleSidebar }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white shadow flex items-center px-4 sm:px-6 z-50">
      {/* LEFT: Logo + Institute name + Hamburger */}
      <div className="flex items-center gap-3">
        {/* Mobile hamburger */}
        <button
          className="md:hidden mr-1 p-1 rounded hover:bg-gray-100 border border-gray-200"
          onClick={onToggleSidebar}
        >
          <span className="block w-5 border-b border-gray-700 mb-1" />
          <span className="block w-5 border-b border-gray-700 mb-1" />
          <span className="block w-5 border-b border-gray-700" />
        </button>

        {/* Logo */}
        <img
          src="/LOGO.jpg"
          alt="SVVV Logo"
          className="h-10 w-10 object-contain"
        />

        {/* Institute Name (hide long text on small screens) */}
        <span className="hidden md:block text-base font-semibold whitespace-nowrap">
          Shri Vaishnav Vidyapeeth Vishwavidyalaya
        </span>
      </div>

      {/* RIGHT: User info + profile */}
      <div className="ml-auto flex items-center gap-3 sm:gap-4 relative">
        {/* Desktop User Info */}
        <div className="hidden sm:block text-right">
          <div className="font-semibold">{user?.name || "Faculty"}</div>
          <div className="text-xs text-gray-500">{user?.enrollmentNo}</div>
        </div>

        {/* Profile Avatar */}
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold shadow hover:opacity-90 transition"
        >
          {user?.name ? user.name[0] : "F"}
        </button>

        {/* MOBILE DROPDOWN MENU */}
        {menuOpen && (
          <div className="absolute right-0 top-14 bg-white shadow-lg rounded-lg border p-4 w-44 flex flex-col gap-2">
            <div className="sm:hidden text-sm border-b pb-2">
              <div className="font-semibold">{user?.name}</div>
              <div className="text-xs text-gray-500">
                {user?.enrollmentNo}
              </div>
            </div>

            <button
              onClick={() => {
                localStorage.removeItem("imp_user");
                window.location.href = "/";
              }}
              className="bg-red-500 text-white w-full py-1.5 text-sm rounded-lg hover:bg-red-600 transition"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Topbar;
