// // src/components/student/CompanyRegistrationView.jsx
// const CompanyRegistrationView = ({ data }) => {
//   if (!data) return null;

//   return (
//     <div className="bg-white rounded-xl shadow p-6 max-w-4xl">
//       <h2 className="text-xl font-bold mb-4">Company Registration Details</h2>
//       <p className="text-xs text-red-500 mb-4">
//         (You cannot edit these details. For any correction, contact your mentor.)
//       </p>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
//         <Field label="Company Registration No" value={data.company_registration_no} />
//         <Field label="UAN No" value={data.uan_no} />
//         <Field label="Company Name" value={data.company_name} />
//         <Field label="Company Internal Mentor" value={data.company_internal_mentor} />
//         <Field label="Contact No" value={data.contact_no} />
//         <Field label="Email" value={data.email} />
//         <Field label="HR Name" value={data.hr_name} />
//         <Field label="HR Email" value={data.hr_email} />
//         <Field label="Internship Mode" value={data.internship_mode} />
//         <Field label="Internship Type" value={data.internship_type} />
//         <Field label="Start Date" value={data.start_date} />
//         <Field label="End Date" value={data.end_date} />
//         <Field label="LOA PDF URL" value={data.loa_pdf_url} />
//         <div className="md:col-span-2">
//           <Field label="Address" value={data.address} />
//         </div>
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
//     <div className="text-sm font-medium break-words">{value || "-"}</div>
//   </div>
// );

// export default CompanyRegistrationView;



// src/components/student/CompanyRegistrationView.jsx
const CompanyRegistrationView = ({ data }) => {
  if (!data) return null;

  const submittedOn = data.created_at
    ? new Date(data.created_at).toLocaleString()
    : "-";

  return (
    <div className="w-full max-w-4xl bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 lg:p-7">
      <h2 className="text-lg sm:text-xl font-semibold mb-2 text-gray-800">
        Company Registration Details
      </h2>
      <p className="text-[11px] sm:text-xs text-red-500 mb-4">
        You cannot edit these details. For any correction, contact your mentor.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 text-xs sm:text-sm">
        <Field
          label="Company Registration No"
          value={data.company_registration_no}
        />
        <Field label="UAN No" value={data.uan_no} />
        <Field label="Company Name" value={data.company_name} />
        <Field
          label="Company Internal Mentor"
          value={data.company_internal_mentor}
        />
        <Field label="Contact No" value={data.contact_no} />
        <Field label="Email" value={data.email} />
        <Field label="HR Name" value={data.hr_name} />
        <Field label="HR Email" value={data.hr_email} />
        <Field label="Internship Mode" value={data.internship_mode} />
        <Field label="Internship Type" value={data.internship_type} />
        <Field label="Start Date" value={data.start_date} />
        <Field label="End Date" value={data.end_date} />

        {/* LOA link */}
        <div className="md:col-span-2">
          <Field
            label="LOA PDF"
            value={
              data.loa_pdf_url ? (
                <a
                  href={data.loa_pdf_url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 underline break-all"
                >
                  View LOA Document
                </a>
              ) : (
                "-"
              )
            }
            isRaw
          />
        </div>

        {/* Address full width */}
        <div className="md:col-span-2">
          <Field label="Address" value={data.address} />
        </div>

        <Field label="Submitted On" value={submittedOn} />
      </div>
    </div>
  );
};

const Field = ({ label, value, isRaw = false }) => (
  <div>
    <div className="text-[10px] sm:text-xs font-semibold text-gray-500 uppercase mb-1 tracking-wide">
      {label}
    </div>
    <div className="text-xs sm:text-sm font-medium text-gray-800 break-words">
      {isRaw ? value : value || "-"}
    </div>
  </div>
);

export default CompanyRegistrationView;
