// // src/pages/faculty/DashboardPage.jsx
// import React, { useEffect, useState } from "react";
// import { getFacultyStats } from "../../services/facultyApi";
// import { useOutletContext } from "react-router-dom";

// const StatsCard = ({ label, value }) => (
//   <div className="bg-white rounded-lg shadow p-4">
//     <div className="text-sm text-gray-500">{label}</div>
//     <div className="text-2xl font-bold">{value ?? 0}</div>
//   </div>
// );

// const DashboardPage = () => {
//   const { user } = useOutletContext();
//   const [stats, setStats] = useState({});

//   useEffect(() => {
//     if (!user?.userId) return;
//     (async () => {
//       try {
//         const res = await getFacultyStats(user.enrollmentNo);

//         setStats(res.data || {});
//       } catch (err) {
//         console.error("loadStats error:", err);
//       }
//     })();
//   }, [user]);

//   return (
//     <div className="space-y-6">
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//         <StatsCard label="Total Students" value={stats.totalStudents} />
//         <StatsCard label="Pending Approvals" value={stats.pendingApprovals} />
//         <StatsCard label="Approved Internships" value={stats.approvedInternships} />
//         <StatsCard label="Assignments" value={stats.assignments || 0} />
//       </div>
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
//         <div className="bg-white rounded-lg shadow p-4">
//           <h3 className="font-semibold mb-3">Recent Activity</h3>
//           <p className="text-sm text-gray-500">No recent activity yet.</p>
//         </div>
//         <div className="bg-white rounded-lg shadow p-4">
//           <h3 className="font-semibold mb-3">Upcoming Deadlines</h3>
//           <p className="text-sm text-gray-500">No deadlines.</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DashboardPage;







// src/pages/faculty/DashboardPage.jsx
import React, { useEffect, useState } from "react";
import { getFacultyStats } from "../../services/facultyApi";
import { useOutletContext } from "react-router-dom";

const StatsCard = ({ label, value }) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-5 flex flex-col justify-between">
    <div className="text-xs sm:text-sm text-gray-500">{label}</div>
    <div className="mt-2 text-xl sm:text-2xl font-bold text-gray-800">
      {value ?? 0}
    </div>
  </div>
);

const DashboardPage = () => {
  const { user } = useOutletContext();
  const [stats, setStats] = useState({});

  useEffect(() => {
    if (!user?.userId) return;
    (async () => {
      try {
        const res = await getFacultyStats(user.enrollmentNo);
        setStats(res.data || {});
      } catch (err) {
        console.error("loadStats error:", err);
      }
    })();
  }, [user]);

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-gray-50 px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-semibold text-gray-800 sm:text-2xl">
              Faculty Dashboard
            </h1>
            <p className="text-xs text-gray-500 sm:text-sm">
              Overview of your students, internships and assignments.
            </p>
          </div>

          {user?.name && (
            <p className="text-xs text-gray-500 sm:text-sm">
              Welcome, <span className="font-medium text-gray-700">{user.name}</span>
            </p>
          )}
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          <StatsCard label="Total Students" value={stats.totalStudents} />
          <StatsCard label="Pending Approvals" value={stats.pendingApprovals} />
          <StatsCard label="Approved Internships" value={stats.approvedInternships} />
          <StatsCard label="Assignments" value={stats.assignments || 0} />
        </div>

        {/* Lower panels */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-5">
            <h3 className="text-base font-semibold text-gray-800 mb-2 sm:mb-3">
              Recent Activity
            </h3>
            <p className="text-xs sm:text-sm text-gray-500">
              No recent activity yet.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-5">
            <h3 className="text-base font-semibold text-gray-800 mb-2 sm:mb-3">
              Upcoming Deadlines
            </h3>
            <p className="text-xs sm:text-sm text-gray-500">
              No deadlines.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
