
// // import bcrypt from "bcrypt";
// // import { supabase } from "../config/supabaseClient.js";

// // const SALT_ROUNDS = 10;

// // // ====================== LOGIN ======================
// // export const login = async (req, res) => {
// //   try {
// //     const { enrollmentNo, password } = req.body;

// //     if (!enrollmentNo || !password) {
// //       return res.status(400).json({ message: "Enrollment no and password required" });
// //     }

// //     // 1) Check student
// //     let { data: student } = await supabase
// //       .from("students")
// //       .select("*")
// //       .eq("enrollment_no", enrollmentNo)
// //       .maybeSingle();

// //     let user = null;
// //     let role = null;

// //     if (student) {
// //       user = student;
// //       role = "student";
// //     } else {
// //       // 2) Check teacher
// //       const { data: teacher } = await supabase
// //         .from("teachers")
// //         .select("*")
// //         .eq("enrollment_no", enrollmentNo)
// //         .maybeSingle();

// //       if (teacher) {
// //         user = teacher;
// //         role = "teacher";
// //       }
// //     }

// //     if (!user) return res.status(400).json({ message: "User not found" });

// //     // 👉 first login
// //     const isFirstLogin = user.password_hash === user.enrollment_no;

// //     if (isFirstLogin) {
// //       if (password !== user.enrollment_no) {
// //         return res.status(400).json({ message: "Invalid credentials" });
// //       }

// //       return res.json({
// //         message: "First login",
// //         firstLogin: true,
// //         role,
// //         userId: user.id,
// //         enrollmentNo: user.enrollment_no,
// //         name: user.name || "",
// //         email: user.email || "",
// //         token: "temp-token",
// //       });
// //     }

// //     // 👉 normal login
// //     const passwordMatch = await bcrypt.compare(password, user.password_hash);

// //     if (!passwordMatch) {
// //       return res.status(400).json({ message: "Invalid credentials" });
// //     }

// //     return res.json({
// //       message: "Login successful",
// //       firstLogin: false,
// //       role,
// //       userId: user.id,
// //       enrollmentNo: user.enrollment_no,
// //       name: user.name || "",
// //       email: user.email || "",
// //       token: "temp-token",
// //     });

// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).json({ message: "Server error during login" });
// //   }
// // };



// // // ====================== CHANGE PASSWORD ======================
// // export const changePassword = async (req, res) => {
// //   try {
// //     const { userId, role, newPassword } = req.body;

// //     if (!userId || !role || !newPassword) {
// //       return res.status(400).json({ message: "Missing fields" });
// //     }

// //     const hashedPassword = await bcrypt.hash(newPassword, SALT_ROUNDS);
// //     const tableName = role === "teacher" ? "teachers" : "students";

// //     const { data, error } = await supabase
// //       .from(tableName)
// //       .update({ password_hash: hashedPassword })
// //       .eq("id", userId)
// //       .select("*")
// //       .maybeSingle();

// //     if (error) {
// //       console.error(error);
// //       return res.status(500).json({ message: "Failed to update password" });
// //     }

// //     return res.json({ message: "Password changed successfully" });

// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).json({ message: "Server error during password change" });
// //   }
// // };





// // // pseudo
// // // const { data: superadmin } = await supabase
// // //   .from("super_admins")
// // //   .select("*")
// // //   .eq("email", email)
// // //   .maybeSingle();

// // // if (superadmin && passwordCorrect) {
// // //   // issue token
// // //   return res.json({
// // //     userId: superadmin.id,
// // //     role: "superadmin",
// // //     name: superadmin.username,
// // //     email: superadmin.email,
// // //     token: jwtToken,
// // //   });
// // // }

// // // SUPERADMIN LOGIN
// // const { data: superAdmin, error: saErr } = await supabase
// //   .from("super_admins")
// //   .select("*")
// //   .eq("email", email)
// //   .maybeSingle();

// // if (superAdmin) {
// //   const valid = await bcrypt.compare(password, superAdmin.password_hash);
// //   if (valid) {
// //     return res.json({
// //       userId: superAdmin.id,
// //       role: "superadmin",
// //       name: superAdmin.username,
// //       email: superAdmin.email,
// //       token: generateToken(superAdmin.id),
// //       firstLogin: false
// //     });
// //   }
// // }





import bcrypt from "bcrypt";
import { supabase } from "../config/supabaseClient.js";

const SALT_ROUNDS = 10;

// ====================== LOGIN ======================
export const login = async (req, res) => {
  try {
    const { enrollmentNo, password } = req.body;

    if (!enrollmentNo || !password) {
      return res.status(400).json({ message: "Enrollment no / email and password required" });
    }

    let user = null;
    let role = null;

    // 🟦 SUPERADMIN LOGIN
    const { data: superAdmin } = await supabase
      .from("super_admins")
      .select("*")
      .eq("email", enrollmentNo)
      .maybeSingle();

    if (superAdmin) {
      const valid = await bcrypt.compare(password, superAdmin.password_hash);
      if (!valid) return res.status(400).json({ message: "Invalid credentials" });

      return res.json({
        message: "Login successful",
        firstLogin: false,
        role: "superadmin",
        userId: superAdmin.id,
        name: superAdmin.username,
        email: superAdmin.email,
        token: "superadmin-token"
      });
    }

    // 🟦 STUDENT LOGIN
    const { data: student } = await supabase
      .from("students")
      .select("*")
      .eq("enrollment_no", enrollmentNo)
      .maybeSingle();

    if (student) {
      user = student;
      role = "student";
    } else {
      // 🟦 TEACHER LOGIN
      const { data: teacher } = await supabase
        .from("teachers")
        .select("*")
        .eq("enrollment_no", enrollmentNo)
        .maybeSingle();

      if (teacher) {
        user = teacher;
        role = "teacher";
      }
    }

    if (!user) return res.status(400).json({ message: "User not found" });

    // 🟦 FIRST LOGIN CASE
    const isFirstLogin = user.password_hash === user.enrollment_no;

    if (isFirstLogin) {
      if (password !== user.enrollment_no) {
        return res.status(400).json({ message: "Invalid credentials" });
      }

      return res.json({
        message: "First login",
        firstLogin: true,
        role,
        userId: user.id,
        enrollmentNo: user.enrollment_no,
        name: user.name || "",
        email: user.gmail || "",
        token: "temp-token",
      });
    }

    // 🟦 NORMAL LOGIN
    const passwordMatch = await bcrypt.compare(password, user.password_hash);
    if (!passwordMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    res.json({
      message: "Login successful",
      firstLogin: false,
      role,
      userId: user.id,
      enrollmentNo: user.enrollment_no,
      name: user.name || "",
      email: user.gmail || "",
      token: "temp-token"
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server login error" });
  }
};


// ====================== CHANGE PASSWORD ======================
export const changePassword = async (req, res) => {
  try {
    const { userId, role, newPassword } = req.body;

    if (!userId || !role || !newPassword) {
      return res.status(400).json({ message: "Missing details" });
    }

    const hashed = await bcrypt.hash(newPassword, SALT_ROUNDS);

    const table = role === "teacher" ? "teachers" : 
                  role === "student" ? "students" :
                  null;

    if (!table) return res.status(400).json({ message: "Invalid role" });

    const { error } = await supabase
      .from(table)
      .update({ password_hash: hashed })
      .eq("id", userId);

    if (error) {
      console.error(error);
      return res.status(500).json({ message: "Password update failed" });
    }

    res.json({ message: "Password changed successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error while changing password" });
  }
};

