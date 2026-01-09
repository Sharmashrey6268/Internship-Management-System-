// backend/src/controllers/assignmentController.js
import { supabase } from "../config/supabaseClient.js";
import { v4 as uuidv4 } from "uuid";

/**
 * Student submits a file for an assignment
 * Expects: assignmentId (body or param), studentEnrollment (body), optional message, file
 */
export const submitAssignment = async (req, res) => {
  try {
    const { assignmentId, studentEnrollment, message } = req.body;
    const file = req.file;

    if (!assignmentId || !studentEnrollment) {
      return res.status(400).json({ message: "Missing fields" });
    }

    // Upload file to submissions bucket (if provided)
    let fileUrl = null, fileName = null;
    if (file) {
      const ext = file.originalname.split(".").pop();
      const uniqueFile = `submission-${uuidv4()}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from("submissions")
        .upload(`submission-files/${uniqueFile}`, file.buffer, {
          contentType: file.mimetype,
        });

      if (uploadError) {
        console.error("uploadError", uploadError);
        return res.status(500).json({ message: "File upload failed" });
      }

      const { data: urlData } = supabase.storage
        .from("submissions")
        .getPublicUrl(`submission-files/${uniqueFile}`);

      fileUrl = urlData.publicUrl;
      fileName = file.originalname;
    }

    // Insert submission record
    const { data, error } = await supabase
      .from("submissions")
      .insert([{
        assignment_id: assignmentId,
        student_enrollment: studentEnrollment,
        file_url: fileUrl,
        file_name: fileName,
        message: message || null,
      }])
      .select()
      .single();

    if (error) {
      console.error("create submission error:", error);
      return res.status(500).json({ message: "Failed to save submission" });
    }

    return res.json({ message: "Submitted", submission: data });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

/**
 * Teacher fetches submissions for an assignment
 * GET /api/faculty/submissions/:assignmentId
 */
export const getAssignmentSubmissions = async (req, res) => {
  try {
    const assignmentId = req.params.assignmentId;
    const { data, error } = await supabase
      .from("submissions")
      .select("*")
      .eq("assignment_id", assignmentId)
      .order("created_at", { ascending: true });

    if (error) {
      console.error("getAssignmentSubmissions error:", error);
      return res.status(500).json({ message: error.message });
    }

    return res.json(data || []);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

/**
 * Approve or reject a submission
 * POST /api/faculty/submissions/:submissionId/approve
 * body { status: "approved"|"rejected", teacherComment }
 */
export const updateSubmissionStatus = async (req, res) => {
  try {
    const submissionId = req.params.submissionId;
    const { status, teacherComment } = req.body;
    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const { data, error } = await supabase
      .from("submissions")
      .update({ status, teacher_comment: teacherComment || null })
      .eq("id", submissionId)
      .select()
      .maybeSingle();

    if (error) {
      console.error("updateSubmissionStatus err", error);
      return res.status(500).json({ message: error.message });
    }

    return res.json({ message: "Updated", submission: data });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

/**
 * Export submissions CSV for an assignment
 * GET /api/faculty/submissions/:assignmentId/export
 * returns CSV downloadable
 */
export const exportSubmissionsCsv = async (req, res) => {
  try {
    const assignmentId = req.params.assignmentId;

    const { data, error } = await supabase
      .from("submissions")
      .select("*")
      .eq("assignment_id", assignmentId)
      .order("created_at", { ascending: true });

    if (error) {
      console.error("export error", error);
      return res.status(500).json({ message: error.message });
    }

    // Build CSV string (simple)
    const rows = data || [];
    const headers = ["student_enrollment","file_name","file_url","message","status","teacher_comment","created_at"];
    const lines = [headers.join(",")];
    rows.forEach(r => {
      // escape commas in text by wrapping in quotes and escaping quotes
      const safe = (v) => {
        if (v === null || v === undefined) return "";
        const s = String(v).replace(/"/g, '""');
        return `"${s}"`;
      };
      lines.push([
        safe(r.student_enrollment),
        safe(r.file_name),
        safe(r.file_url),
        safe(r.message),
        safe(r.status),
        safe(r.teacher_comment),
        safe(r.created_at),
      ].join(","));
    });

    const csv = lines.join("\n");
    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", `attachment; filename="submissions-${assignmentId}.csv"`);
    return res.send(csv);

  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};
