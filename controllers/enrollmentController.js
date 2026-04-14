// controllers/enrollmentController.js
const Student = require("../dist/classes/Student");

const enroll = async (req, res) => {
  try {
    const { student_id, session_id } = req.body;
    const student = new Student(student_id, null, null, "Student");

    await student.registerForSession(session_id);
    res.status(200).json({ message: "Successfully enrolled!" });
  } catch (err) {
    res
      .status(500)
      .json({ error: "Enrollment failed. Maybe you are already enrolled?" });
  }
};

module.exports = { enroll };
