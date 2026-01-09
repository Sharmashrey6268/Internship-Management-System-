import { supabase } from "../config/supabaseClient.js";
import { v4 as uuidv4 } from "uuid";

/* ------------------------------------------
    Convert teacher (UUID OR enrollment) to actual mentor key
-------------------------------------------*/
export const resolveMentorKey = async (teacherId) => {
  if (!teacherId) return null;

  // If teacherId is UUID → convert to enrollment_no
  if (teacherId.includes("-")) {
    const { data, error } = await supabase
      .from("teachers")
      .select("enrollment_no")
      .eq("id", teacherId)
      .maybeSingle();

    if (error) return teacherId;
    if (data?.enrollment_no) return data.enrollment_no;
  }

  return teacherId;
};

/* ------------------------------------------
    GET Faculty Students (Assigned to mentor)
-------------------------------------------*/
export const getFacultyStudents = async (req, res) => {
  try {
    const teacherId = req.params.teacherId;
    const search = req.query.search || "";
    const mentorKey = await resolveMentorKey(teacherId);

    let query = supabase
      .from("self_registration")
      .select("*")
      .eq("college_internal_mentor", mentorKey);

    if (search.trim()) query.ilike("name", `%${search}%`);

    const { data, error } = await query;
    if (error) return res.status(500).json({ message: error.message });

    return res.json(data || []);
  } catch (err) {
    return res.status(500).json({ message: "Failed to load students" });
  }
};

/* ------------------------------------------
    FACULTY DASHBOARD STATS
-------------------------------------------*/
export const getFacultyStats = async (req, res) => {
  try {
    const teacherId = req.params.teacherId;
    const mentorKey = await resolveMentorKey(teacherId);

    const { count: totalStudents } = await supabase
      .from("self_registration")
      .select("*", { count: "exact", head: true })
      .eq("college_internal_mentor", mentorKey);

    const { count: pendingApprovals } = await supabase
      .from("company_registration")
      .select("*", { count: "exact", head: true })
      .eq("approved", false)
      .eq("company_internal_mentor", mentorKey);

    const { count: approvedInternships } = await supabase
      .from("company_registration")
      .select("*", { count: "exact", head: true })
      .eq("approved", true)
      .eq("company_internal_mentor", mentorKey);

    const { count: assignmentCount } = await supabase
      .from("assignments")
      .select("*", { count: "exact", head: true })
      .eq("teacher_enrollment", mentorKey);

    return res.json({
      totalStudents,
      pendingApprovals,
      approvedInternships,
      assignments: assignmentCount
    });

  } catch (err) {
    return res.status(500).json({ message: "Stats load failed" });
  }
};

/* ------------------------------------------
    PENDING COMPANIES
-------------------------------------------*/
export const getPendingCompanies = async (req, res) => {
  const { data, error } = await supabase
    .from("company_registration")
    .select("*")
    .eq("approved", false);

  if (error) return res.status(500).json({ message: error.message });
  res.json(data);
};

/* ------------------------------------------
    APPROVE COMPANY
-------------------------------------------*/
export const approveCompany = async (req, res) => {
  const id = req.params.companyId;

  const { data, error } = await supabase
    .from("company_registration")
    .update({ approved: true })
    .eq("id", id)
    .select()
    .maybeSingle();

  if (error) return res.status(500).json({ message: error.message });
  res.json(data);
};

/* ------------------------------------------
    REJECT COMPANY
-------------------------------------------*/
export const rejectCompany = async (req, res) => {
  const id = req.params.companyId;

  const { data, error } = await supabase
    .from("company_registration")
    .update({ approved: false, rejection_reason: req.body.reason })
    .eq("id", id)
    .select()
    .maybeSingle();

  if (error) return res.status(500).json({ message: error.message });
  res.json(data);
};

/* ------------------------------------------
    GET APPROVED INTERNSHIPS
-------------------------------------------*/
export const getApprovedInternships = async (req, res) => {
  const teacherId = req.params.teacherId;
  const mentorKey = await resolveMentorKey(teacherId);

  const { data, error } = await supabase
    .from("company_registration")
    .select("*, self_registration(name, enrollment_no)")
    .eq("approved", true)
    .eq("company_internal_mentor", mentorKey);

  if (error) return res.status(500).json({ message: error.message });
  res.json(data);
};

/* ------------------------------------------
    CREATE ASSIGNMENT
-------------------------------------------*/
export const createAssignment = async (req, res) => {
  try {
    const { teacherId, title, description, dueDate, studentEnrollment } = req.body;
    const file = req.file;

    console.log("CREATE ASSIGNMENT", req.body);

    // 1️⃣ Get teacher UUID from enrollment number
    const { data: teacherRow, error: tErr } = await supabase
      .from("teachers")
      .select("id, enrollment_no")
      .eq("enrollment_no", teacherId)
      .maybeSingle();

    if (tErr || !teacherRow)
      return res.status(400).json({ message: "Teacher not found" });

    const teacherUUID = teacherRow.id;

    let fileUrl = null, fileName = null;

    // 2️⃣ Upload File
    if (file) {
      const ext = file.originalname.split(".").pop();
      const uniqueName = `assignment-${uuidv4()}.${ext}`;

      const { error: uploadErr } = await supabase.storage
        .from("assignments")
        .upload(`assignment-files/${uniqueName}`, file.buffer, {
          contentType: file.mimetype,
        });

      if (uploadErr) {
        console.error(uploadErr);
        return res.status(500).json({ message: uploadErr.message });
      }

      const { data: urlData } = supabase.storage
        .from("assignments")
        .getPublicUrl(`assignment-files/${uniqueName}`);

      fileUrl = urlData.publicUrl;
      fileName = file.originalname;
    }

    // 3️⃣ Insert Assignment
    const { data, error } = await supabase
      .from("assignments")
      .insert([
        {
          teacher_id: teacherUUID,              // ← FIXED
          teacher_enrollment: teacherId,        // text
          student_enrollment: studentEnrollment || null,
          title,
          description,
          due_date: dueDate || null,
          file_url: fileUrl,
          file_name: fileName,
        },
      ])
      .select()
      .maybeSingle();

    if (error) {
      console.error("ASSIGNMENT INSERT ERROR:", error);
      return res.status(500).json({ message: error.message });
    }

    res.json({ message: "Assignment created", assignment: data });

  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: "Server error" });
  }
};


/* ------------------------------------------
    GET ASSIGNMENTS FOR TEACHER
-------------------------------------------*/
export const getAssignments = async (req, res) => {
  const teacherId = req.params.teacherId;
  const mentorKey = await resolveMentorKey(teacherId);

  const { data, error } = await supabase
    .from("assignments")
    .select("*")
    .eq("teacher_enrollment", mentorKey)
    .order("created_at", { ascending: false });

  if (error) return res.status(500).json({ message: error.message });
  res.json(data);
};

/* ------------------------------------------
    GET ASSIGNMENTS FOR STUDENT
-------------------------------------------*/
// export const getStudentAssignments = async (req, res) => {
//   const enrollment = req.params.enrollment;

//   const { data, error } = await supabase
//     .from("assignments")
//     .select("*")
//     .or(`student_enrollment.eq.${enrollment},student_enrollment.is.null`)
//     .order("created_at", { ascending: false });

//   if (error) return res.status(500).json({ message: error.message });
//   res.json(data);
// };
export const getStudentAssignments = async (req, res) => {
  const enrollment = req.params.enrollment;

  const { data, error } = await supabase
    .from("assignments")
    .select("*")
    .or(`student_enrollment.eq.${enrollment},student_enrollment.is.null`)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("getStudentAssignments error:", error);
    return res.status(500).json({ message: error.message });
  }

  return res.json(data);
};
