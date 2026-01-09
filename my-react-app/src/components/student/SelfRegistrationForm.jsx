// // src/components/student/SelfRegistrationForm.jsx
// import { useState, useEffect } from "react";
// import { createSelfRegistration, fetchTeachers } from "../../services/studentApi";

// const sections = ["A", "B", "C", "D", "E", "F"];
// const courses = ["BTECH", "BTECH_MBA", "BTECH_MTECH"];
// const specializations = ["AIML", "CSE-CORE", "IBM", "IMPETUS", "TCS", "MICROSOFT"];
// const years = [2026];

// const SelfRegistrationForm = ({ enrollmentNo, defaultName, onSaved }) => {
//   const [form, setForm] = useState({
//     enrollment_no: enrollmentNo || "",
//     name: defaultName || "",
//     section: "",
//     department: "",
//     course: "",
//     specialization: "",
//     mobile_no: "",
//     college_internal_mentor: "", // <- THIS WILL STORE teacher enrollment_no
//     gmail: "",
//     year: "",
//     declaration: false,
//   });

//   const [loading, setLoading] = useState(false);

//   // UI based mentor input
//   const [mentorInput, setMentorInput] = useState("");
//   const [teacherOptions, setTeacherOptions] = useState([]);
//   const [showSuggestions, setShowSuggestions] = useState(false);
//   const [loadingTeachers, setLoadingTeachers] = useState(false);

//   const handleChange = (field, value) => {
//     setForm((prev) => ({ ...prev, [field]: value }));
//   };

//   // Fetch teachers dynamically when typing
//   useEffect(() => {
//     const fetch = async () => {
//       if (!mentorInput || mentorInput.trim().length < 2) {
//         setTeacherOptions([]);
//         return;
//       }

//       try {
//         setLoadingTeachers(true);
//         const res = await fetchTeachers(mentorInput.trim());
//         setTeacherOptions(res.data.data || []);
//       } catch (err) {
//         console.error("Error fetching teachers:", err);
//         setTeacherOptions([]);
//       } finally {
//         setLoadingTeachers(false);
//       }
//     };

//     const timeout = setTimeout(fetch, 350);
//     return () => clearTimeout(timeout);
//   }, [mentorInput]);

//   // When teacher selected → save enrollment_no
//   const handleMentorSelect = (teacher) => {
//     handleChange("college_internal_mentor", teacher.enrollment_no); // SAVE enrollment_no only
//     setMentorInput(`${teacher.teacher_name} (${teacher.enrollment_no})`);
//     setShowSuggestions(false);
//   };

//   // Email check
//   const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || "");

//   // Mobile check
//   const isValidMobile = (mobile) => /^[0-9]{10}$/.test(mobile || "");

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!form.declaration) return alert("Please accept the declaration.");
//     if (!isValidEmail(form.gmail)) return alert("Invalid email.");
//     if (!isValidMobile(form.mobile_no)) return alert("Mobile must be 10 digits.");
//     if (!form.year) return alert("Please select your year.");
//     if (!form.college_internal_mentor)
//       return alert("Please select a valid internal mentor.");

//     setLoading(true);

//     try {
//       const payload = { ...form };
//       delete payload.declaration;

//       const res = await createSelfRegistration(payload);
//       onSaved(res.data.data);
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.message || "Failed to save Self Registration");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="bg-white rounded-xl shadow p-6 max-w-3xl">
//       <h2 className="text-xl font-bold mb-4">Self Registration Form</h2>

//       <form onSubmit={handleSubmit} className="space-y-4 text-sm">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

//           {/* Enrollment No */}
//           <div>
//             <label className="block mb-1 font-medium">Enrollment No</label>
//             <input
//               readOnly
//               value={form.enrollment_no}
//               className="w-full border rounded-lg px-3 py-2 bg-gray-100"
//             />
//           </div>

//           {/* Name */}
//           <div>
//             <label className="block mb-1 font-medium">Name</label>
//             <input
//               value={form.name}
//               onChange={(e) => handleChange("name", e.target.value)}
//               className="w-full border rounded-lg px-3 py-2"
//               required
//             />
//           </div>

//           {/* Email */}
//           <div>
//             <label className="block mb-1 font-medium">Student Email</label>
//             <input
//               type="email"
//               value={form.gmail}
//               onChange={(e) => handleChange("gmail", e.target.value)}
//               className="w-full border rounded-lg px-3 py-2"
//               required
//             />
//           </div>

//           {/* Year */}
//           <div>
//             <label className="block mb-1 font-medium">Year</label>
//             <select
//               value={form.year}
//               onChange={(e) => handleChange("year", e.target.value)}
//               className="w-full border rounded-lg px-3 py-2"
//             >
//               <option value="">Select Year</option>
//               {years.map((y) => (
//                 <option key={y} value={y}>
//                   {y}
//                 </option>
//               ))}
//             </select>
//           </div>

//           {/* Section */}
//           <div>
//             <label className="block mb-1 font-medium">Section</label>
//             <select
//               value={form.section}
//               onChange={(e) => handleChange("section", e.target.value)}
//               className="w-full border rounded-lg px-3 py-2"
//             >
//               <option value="">Select section</option>
//               {sections.map((sec) => (
//                 <option key={sec} value={sec}>
//                   {sec}
//                 </option>
//               ))}
//             </select>
//           </div>

//           {/* Department */}
//           <div>
//             <label className="block mb-1 font-medium">Department</label>
//             <input
//               value={form.department}
//               onChange={(e) => handleChange("department", e.target.value)}
//               className="w-full border rounded-lg px-3 py-2"
//             />
//           </div>

//           {/* Course */}
//           <div>
//             <label className="block mb-1 font-medium">Course</label>
//             <select
//               value={form.course}
//               onChange={(e) => handleChange("course", e.target.value)}
//               className="w-full border rounded-lg px-3 py-2"
//             >
//               <option value="">Select course</option>
//               {courses.map((c) => (
//                 <option key={c} value={c}>
//                   {c}
//                 </option>
//               ))}
//             </select>
//           </div>

//           {/* Specialization */}
//           <div>
//             <label className="block mb-1 font-medium">Specialization</label>
//             <select
//               value={form.specialization}
//               onChange={(e) => handleChange("specialization", e.target.value)}
//               className="w-full border rounded-lg px-3 py-2"
//             >
//               <option value="">Select specialization</option>
//               {specializations.map((s) => (
//                 <option key={s} value={s}>
//                   {s}
//                 </option>
//               ))}
//             </select>
//           </div>

//           {/* Mobile */}
//           <div>
//             <label className="block mb-1 font-medium">Mobile No</label>
//             <input
//               value={form.mobile_no}
//               onChange={(e) => handleChange("mobile_no", e.target.value)}
//               className="w-full border rounded-lg px-3 py-2"
//             />
//           </div>

//           {/* Internal Mentor SEARCH BOX */}
//           <div className="relative">
//             <label className="block mb-1 font-medium">College Internal Mentor</label>

//             <input
//               type="text"
//               value={mentorInput}
//               onChange={(e) => {
//                 setMentorInput(e.target.value);
//                 setShowSuggestions(true);
//               }}
//               className="w-full border rounded-lg px-3 py-2"
//               placeholder="Type mentor name..."
//               required
//             />

//             {showSuggestions && (teacherOptions.length > 0 || loadingTeachers) && (
//               <div className="absolute w-full bg-white border rounded-lg shadow mt-1 z-20 max-h-48 overflow-y-auto text-sm">
//                 {loadingTeachers && (
//                   <div className="px-3 py-2 text-gray-500 text-xs">
//                     Loading mentors...
//                   </div>
//                 )}

//                 {!loadingTeachers &&
//                   teacherOptions.map((t) => (
//                     <button
//                       key={t.id}
//                       type="button"
//                       className="w-full text-left px-3 py-2 hover:bg-gray-100"
//                       onClick={() => handleMentorSelect(t)}
//                     >
//                       {t.teacher_name} ({t.enrollment_no})
//                     </button>
//                   ))}
//               </div>
//             )}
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
//             All details are correct to the best of my knowledge.
//           </p>
//         </div>

//         <button
//           type="submit"
//           disabled={loading}
//           className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold"
//         >
//           {loading ? "Submitting..." : "Submit Self Registration"}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default SelfRegistrationForm;







// src/components/student/SelfRegistrationForm.jsx
import { useState, useEffect } from "react";
import { createSelfRegistration, fetchTeachers } from "../../services/studentApi";

const sections = ["A", "B", "C", "D", "E", "F"];
const courses = ["BTECH", "BTECH_MBA", "BTECH_MTECH"];
const specializations = ["AIML", "CSE-CORE", "IBM", "IMPETUS", "TCS", "MICROSOFT"];
const years = [2026];

const SelfRegistrationForm = ({ enrollmentNo, defaultName, onSaved }) => {
  const [form, setForm] = useState({
    enrollment_no: enrollmentNo || "",
    name: defaultName || "",
    section: "",
    department: "",
    course: "",
    specialization: "",
    mobile_no: "",
    college_internal_mentor: "", // stores teacher enrollment_no
    gmail: "",
    year: "",
    declaration: false,
  });

  const [loading, setLoading] = useState(false);

  // Mentor search UI state
  const [mentorInput, setMentorInput] = useState("");
  const [teacherOptions, setTeacherOptions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loadingTeachers, setLoadingTeachers] = useState(false);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  // Fetch teachers dynamically when typing
  useEffect(() => {
    const fetch = async () => {
      if (!mentorInput || mentorInput.trim().length < 2) {
        setTeacherOptions([]);
        return;
      }

      try {
        setLoadingTeachers(true);
        const res = await fetchTeachers(mentorInput.trim());
        setTeacherOptions(res.data.data || []);
      } catch (err) {
        console.error("Error fetching teachers:", err);
        setTeacherOptions([]);
      } finally {
        setLoadingTeachers(false);
      }
    };

    const timeout = setTimeout(fetch, 350);
    return () => clearTimeout(timeout);
  }, [mentorInput]);

  // When teacher selected → save enrollment_no
  const handleMentorSelect = (teacher) => {
    handleChange("college_internal_mentor", teacher.enrollment_no);
    setMentorInput(`${teacher.teacher_name} (${teacher.enrollment_no})`);
    setShowSuggestions(false);
  };

  // Email check
  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || "");

  // Mobile check
  const isValidMobile = (mobile) => /^[0-9]{10}$/.test(mobile || "");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.declaration) return alert("Please accept the declaration.");
    if (!isValidEmail(form.gmail)) return alert("Invalid email.");
    if (!isValidMobile(form.mobile_no))
      return alert("Mobile must be 10 digits.");
    if (!form.year) return alert("Please select your year.");
    if (!form.college_internal_mentor)
      return alert("Please select a valid internal mentor.");

    setLoading(true);

    try {
      const payload = { ...form };
      delete payload.declaration;

      const res = await createSelfRegistration(payload);
      onSaved(res.data.data);
    } catch (err) {
      console.error(err);
      alert(
        err.response?.data?.message || "Failed to save Self Registration"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-3xl bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 lg:p-7">
      <h2 className="text-lg sm:text-xl font-semibold mb-4 text-gray-800">
        Self Registration Form
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {/* Enrollment No */}
          <div>
            <label className="block mb-1 font-medium text-xs sm:text-sm">
              Enrollment No
            </label>
            <input
              readOnly
              value={form.enrollment_no}
              className="w-full border rounded-lg px-3 py-2 text-xs sm:text-sm bg-gray-100 cursor-not-allowed"
            />
          </div>

          {/* Name */}
          <div>
            <label className="block mb-1 font-medium text-xs sm:text-sm">
              Name
            </label>
            <input
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 font-medium text-xs sm:text-sm">
              Student Email
            </label>
            <input
              type="email"
              value={form.gmail}
              onChange={(e) => handleChange("gmail", e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              required
            />
          </div>

          {/* Year */}
          <div>
            <label className="block mb-1 font-medium text-xs sm:text-sm">
              Year
            </label>
            <select
              value={form.year}
              onChange={(e) => handleChange("year", e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="">Select Year</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          {/* Section */}
          <div>
            <label className="block mb-1 font-medium text-xs sm:text-sm">
              Section
            </label>
            <select
              value={form.section}
              onChange={(e) => handleChange("section", e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="">Select section</option>
              {sections.map((sec) => (
                <option key={sec} value={sec}>
                  {sec}
                </option>
              ))}
            </select>
          </div>

          {/* Department */}
          <div>
            <label className="block mb-1 font-medium text-xs sm:text-sm">
              Department
            </label>
            <input
              value={form.department}
              onChange={(e) => handleChange("department", e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Course */}
          <div>
            <label className="block mb-1 font-medium text-xs sm:text-sm">
              Course
            </label>
            <select
              value={form.course}
              onChange={(e) => handleChange("course", e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="">Select course</option>
              {courses.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Specialization */}
          <div>
            <label className="block mb-1 font-medium text-xs sm:text-sm">
              Specialization
            </label>
            <select
              value={form.specialization}
              onChange={(e) =>
                handleChange("specialization", e.target.value)
              }
              className="w-full border rounded-lg px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="">Select specialization</option>
              {specializations.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Mobile */}
          <div>
            <label className="block mb-1 font-medium text-xs sm:text-sm">
              Mobile No
            </label>
            <input
              value={form.mobile_no}
              onChange={(e) => handleChange("mobile_no", e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Internal Mentor SEARCH BOX */}
          <div className="relative">
            <label className="block mb-1 font-medium text-xs sm:text-sm">
              College Internal Mentor
            </label>

            <input
              type="text"
              value={mentorInput}
              onChange={(e) => {
                setMentorInput(e.target.value);
                setShowSuggestions(true);
              }}
              className="w-full border rounded-lg px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Type mentor name..."
              required
            />

            {showSuggestions &&
              (teacherOptions.length > 0 || loadingTeachers) && (
                <div className="absolute w-full bg-white border rounded-lg shadow mt-1 z-20 max-h-48 overflow-y-auto text-xs sm:text-sm">
                  {loadingTeachers && (
                    <div className="px-3 py-2 text-gray-500 text-[11px] sm:text-xs">
                      Loading mentors...
                    </div>
                  )}

                  {!loadingTeachers &&
                    teacherOptions.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        className="w-full text-left px-3 py-2 hover:bg-gray-100"
                        onClick={() => handleMentorSelect(t)}
                      >
                        {t.teacher_name} ({t.enrollment_no})
                      </button>
                    ))}

                  {!loadingTeachers && teacherOptions.length === 0 && (
                    <div className="px-3 py-2 text-gray-500 text-[11px] sm:text-xs">
                      No mentors found.
                    </div>
                  )}
                </div>
              )}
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
            All details are correct to the best of my knowledge.
          </p>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold text-xs sm:text-sm hover:bg-blue-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Submitting..." : "Submit Self Registration"}
        </button>
      </form>
    </div>
  );
};

export default SelfRegistrationForm;
