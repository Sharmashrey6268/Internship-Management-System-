import { supabase } from "../config/supabaseClient.js";
import { v4 as uuidv4 } from "uuid";

// STUDENT → Upload Report
export const uploadReport = async (req, res) => {
  try {
    const { studentId, periodFrom, periodTo } = req.body;

    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const fileBuffer = req.file.buffer;
    const fileName = `report_${studentId}_${Date.now()}.pdf`;

    const { data: uploadData, error: storageError } = await supabase.storage
      .from("reports")
      .upload(fileName, fileBuffer, {
        contentType: "application/pdf",
      });

    if (storageError)
      return res.status(500).json({ error: storageError.message });

    const { data: publicUrl } = supabase.storage
      .from("reports")
      .getPublicUrl(fileName);

    const { data, error } = await supabase
      .from("reports")
      .insert([
        {
          student_enrollment: studentId,
          file_url: publicUrl.publicUrl,
          period_from: periodFrom,
          period_to: periodTo,
          status: "pending",
        },
      ])
      .select()
      .single();

    if (error) return res.status(500).json({ error: error.message });

    res.json({ message: "Report submitted", report: data });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
};

// FACULTY → View all reports
export const getAllReports = async (req, res) => {
  try {
    // Step 1: Get all reports
    const { data: reports, error } = await supabase
      .from("reports")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;

    // Step 2: Extract enrollment numbers from reports
    const enrollmentNos = reports.map((r) => r.student_enrollment);

    if (enrollmentNos.length === 0) {
      return res.json({ reports: [] });
    }

    // Step 3: Fetch matching students
    const { data: students, error: errStudents } = await supabase
      .from("students")
      .select("student_name, enrollment_no")
      .in("enrollment_no", enrollmentNos);

    if (errStudents) throw errStudents;

    // Step 4: Merge name into reports
    const finalData = reports.map((report) => {
      const student = students.find(
        (s) => s.enrollment_no === report.student_enrollment
      );

      return {
        ...report,
        student_name: student ? student.student_name : "Unknown",
      };
    });

    res.json({ reports: finalData });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};






// FACULTY → Accept Report
export const acceptReport = async (req, res) => {
  const { reportId } = req.body;

  const { data, error } = await supabase
    .from("reports")
    .update({ status: "accepted", reject_reason: null })
    .eq("id", reportId)
    .select()
    .single();

  if (error) return res.status(500).json({ error: error.message });

  res.json({ message: "Report Accepted", report: data });
};

// FACULTY → Reject Report
export const rejectReport = async (req, res) => {
  const { reportId, reason } = req.body;

  const { data, error } = await supabase
    .from("reports")
    .update({ status: "rejected", reject_reason: reason })
    .eq("id", reportId)
    .select()
    .single();

  if (error) return res.status(500).json({ error: error.message });

  res.json({ message: "Report Rejected", report: data });
};


// STUDENT → View Own Reports
export const getStudentReports = async (req, res) => {
  try {
    const enrollment = req.params.enrollment;

    const { data, error } = await supabase
      .from("reports")
      .select("*")
      .eq("student_enrollment", enrollment)
      .order("created_at", { ascending: false });

    if (error) throw error;

    res.json({ reports: data });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
