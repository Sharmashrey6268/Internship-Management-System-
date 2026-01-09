// // src/components/layout/StudentLayout.jsx
// import { useNavigate } from "react-router-dom";

// const StudentLayout = ({
//   studentName,
//   enrollmentNo,
//   children,
//   activeTab,
//   onTabChange,
//   onLogout,
// }) => {
//   const navigate = useNavigate(); // FIXED: navigate added

//   return (
//     <div className="h-screen flex flex-col bg-gray-100 overflow-hidden">
      
//       {/* Navbar */}
//       <nav className="flex items-center justify-between px-6 py-3 bg-white shadow">
//         <div className="flex items-center space-x-2">
//           <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold">
//             S
//           </div>
//           <div>
//             <div className="font-bold text-lg">SVVV</div>
//             <div className="text-xs text-gray-500">Internship Management Portal</div>
//           </div>
//         </div>

//         <div className="flex items-center space-x-3">
//           <div className="text-right text-sm">
//             <div className="font-semibold">{studentName}</div>
//             <div className="text-xs text-gray-500">{enrollmentNo}</div>
//           </div>
//           <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
//             {studentName?.[0]?.toUpperCase()}
//           </div>
//         </div>
//       </nav>

//       {/* Body */}
//       <div className="flex flex-1 overflow-hidden">

//         {/* Sidebar */}
//         <aside className="w-56 bg-white shadow-inner flex flex-col justify-between p-4 border-r">
          
//           <div>
//             <div className="font-bold mb-4 text-sm text-gray-500 uppercase">
//               Student Menu
//             </div>

//             <ul className="space-y-2 text-sm">
//               <li>
//                 <button
//                   onClick={() => onTabChange("assignment")}
//                   className={`w-full text-left px-3 py-2 rounded-lg ${
//                     activeTab === "assignment" ? "bg-blue-600 text-white" : "hover:bg-gray-100"
//                   }`}
//                 >
//                   Assignment
//                 </button>
//               </li>

//               <li>
//                 <button
//                   onClick={() => onTabChange("selfRegistration")}
//                   className={`w-full text-left px-3 py-2 rounded-lg ${
//                     activeTab === "selfRegistration" ? "bg-blue-600 text-white" : "hover:bg-gray-100"
//                   }`}
//                 >
//                   Self Registration
//                 </button>
//               </li>

//               <li>
//                 <button
//                   onClick={() => onTabChange("companyRegistration")}
//                   className={`w-full text-left px-3 py-2 rounded-lg ${
//                     activeTab === "companyRegistration" ? "bg-blue-600 text-white" : "hover:bg-gray-100"
//                   }`}
//                 >
//                   Company Registration
//                 </button>
//               </li>

//               {/* NEW MENU ITEM → Upload Report */}
//             <li>
//   <button
//     onClick={() => onTabChange("uploadReport")}
//     className={`w-full text-left px-3 py-2 rounded-lg ${
//       activeTab === "uploadReport" ? "bg-blue-600 text-white" : "hover:bg-gray-100"
//     }`}
//   >
//     Upload Internship Report
//   </button>
// </li>


// <li>
//   <button
//     onClick={() => onTabChange("reportStatus")}
//     className={`w-full text-left px-3 py-2 rounded-lg ${
//       activeTab === "reportStatus"
//         ? "bg-blue-600 text-white"
//         : "hover:bg-gray-100"
//     }`}
//   >
//     My Reports
//   </button>
// </li>


//             </ul>
//           </div>

//           {/* Logout */}
//           <div className="border-t pt-4">
//             <button
//               onClick={onLogout}
//               className="w-full bg-red-500 text-white py-2 rounded-lg text-sm font-semibold hover:bg-red-600 transition"
//             >
//               Logout
//             </button>
//           </div>
//         </aside>

//         {/* Main Content */}
//         <main className="flex-1 overflow-y-auto p-6">{children}</main>
//       </div>
//     </div>
//   );
// };

// export default StudentLayout;








// src/components/layout/StudentLayout.jsx
import { useState } from "react";

const StudentLayout = ({
  studentName,
  enrollmentNo,
  children,
  activeTab,
  onTabChange,
  onLogout,
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const initials = studentName?.[0]?.toUpperCase() || "S";

  const handleTabClick = (tab) => {
    onTabChange(tab);
    setIsSidebarOpen(false); // close on mobile after click
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Navbar */}
      <nav className="fixed top-0 left-0 right-0 h-16 bg-white shadow flex items-center justify-between px-4 sm:px-6 z-40">
        {/* Left: Logo + title */}
        <div className="flex items-center space-x-2">
          <div className="w-9 h-9 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold text-sm">
            S
          </div>
          <div>
            <div className="font-bold text-sm sm:text-base">SVVV</div>
            <div className="text-[10px] sm:text-xs text-gray-500">
              Internship Management Portal
            </div>
          </div>
        </div>

        {/* Right: user + hamburger on mobile */}
        <div className="flex items-center gap-3">
          {/* User info (hidden on very small screens) */}
          <div className="hidden sm:block text-right text-sm">
            <div className="font-semibold">{studentName}</div>
            <div className="text-xs text-gray-500">{enrollmentNo}</div>
          </div>

          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-sm sm:text-base">
            {initials}
          </div>

          {/* Hamburger - mobile only */}
          <button
            className="ml-1 inline-flex items-center justify-center rounded-md border border-gray-300 px-2 py-1 text-xs font-medium text-gray-700 hover:bg-gray-50 sm:hidden"
            onClick={() => setIsSidebarOpen((prev) => !prev)}
          >
            Menu
          </button>
        </div>
      </nav>

      {/* Main Layout */}
      <div className="flex">
        {/* Mobile overlay */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-black bg-opacity-40 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed top-16 bottom-0 left-0 z-40 w-56 bg-white shadow-inner flex flex-col justify-between p-4 border-r transform transition-transform duration-200 md:translate-x-0 ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
          }`}
        >
          <div>
            <div className="font-bold mb-4 text-xs sm:text-sm text-gray-500 uppercase">
              Student Menu
            </div>

            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => handleTabClick("assignment")}
                  className={`w-full text-left px-3 py-2 rounded-lg ${
                    activeTab === "assignment"
                      ? "bg-blue-600 text-white"
                      : "hover:bg-gray-100"
                  }`}
                >
                  Assignment
                </button>
              </li>

              <li>
                <button
                  onClick={() => handleTabClick("selfRegistration")}
                  className={`w-full text-left px-3 py-2 rounded-lg ${
                    activeTab === "selfRegistration"
                      ? "bg-blue-600 text-white"
                      : "hover:bg-gray-100"
                  }`}
                >
                  Self Registration
                </button>
              </li>

              <li>
                <button
                  onClick={() => handleTabClick("companyRegistration")}
                  className={`w-full text-left px-3 py-2 rounded-lg ${
                    activeTab === "companyRegistration"
                      ? "bg-blue-600 text-white"
                      : "hover:bg-gray-100"
                  }`}
                >
                  Company Registration
                </button>
              </li>

              <li>
                <button
                  onClick={() => handleTabClick("uploadReport")}
                  className={`w-full text-left px-3 py-2 rounded-lg ${
                    activeTab === "uploadReport"
                      ? "bg-blue-600 text-white"
                      : "hover:bg-gray-100"
                  }`}
                >
                  Upload Internship Report
                </button>
              </li>

              <li>
                <button
                  onClick={() => handleTabClick("reportStatus")}
                  className={`w-full text-left px-3 py-2 rounded-lg ${
                    activeTab === "reportStatus"
                      ? "bg-blue-600 text-white"
                      : "hover:bg-gray-100"
                  }`}
                >
                  My Reports
                </button>
              </li>
            </ul>
          </div>

          {/* Logout */}
          <div className="border-t pt-4">
            <button
              onClick={onLogout}
              className="w-full bg-red-500 text-white py-2 rounded-lg text-sm font-semibold hover:bg-red-600 transition"
            >
              Logout
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 pt-16 md:ml-56 overflow-y-auto px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default StudentLayout;
