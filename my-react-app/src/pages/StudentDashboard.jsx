// import { useEffect, useState } from "react";
// import StudentLayout from "../components/layout/StudentLayout";

// import StudentAssignments from "../components/student/StudentAssignments";
// import SelfRegistrationForm from "../components/student/SelfRegistrationForm";
// import SelfRegistrationView from "../components/student/SelfRegistrationView";
// import CompanyRegistrationForm from "../components/student/CompanyRegistrationForm";
// import CompanyRegistrationView from "../components/student/CompanyRegistrationView";

// import ReportUploadPage from "./student/ReportUploadPage";
// import ReportStatusPage from "./student/ReportStatusPage";

// import { getSelfRegistration, getCompanyRegistration } from "../services/studentApi";

// export default function StudentDashboard({ user, onLogout }) {
//   const [activeTab, setActiveTab] = useState("assignment");

//   const [selfReg, setSelfReg] = useState(null);
//   const [companyReg, setCompanyReg] = useState(null);

//   const enrollmentNo = user?.enrollmentNo;

//   // ----------------------------
//   // LOAD SELF-REG + COMPANY-REG
//   // ----------------------------
//   useEffect(() => {
//     if (!enrollmentNo) return;

//     const loadSelf = async () => {
//       try {
//         const res = await getSelfRegistration(enrollmentNo);
//         setSelfReg(res.data?.data || null);
//       } catch {
//         setSelfReg(null);
//       }
//     };

//     const loadCompany = async () => {
//       try {
//         const res = await getCompanyRegistration(enrollmentNo);
//         setCompanyReg(res.data?.data || null);
//       } catch {
//         setCompanyReg(null);
//       }
//     };

//     loadSelf();
//     loadCompany();
//   }, [enrollmentNo]);

//   // ----------------------------
//   // CONTENT RENDERER
//   // ----------------------------
//   const renderContent = () => {
//     switch (activeTab) {
//       case "assignment":
//         return <StudentAssignments enrollmentNo={enrollmentNo} />;

//       case "selfRegistration":
//         if (selfReg) {
//           return <SelfRegistrationView data={selfReg} />;
//         }
//         return (
//           <SelfRegistrationForm
//             enrollmentNo={enrollmentNo}
//             defaultName={user?.name}
//             onSaved={(data) => setSelfReg(data)}  // after save → show view
//           />
//         );

// case "companyRegistration":
//   if (companyReg) {
//     return <CompanyRegistrationView data={companyReg} />;
//   }

//   return (
//     <CompanyRegistrationForm
//       enrollmentNo={enrollmentNo}
//       onSaved={(data) => setCompanyReg(data)}   // after save → show view
//     />
//   );

//         return (
//           <CompanyRegistrationForm
//             enrollmentNo={enrollmentNo}
//             onSaved={(data) => setCompanyReg(data)}
//           />
//         );

//       case "uploadReport":
//         return <ReportUploadPage enrollmentNo={enrollmentNo} />;

//       case "reportStatus":
//         return <ReportStatusPage enrollmentNo={enrollmentNo} />;

//       default:
//         return <StudentAssignments enrollmentNo={enrollmentNo} />;
//     }
//   };

//   return (
//     <StudentLayout
//       studentName={user?.name}
//       enrollmentNo={enrollmentNo}
//       activeTab={activeTab}
//       onTabChange={setActiveTab}
//       onLogout={onLogout}
//     >
//       {renderContent()}
//     </StudentLayout>
//   );
// }







// my-react-app/src/pages/StudentDashboard.jsx
import { useEffect, useState } from "react";
import StudentLayout from "../components/layout/StudentLayout";

import StudentAssignments from "../components/student/StudentAssignments";
import SelfRegistrationForm from "../components/student/SelfRegistrationForm";
import SelfRegistrationView from "../components/student/SelfRegistrationView";
import CompanyRegistrationForm from "../components/student/CompanyRegistrationForm";
import CompanyRegistrationView from "../components/student/CompanyRegistrationView";

import ReportUploadPage from "./student/ReportUploadPage";
import ReportStatusPage from "./student/ReportStatusPage";

import {
  getSelfRegistration,
  getCompanyRegistration,
} from "../services/studentApi";

export default function StudentDashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState("assignment");

  const [selfReg, setSelfReg] = useState(null);
  const [companyReg, setCompanyReg] = useState(null);

  const enrollmentNo = user?.enrollmentNo;

  // ----------------------------
  // LOAD SELF-REG + COMPANY-REG
  // ----------------------------
  useEffect(() => {
    if (!enrollmentNo) return;

    const loadSelf = async () => {
      try {
        const res = await getSelfRegistration(enrollmentNo);
        setSelfReg(res.data?.data || null);
      } catch {
        setSelfReg(null);
      }
    };

    const loadCompany = async () => {
      try {
        const res = await getCompanyRegistration(enrollmentNo);
        setCompanyReg(res.data?.data || null);
      } catch {
        setCompanyReg(null);
      }
    };

    loadSelf();
    loadCompany();
  }, [enrollmentNo]);

  // ----------------------------
  // CONTENT RENDERER
  // ----------------------------
  const renderContent = () => {
    switch (activeTab) {
      case "assignment":
        return <StudentAssignments enrollmentNo={enrollmentNo} />;

      case "selfRegistration":
        return selfReg ? (
          <SelfRegistrationView data={selfReg} />
        ) : (
          <SelfRegistrationForm
            enrollmentNo={enrollmentNo}
            defaultName={user?.name}
            onSaved={(data) => setSelfReg(data)} // after save → show view
          />
        );

      case "companyRegistration":
        return companyReg ? (
          <CompanyRegistrationView data={companyReg} />
        ) : (
          <CompanyRegistrationForm
            enrollmentNo={enrollmentNo}
            onSaved={(data) => setCompanyReg(data)} // after save → show view
          />
        );

      case "uploadReport":
        return <ReportUploadPage enrollmentNo={enrollmentNo} />;

      case "reportStatus":
        return <ReportStatusPage enrollmentNo={enrollmentNo} />;

      default:
        return <StudentAssignments enrollmentNo={enrollmentNo} />;
    }
  };

  if (!enrollmentNo) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-sm text-gray-500">Invalid student session.</p>
      </div>
    );
  }

  return (
    <StudentLayout
      studentName={user?.name}
      enrollmentNo={enrollmentNo}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      onLogout={onLogout}
    >
      {renderContent()}
    </StudentLayout>
  );
}
