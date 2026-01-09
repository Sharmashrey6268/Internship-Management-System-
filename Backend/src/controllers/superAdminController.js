// Backend/src/controllers/superAdminController.js
import { supabase } from "../config/supabaseClient.js";

/**
 * GET /api/superadmin/metrics
 * Overall stats for dashboard
 */
export const getSuperadminMetrics = async (req, res) => {
  try {
    const [students, teachers, selfRegs, compRegs, reports] = await Promise.all([
      supabase.from("students").select("id", { count: "exact", head: true }),
      supabase.from("teachers").select("id", { count: "exact", head: true }),
      supabase.from("self_registration").select("id", { count: "exact", head: true }),
      supabase.from("company_registration").select("id", { count: "exact", head: true }),
      supabase.from("reports").select("id", { count: "exact", head: true }),
    ]);

    return res.json({
      totalStudents: students.count || 0,
      totalTeachers: teachers.count || 0,
      registeredStudents: selfRegs.count || 0,
      companyRegistrations: compRegs.count || 0,
      totalReports: reports.count || 0,
    });
  } catch (err) {
    console.error("getSuperadminMetrics error:", err);
    return res.status(500).json({ message: "Failed to load metrics" });
  }
};

/**
 * GET /api/superadmin/students?search=
 * List + search students
 */
export const getAllStudents = async (req, res) => {
  try {
    const { search = "" } = req.query;

    let query = supabase
      .from("students")
      .select("id, student_name, enrollment_no, gmail, created_at")
      .order("created_at", { ascending: false });

    if (search) {
      // simple OR filter on name + enrollment
      query = query.or(
        `student_name.ilike.%${search}%,enrollment_no.ilike.%${search}%`
      );
    }

    const { data, error } = await query;
    if (error) throw error;

    return res.json({ students: data || [] });
  } catch (err) {
    console.error("getAllStudents error:", err);
    return res.status(500).json({ message: "Failed to load students" });
  }
};

/**
 * GET /api/superadmin/students/:enrollmentNo
 * Full details for one student
 */
export const getStudentDetails = async (req, res) => {
  try {
    const { enrollmentNo } = req.params;

    // students table
    const { data: student, error: sErr } = await supabase
      .from("students")
      .select("*")
      .eq("enrollment_no", enrollmentNo)
      .single();

    if (sErr) throw sErr;
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // self registration
    const { data: selfReg } = await supabase
      .from("self_registration")
      .select("*")
      .eq("enrollment_no", enrollmentNo)
      .maybeSingle();

    // company registration
    const { data: companyReg } = await supabase
      .from("company_registration")
      .select("*")
      .eq("enrollment_no", enrollmentNo)
      .maybeSingle();

    // reports
    const { data: reports } = await supabase
      .from("reports")
      .select("*")
      .eq("student_enrollment", enrollmentNo)
      .order("created_at", { ascending: false });

    // submissions + assignments (for marks etc.)
    const { data: submissions } = await supabase
      .from("submissions")
      .select("id, assignment_id, student_enrollment, status, marks, teacher_comment, created_at");

    return res.json({
      student,
      selfReg: selfReg || null,
      companyReg: companyReg || null,
      reports: reports || [],
      submissions: (submissions || []).filter(
        (s) => s.student_enrollment === enrollmentNo
      ),
    });
  } catch (err) {
    console.error("getStudentDetails error:", err);
    return res.status(500).json({ message: "Failed to load student details" });
  }
};

/**
 * GET /api/superadmin/faculty
 */
export const getAllFaculty = async (req, res) => {
  try {
    const { search = "" } = req.query;

    let query = supabase
      .from("teachers")
      .select("id, teacher_name, enrollment_no, gmail, created_at")
      .order("created_at", { ascending: false });

    if (search) {
      query = query.or(
        `teacher_name.ilike.%${search}%,enrollment_no.ilike.%${search}%`
      );
    }

    const { data, error } = await query;
    if (error) throw error;

    return res.json({ faculty: data || [] });
  } catch (err) {
    console.error("getAllFaculty error:", err);
    return res.status(500).json({ message: "Failed to load faculty" });
  }
};

/**
 * GET /api/superadmin/faculty/:enrollmentNo
 * faculty + assigned students + marks summary
 */
export const getFacultyDetails = async (req, res) => {
  try {
    const { enrollmentNo } = req.params;

    // teacher info
    const { data: teacher, error: tErr } = await supabase
      .from("teachers")
      .select("*")
      .eq("enrollment_no", enrollmentNo)
      .single();

    if (tErr) throw tErr;
    if (!teacher) {
      return res.status(404).json({ message: "Faculty not found" });
    }

    // assignments by this teacher
    const { data: assignments } = await supabase
      .from("assignments")
      .select("*")
      .eq("teacher_enrollment", enrollmentNo);

    const assignmentIds = (assignments || []).map((a) => a.id);

    let submissions = [];
    if (assignmentIds.length > 0) {
      const { data: subData } = await supabase
        .from("submissions")
        .select("*")
        .in("assignment_id", assignmentIds);
      submissions = subData || [];
    }

    return res.json({
      teacher,
      assignments: assignments || [],
      submissions,
    });
  } catch (err) {
    console.error("getFacultyDetails error:", err);
    return res.status(500).json({ message: "Failed to load faculty details" });
  }
};
