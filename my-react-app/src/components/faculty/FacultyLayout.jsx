// // src/components/faculty/FacultyLayout.jsx
// import React from "react";
// import Topbar from "./Topbar";
// import Sidebar from "./Sidebar";

// const FacultyLayout = ({ user, onLogout, children }) => {
//   return (
//     <div className="min-h-screen flex bg-gray-100">
//       <Topbar user={user} />
//       <Sidebar user={user} onLogout={onLogout} />
//       <main className="flex-1 ml-64 mt-16 p-6">{children}</main>
//     </div>
//   );
// };

// export default FacultyLayout;




// // src/components/faculty/FacultyLayout.jsx
// import React from "react";
// import Topbar from "./Topbar";
// import Sidebar from "./Sidebar";

// const FacultyLayout = ({ user, onLogout, children }) => {
//   return (
//     <div className="min-h-screen bg-gray-100">
//       {/* Topbar is usually fixed at the top */}
//       <Topbar user={user} />

//       <div className="flex">
//         {/* Sidebar (likely fixed/left inside its own component) */}
//         <Sidebar user={user} onLogout={onLogout} />

//         {/* Main content */}
//         <main className="flex-1 pt-16 md:ml-64 px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
//           {children}
//         </main>
//       </div>
//     </div>
//   );
// };

// export default FacultyLayout;



// src/components/faculty/FacultyLayout.jsx
import React, { useState } from "react";
import Topbar from "./Topbar";
import Sidebar from "./Sidebar";

const FacultyLayout = ({ user, onLogout, children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const openSidebar = () => setIsSidebarOpen(true);
  const closeSidebar = () => setIsSidebarOpen(false);
  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  return (
    <div className="h-screen flex flex-col bg-gray-100 overflow-hidden">
      {/* Fixed Topbar */}
      <Topbar user={user} onToggleSidebar={toggleSidebar} />

      {/* Body: Sidebar + Main content */}
      <div className="flex flex-1 pt-16 overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          user={user}
          onLogout={onLogout}
          isOpen={isSidebarOpen}
          onClose={closeSidebar}
        />

        {/* Mobile overlay */}
        {isSidebarOpen && (
          <div
            className="fixed top-16 left-0 right-0 bottom-0 bg-black/40 md:hidden"
            onClick={closeSidebar}
          />
        )}

        {/* Main content area */}
        <main className="flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default FacultyLayout;
