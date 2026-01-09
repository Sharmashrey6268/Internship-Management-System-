// // src/components/student/SelfRegistrationView.jsx
// const SelfRegistrationView = ({ data }) => {
//   if (!data) return null;

//   return (
//     <div className="bg-white rounded-xl shadow p-6 max-w-3xl">
//       <h2 className="text-xl font-bold mb-4">Self Registration Details</h2>
//       <p className="text-xs text-red-500 mb-4">
//         (You cannot edit these details. For any correction, contact your mentor.)
//       </p>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
//         <Field label="Enrollment No" value={data.enrollment_no} />
//         <Field label="Name" value={data.name} />
//         <Field label="Section" value={data.section} />
//         <Field label="Department" value={data.department} />
//         <Field label="Course" value={data.course} />
//         <Field label="Specialization" value={data.specialization} />
//         <Field label="Mobile No" value={data.mobile_no} />
//         <Field label="College Internal Mentor" value={data.college_internal_mentor} />
//         <Field
//           label="Submitted On"
//           value={data.created_at ? new Date(data.created_at).toLocaleString() : "-"}
//         />
//       </div>
//     </div>
//   );
// };

// const Field = ({ label, value }) => (
//   <div>
//     <div className="text-xs font-semibold text-gray-500 uppercase mb-1">
//       {label}
//     </div>
//     <div className="text-sm font-medium">{value || "-"}</div>
//   </div>
// );

// export default SelfRegistrationView;




// src/components/student/SelfRegistrationView.jsx
const SelfRegistrationView = ({ data }) => {
  if (!data) return null;

  const submittedOn = data.created_at
    ? new Date(data.created_at).toLocaleString()
    : "-";

  return (
    <div className="w-full max-w-3xl bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 lg:p-7">
      <h2 className="text-lg sm:text-xl font-semibold mb-2 text-gray-800">
        Self Registration Details
      </h2>
      <p className="text-[11px] sm:text-xs text-red-500 mb-4">
        You cannot edit these details. For any correction, contact your mentor.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 text-xs sm:text-sm">
        <Field label="Enrollment No" value={data.enrollment_no} />
        <Field label="Name" value={data.name} />
        <Field label="Section" value={data.section} />
        <Field label="Department" value={data.department} />
        <Field label="Course" value={data.course} />
        <Field label="Specialization" value={data.specialization} />
        <Field label="Mobile No" value={data.mobile_no} />
        <Field
          label="College Internal Mentor (Enrollment No)"
          value={data.college_internal_mentor}
        />
        <Field label="Submitted On" value={submittedOn} />
      </div>
    </div>
  );
};

const Field = ({ label, value }) => (
  <div>
    <div className="text-[10px] sm:text-xs font-semibold text-gray-500 uppercase mb-1 tracking-wide">
      {label}
    </div>
    <div className="text-xs sm:text-sm font-medium text-gray-800 break-words">
      {value || "-"}
    </div>
  </div>
);

export default SelfRegistrationView;
