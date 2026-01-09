// backend/src/controllers/studentController.js
import { supabase } from "../config/supabaseClient.js";

// helper: simple email check
const isValidEmail = (email) => {
  if (!email) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

// helper: 10-digit numeric mobile
const isValidMobile = (mobile) => {
  if (!mobile) return false;
  return /^[0-9]{10}$/.test(mobile);
};

// helper: check minimum 10 weeks
const hasMinTenWeeks = (start, end) => {
  const startDate = new Date(start);
  const endDate = new Date(end);

  if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) return false;
  if (endDate <= startDate) return false;

  const diffMs = endDate - startDate;
  const diffDays = diffMs / (1000 * 60 * 60 * 24);
  return diffDays >= 70; // 10 weeks ~ 70 days
};


export const getSelfRegistration = async (req, res) => {
  try {
    const { enrollmentNo } = req.params;

    const { data, error } = await supabase
      .from("self_registration")
      .select("*")
      .eq("enrollment_no", enrollmentNo)
      .maybeSingle();

    if (error) {
      console.error(error);
      return res
        .status(500)
        .json({ message: "Error fetching self registration" });
    }

    return res.json({ data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const createSelfRegistration = async (req, res) => {
  try {
    const {
      enrollment_no,
      name,
      section,
      department,
      course,
      specialization,
      mobile_no,
      college_internal_mentor,
      gmail,
      year,
    } = req.body;

    if (
      !enrollment_no ||
      !name ||
      !section ||
      !department ||
      !course ||
      !specialization ||
      !mobile_no ||
      !college_internal_mentor ||
      !gmail ||
      !year
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (!isValidEmail(gmail)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    if (!isValidMobile(mobile_no)) {
      return res
        .status(400)
        .json({ message: "Mobile number must be 10 digits" });
    }
    
//year validation
// Year must not be empty
if (!year || year.toString().trim() === "") {
  return res.status(400).json({ message: "Year is required" });
}

// Accept numeric year (e.g., 2026)
const numericYear = Number(year);

if (isNaN(numericYear) || numericYear < 2000 || numericYear > 2100) {
  return res.status(400).json({ message: "Invalid year format" });
}


    const { data: existing } = await supabase
      .from("self_registration")
      .select("id")
      .eq("enrollment_no", enrollment_no)
      .maybeSingle();

    if (existing) {
      return res
        .status(400)
        .json({ message: "Self registration already exists" });
    }

    const { data, error } = await supabase
      .from("self_registration")
      .insert([
        {
          enrollment_no,
          name,
          section,
          department,
          course,
          specialization,
          mobile_no,
          college_internal_mentor,
          gmail,
          year,
        },
      ])
      .select("*")
      .maybeSingle();

    if (error) {
      console.error(error);
      return res
        .status(500)
        .json({ message: "Failed to save self registration" });
    }

    return res.status(201).json({ message: "Saved", data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


/**
 * COMPANY REGISTRATION
 */
export const getCompanyRegistration = async (req, res) => {
  try {
    const { enrollmentNo } = req.params;

    const { data, error } = await supabase
      .from("company_registration")
      .select("*")
      .eq("enrollment_no", enrollmentNo)
      .maybeSingle();

    if (error) {
      console.error(error);
      return res
        .status(500)
        .json({ message: "Error fetching company registration" });
    }

    return res.json({ data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const createCompanyRegistration = async (req, res) => {
  try {
    const {
      enrollment_no,
      company_registration_no,
      uan_no,
      company_name,
      company_internal_mentor,
      contact_no,
      email,
      hr_name,
      hr_email,
      internship_mode,
      internship_type,
      start_date,
      end_date,
      loa_pdf_url,
      address,
    } = req.body;

    if (
      !enrollment_no ||
      !company_registration_no ||
      !company_name ||
      !contact_no ||
      !email ||
      !internship_mode ||
      !internship_type ||
      !start_date ||
      !end_date ||
      !address
    ) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: "Invalid company email format" });
    }

    if (hr_email && !isValidEmail(hr_email)) {
      return res.status(400).json({ message: "Invalid HR email format" });
    }

    if (!isValidMobile(contact_no)) {
      return res
        .status(400)
        .json({ message: "Contact no must be 10 digit numeric" });
    }

    if (!hasMinTenWeeks(start_date, end_date)) {
      return res.status(400).json({
        message:
          "Internship duration must be at least 10 weeks and End Date must be after Start Date",
      });
    }

    const { data: existing } = await supabase
      .from("company_registration")
      .select("id")
      .eq("enrollment_no", enrollment_no)
      .maybeSingle();

    if (existing) {
      return res.status(400).json({
        message: "Company registration already exists for this student",
      });
    }

    const { data, error } = await supabase
      .from("company_registration")
      .insert([
        {
          enrollment_no,
          company_registration_no,
          uan_no,
          company_name,
          company_internal_mentor,
          contact_no,
          email,
          hr_name,
          hr_email,
          internship_mode,
          internship_type,
          start_date,
          end_date,
          loa_pdf_url,
          address,
        },
      ])
      .select("*")
      .maybeSingle();

    if (error) {
      console.error(error);
      return res
        .status(500)
        .json({ message: "Failed to save company registration" });
    }

    return res.status(201).json({ message: "Saved", data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


/**
 * TEACHER LIST for mentor suggestions
 */
export const listTeachers = async (req, res) => {
  try {
    const { search } = req.query;

    let query = supabase
      .from("teachers")
      .select("id, teacher_name,enrollment_no")
      .order("teacher_name", { ascending: true });

    if (search && search.trim() !== "") {
      query = query.ilike("teacher_name", `%${search.trim()}%`);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching teachers:", error);
      return res.status(500).json({ message: "Error fetching teachers" });
    }

    return res.json({ data });
  } catch (err) {
    console.error("listTeachers error:", err);
    res.status(500).json({ message: "Server error fetching teachers" });
  }
};