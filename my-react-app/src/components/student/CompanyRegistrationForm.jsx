// // src/components/student/CompanyRegistrationForm.jsx
// import { useState } from "react";
// import { createCompanyRegistration } from "../../services/studentApi";
// import { supabase } from "../../lib/supabase";

// const isValidEmail = (email) =>
//   /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || "");

// const isValidMobile = (mobile) =>
//   /^[0-9]{10}$/.test(mobile || "");

// const hasMinTenWeeks = (start, end) => {
//   const s = new Date(start);
//   const e = new Date(end);
//   if (isNaN(s.getTime()) || isNaN(e.getTime())) return false;
//   if (e <= s) return false;
//   const diffDays = (e - s) / (1000 * 60 * 60 * 24);
//   return diffDays >= 70;
// };

// const modes = ["REMOTE", "ON-SITE"];
// const types = ["PAID", "FREE"];

// const CompanyRegistrationForm = ({ enrollmentNo, onSaved }) => {
//   const [form, setForm] = useState({
//     enrollment_no: enrollmentNo || "",
//     company_registration_no: "",
//     uan_no: "",
//     company_name: "",
//     company_internal_mentor: "",
//     contact_no: "",
//     email: "",
//     hr_name: "",
//     hr_email: "",
//     internship_mode: "",
//     internship_type: "",
//     start_date: "",
//     end_date: "",
//     loa_pdf_url: "",
//     address: "",
//     declaration: false,
//   });

//   const [loading, setLoading] = useState(false);
//   const [loaFile, setLoaFile] = useState(null);
//   const [uploading, setUploading] = useState(false);

//   const handleChange = (field, value) => {
//     setForm((prev) => ({ ...prev, [field]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!form.declaration) {
//       alert("Please accept the declaration before submitting.");
//       return;
//     }

//     // ---------- VALIDATIONS ----------
//     if (!isValidEmail(form.email)) {
//       alert("Please enter a valid company email.");
//       return;
//     }

//     if (form.hr_email && !isValidEmail(form.hr_email)) {
//       alert("Please enter a valid HR email.");
//       return;
//     }

//     if (!isValidMobile(form.contact_no)) {
//       alert("Contact number must be exactly 10 digits.");
//       return;
//     }

//     if (!hasMinTenWeeks(form.start_date, form.end_date)) {
//       alert(
//         "Internship must be minimum 10 weeks AND End Date must be after the Start Date."
//       );
//       return;
//     }

//     if (!loaFile) {
//       alert("Please upload LOA PDF before submitting.");
//       return;
//     }

//     const fileExt = loaFile.name.split(".").pop().toLowerCase();
//     if (fileExt !== "pdf") {
//       alert("Only PDF files are allowed for LOA.");
//       return;
//     }
//     // ---------- END VALIDATIONS ----------

//     setLoading(true);
//     try {
//       // 1️⃣ Upload LOA to Supabase Storage
//       setUploading(true);
//       const filePath = `${form.enrollment_no}_${Date.now()}.pdf`;

//       const { data: uploadData, error: uploadError } = await supabase.storage
//         .from("loa-documents")
//         .upload(filePath, loaFile);

//       setUploading(false);

//       if (uploadError) {
//         console.error("LOA upload error:", uploadError);
//         alert("Failed to upload LOA. Please try again.");
//         setLoading(false);
//         return;
//       }

//       const { data: publicUrlData } = supabase.storage
//         .from("loa-documents")
//         .getPublicUrl(filePath);

//       const publicUrl = publicUrlData?.publicUrl || "";

//       const payload = {
//         ...form,
//         loa_pdf_url: publicUrl,
//       };
//       delete payload.declaration;

//       const res = await createCompanyRegistration(payload);

//       setForm((prev) => ({ ...prev, loa_pdf_url: publicUrl }));

//       onSaved(res.data.data);
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.message || "Failed to submit Company Registration");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="bg-white rounded-xl shadow p-6 max-w-3xl">
//       <h2 className="text-xl font-bold mb-4">Company Registration Form</h2>

//       <form onSubmit={handleSubmit} className="space-y-4 text-sm">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           {/* Enrollment No (auto fetched & read-only) */}
//           <FieldInput
//             label="Enrollment No"
//             value={form.enrollment_no}
//             onChange={(v) => handleChange("enrollment_no", v)}
//             readOnly
//           />

//           {/* Company Registration No (student fills) */}
//           <FieldInput
//             label="Company Registration No"
//             value={form.company_registration_no}
//             onChange={(v) => handleChange("company_registration_no", v)}
//             required
//           />

//           <FieldInput
//             label="UAN No"
//             value={form.uan_no}
//             onChange={(v) => handleChange("uan_no", v)}
//           />

//           <FieldInput
//             label="Company Name"
//             value={form.company_name}
//             onChange={(v) => handleChange("company_name", v)}
//             required
//           />

//           <FieldInput
//             label="Internal Mentor (Company)"
//             value={form.company_internal_mentor}
//             onChange={(v) => handleChange("company_internal_mentor", v)}
//           />

//           <FieldInput
//             label="Company Contact No"
//             value={form.contact_no}
//             onChange={(v) => handleChange("contact_no", v)}
//             required
//           />

//           <FieldInput
//             label="Company Email"
//             value={form.email}
//             onChange={(v) => handleChange("email", v)}
//             required
//           />

//           <FieldInput
//             label="HR Name"
//             value={form.hr_name}
//             onChange={(v) => handleChange("hr_name", v)}
//           />

//           <FieldInput
//             label="HR Email"
//             value={form.hr_email}
//             onChange={(v) => handleChange("hr_email", v)}
//           />

//           <div>
//             <label className="block mb-1 font-medium">Internship Mode</label>
//             <select
//               value={form.internship_mode}
//               onChange={(e) => handleChange("internship_mode", e.target.value)}
//               className="w-full border rounded-lg px-3 py-2"
//               required
//             >
//               <option value="">Select mode</option>
//               {modes.map((m) => (
//                 <option key={m} value={m}>
//                   {m}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div>
//             <label className="block mb-1 font-medium">Internship Type</label>
//             <select
//               value={form.internship_type}
//               onChange={(e) => handleChange("internship_type", e.target.value)}
//               className="w-full border rounded-lg px-3 py-2"
//               required
//             >
//               <option value="">Select type</option>
//               {types.map((t) => (
//                 <option key={t} value={t}>
//                   {t}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <FieldInput
//             label="Start Date"
//             type="date"
//             value={form.start_date}
//             onChange={(v) => handleChange("start_date", v)}
//             required
//           />

//           <FieldInput
//             label="End Date"
//             type="date"
//             value={form.end_date}
//             onChange={(v) => handleChange("end_date", v)}
//             required
//           />

//           {/* LOA Upload */}
//           <div className="md:col-span-2">
//             <label className="block mb-1 font-medium">Upload LOA (PDF Only)</label>

//             <input
//               type="file"
//               accept="application/pdf"
//               onChange={(e) => setLoaFile(e.target.files[0])}
//               className="w-full border rounded-lg px-3 py-2"
//               required
//             />

//             {uploading && (
//               <p className="text-xs text-blue-600 mt-1">
//                 Uploading LOA... Please wait.
//               </p>
//             )}

//             {form.loa_pdf_url && (
//               <a
//                 href={form.loa_pdf_url}
//                 target="_blank"
//                 rel="noreferrer"
//                 className="text-blue-600 text-xs underline mt-1 block"
//               >
//                 View Uploaded LOA
//               </a>
//             )}
//           </div>

//           {/* Address */}
//           <div className="md:col-span-2">
//             <label className="block mb-1 font-medium">Company Address</label>
//             <textarea
//               value={form.address}
//               onChange={(e) => handleChange("address", e.target.value)}
//               className="w-full border rounded-lg px-3 py-2"
//               rows={3}
//               required
//             />
//           </div>
//         </div>

//         {/* Declaration */}
//         <div className="flex items-start space-x-2">
//           <input
//             type="checkbox"
//             checked={form.declaration}
//             onChange={(e) => handleChange("declaration", e.target.checked)}
//             className="mt-1"
//           />
//           <p className="text-xs text-gray-700">
//             All the details are filled by me. If any error is found, I am fully
//             responsible for it.
//           </p>
//         </div>

//         <button
//           type="submit"
//           disabled={loading || uploading}
//           className="px-6 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 disabled:opacity-60"
//         >
//           {loading ? "Submitting..." : "Submit Company Registration"}
//         </button>
//       </form>
//     </div>
//   );
// };

// const FieldInput = ({ label, value, onChange, type = "text", required, readOnly }) => (
//   <div>
//     <label className="block mb-1 font-medium">{label}</label>
//     <input
//       type={type}
//       value={value}
//       onChange={(e) => onChange(e.target.value)}
//       className={`w-full border rounded-lg px-3 py-2 ${
//         readOnly ? "bg-gray-100 cursor-not-allowed" : ""
//       }`}
//       required={required}
//       readOnly={readOnly}
//     />
//   </div>
// );

// export default CompanyRegistrationForm;




// src/components/student/CompanyRegistrationForm.jsx
import { useState } from "react";
import { createCompanyRegistration } from "../../services/studentApi";
import { supabase } from "../../lib/supabase";

const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || "");

const isValidMobile = (mobile) =>
  /^[0-9]{10}$/.test(mobile || "");

const hasMinTenWeeks = (start, end) => {
  const s = new Date(start);
  const e = new Date(end);
  if (isNaN(s.getTime()) || isNaN(e.getTime())) return false;
  if (e <= s) return false;
  const diffDays = (e - s) / (1000 * 60 * 60 * 24);
  return diffDays >= 70;
};

const modes = ["REMOTE", "ON-SITE"];
const types = ["PAID", "FREE"];

const CompanyRegistrationForm = ({ enrollmentNo, onSaved }) => {
  const [form, setForm] = useState({
    enrollment_no: enrollmentNo || "",
    company_registration_no: "",
    uan_no: "",
    company_name: "",
    company_internal_mentor: "",
    contact_no: "",
    email: "",
    hr_name: "",
    hr_email: "",
    internship_mode: "",
    internship_type: "",
    start_date: "",
    end_date: "",
    loa_pdf_url: "",
    address: "",
    declaration: false,
  });

  const [loading, setLoading] = useState(false);
  const [loaFile, setLoaFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.declaration) {
      alert("Please accept the declaration before submitting.");
      return;
    }

    // ---------- VALIDATIONS ----------
    if (!isValidEmail(form.email)) {
      alert("Please enter a valid company email.");
      return;
    }

    if (form.hr_email && !isValidEmail(form.hr_email)) {
      alert("Please enter a valid HR email.");
      return;
    }

    if (!isValidMobile(form.contact_no)) {
      alert("Contact number must be exactly 10 digits.");
      return;
    }

    if (!hasMinTenWeeks(form.start_date, form.end_date)) {
      alert(
        "Internship must be minimum 10 weeks AND End Date must be after the Start Date."
      );
      return;
    }

    if (!loaFile) {
      alert("Please upload LOA PDF before submitting.");
      return;
    }

    const fileExt = loaFile.name.split(".").pop().toLowerCase();
    if (fileExt !== "pdf") {
      alert("Only PDF files are allowed for LOA.");
      return;
    }
    // ---------- END VALIDATIONS ----------

    setLoading(true);
    try {
      // 1️⃣ Upload LOA to Supabase Storage
      setUploading(true);
      const filePath = `${form.enrollment_no}_${Date.now()}.pdf`;

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from("loa-documents")
        .upload(filePath, loaFile);

      setUploading(false);

      if (uploadError) {
        console.error("LOA upload error:", uploadError);
        alert("Failed to upload LOA. Please try again.");
        setLoading(false);
        return;
      }

      const { data: publicUrlData } = supabase.storage
        .from("loa-documents")
        .getPublicUrl(filePath);

      const publicUrl = publicUrlData?.publicUrl || "";

      const payload = {
        ...form,
        loa_pdf_url: publicUrl,
      };
      delete payload.declaration;

      const res = await createCompanyRegistration(payload);

      setForm((prev) => ({ ...prev, loa_pdf_url: publicUrl }));

      onSaved(res.data.data);
    } catch (err) {
      console.error(err);
      alert(
        err.response?.data?.message || "Failed to submit Company Registration"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-3xl bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 lg:p-7">
      <h2 className="text-lg sm:text-xl font-semibold mb-4 text-gray-800">
        Company Registration Form
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {/* Enrollment No (auto fetched & read-only) */}
          <FieldInput
            label="Enrollment No"
            value={form.enrollment_no}
            onChange={(v) => handleChange("enrollment_no", v)}
            readOnly
          />

          {/* Company Registration No (student fills) */}
          <FieldInput
            label="Company Registration No"
            value={form.company_registration_no}
            onChange={(v) => handleChange("company_registration_no", v)}
            required
          />

          <FieldInput
            label="UAN No"
            value={form.uan_no}
            onChange={(v) => handleChange("uan_no", v)}
          />

          <FieldInput
            label="Company Name"
            value={form.company_name}
            onChange={(v) => handleChange("company_name", v)}
            required
          />

          <FieldInput
            label="Internal Mentor (Company)"
            value={form.company_internal_mentor}
            onChange={(v) => handleChange("company_internal_mentor", v)}
          />

          <FieldInput
            label="Company Contact No"
            value={form.contact_no}
            onChange={(v) => handleChange("contact_no", v)}
            required
          />

          <FieldInput
            label="Company Email"
            value={form.email}
            onChange={(v) => handleChange("email", v)}
            required
          />

          <FieldInput
            label="HR Name"
            value={form.hr_name}
            onChange={(v) => handleChange("hr_name", v)}
          />

          <FieldInput
            label="HR Email"
            value={form.hr_email}
            onChange={(v) => handleChange("hr_email", v)}
          />

          <div>
            <label className="block mb-1 font-medium text-xs sm:text-sm">
              Internship Mode
            </label>
            <select
              value={form.internship_mode}
              onChange={(e) =>
                handleChange("internship_mode", e.target.value)
              }
              className="w-full border rounded-lg px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              required
            >
              <option value="">Select mode</option>
              {modes.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-1 font-medium text-xs sm:text-sm">
              Internship Type
            </label>
            <select
              value={form.internship_type}
              onChange={(e) =>
                handleChange("internship_type", e.target.value)
              }
              className="w-full border rounded-lg px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              required
            >
              <option value="">Select type</option>
              {types.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <FieldInput
            label="Start Date"
            type="date"
            value={form.start_date}
            onChange={(v) => handleChange("start_date", v)}
            required
          />

          <FieldInput
            label="End Date"
            type="date"
            value={form.end_date}
            onChange={(v) => handleChange("end_date", v)}
            required
          />

          {/* LOA Upload */}
          <div className="md:col-span-2">
            <label className="block mb-1 font-medium text-xs sm:text-sm">
              Upload LOA (PDF Only)
            </label>

            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => setLoaFile(e.target.files[0])}
              className="w-full border rounded-lg px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              required
            />

            {uploading && (
              <p className="text-[11px] text-blue-600 mt-1">
                Uploading LOA... Please wait.
              </p>
            )}

            {form.loa_pdf_url && (
              <a
                href={form.loa_pdf_url}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 text-[11px] sm:text-xs underline mt-1 block break-all"
              >
                View Uploaded LOA
              </a>
            )}
          </div>

          {/* Address */}
          <div className="md:col-span-2">
            <label className="block mb-1 font-medium text-xs sm:text-sm">
              Company Address
            </label>
            <textarea
              value={form.address}
              onChange={(e) => handleChange("address", e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              rows={3}
              required
            />
          </div>
        </div>

        {/* Declaration */}
        <div className="flex items-start space-x-2">
          <input
            type="checkbox"
            checked={form.declaration}
            onChange={(e) => handleChange("declaration", e.target.checked)}
            className="mt-1"
          />
          <p className="text-[11px] sm:text-xs text-gray-700">
            All the details are filled by me. If any error is found, I am fully
            responsible for it.
          </p>
        </div>

        <button
          type="submit"
          disabled={loading || uploading}
          className="px-6 py-2 bg-green-600 text-white rounded-lg font-semibold text-xs sm:text-sm hover:bg-green-700 disabled:opacity-60 disabled:cursor-not-allowed w-full sm:w-auto"
        >
          {loading ? "Submitting..." : "Submit Company Registration"}
        </button>
      </form>
    </div>
  );
};

const FieldInput = ({
  label,
  value,
  onChange,
  type = "text",
  required,
  readOnly,
}) => (
  <div>
    <label className="block mb-1 font-medium text-xs sm:text-sm">
      {label}
    </label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`w-full border rounded-lg px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 ${
        readOnly ? "bg-gray-100 cursor-not-allowed" : ""
      }`}
      required={required}
      readOnly={readOnly}
    />
  </div>
);

export default CompanyRegistrationForm;
