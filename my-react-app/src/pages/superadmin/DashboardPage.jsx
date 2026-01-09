// // my-react-app/src/pages/superadmin/DashboardPage.jsx
// import { useEffect, useState } from "react";
// import { getSuperadminMetricsRequest } from "../../services/superAdminApi";

// const Card = ({ label, value }) => (
//   <div className="bg-white rounded-xl shadow p-4">
//     <div className="text-xs uppercase text-gray-500 mb-1">{label}</div>
//     <div className="text-2xl font-bold">{value ?? 0}</div>
//   </div>
// );

// export default function SuperAdminDashboardPage() {
//   const [stats, setStats] = useState({});

//   useEffect(() => {
//     (async () => {
//       try {
//         const res = await getSuperadminMetricsRequest();
//         setStats(res.data || {});
//       } catch (err) {
//         console.error("metrics error:", err);
//       }
//     })();
//   }, []);

//   return (
//     <div className="space-y-6">
//       <h2 className="text-2xl font-bold">Super Admin Dashboard</h2>

//       <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
//         <Card label="Total Students" value={stats.totalStudents} />
//         <Card label="Total Faculty" value={stats.totalTeachers} />
//         <Card label="Self Registered" value={stats.registeredStudents} />
//         <Card label="Company Registrations" value={stats.companyRegistrations} />
//         <Card label="Total Reports" value={stats.totalReports} />
//       </div>
//     </div>
//   );
// }










// my-react-app/src/pages/superadmin/DashboardPage.jsx// my-react-app/src/pages/superadmin/DashboardPage.jsx
import { useEffect, useState } from "react";
import { getSuperadminMetricsRequest } from "../../services/superAdminApi";

const Card = ({ label, value }) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 sm:p-4 flex flex-col justify-between">
    <p className="text-[10px] sm:text-xs uppercase tracking-wide text-gray-500 font-medium">
      {label}
    </p>
    <h3 className="text-lg sm:text-2xl font-bold text-gray-800 mt-1">
      {value ?? 0}
    </h3>
  </div>
);

export default function SuperAdminDashboardPage() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    (async () => {
      try {
        const res = await getSuperadminMetricsRequest();
        setStats(res.data || {});
      } catch (err) {
        console.error("metrics error:", err);
      }
    })();
  }, []);

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-gray-50">
      <div className="space-y-5">
        {/* Page Title */}
        <div>
          <h2 className="text-lg sm:text-2xl font-semibold text-gray-800">
            Super Admin Dashboard
          </h2>
          <p className="text-[11px] sm:text-sm text-gray-500 mt-1">
            Overview of students, faculty, registrations & reports.
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          <Card label="Total Students" value={stats.totalStudents} />
          <Card label="Total Faculty" value={stats.totalTeachers} />
          <Card label="Self Registered" value={stats.registeredStudents} />
          <Card
            label="Company Registrations"
            value={stats.companyRegistrations}
          />
          <Card label="Total Reports" value={stats.totalReports} />
        </div>
      </div>
    </div>
  );
}
