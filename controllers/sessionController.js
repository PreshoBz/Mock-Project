const Session = require("../dist/classes/Session");

const getSessions = async (req, res) => {
  try {
    const sessions = await Session.getAll();
    res.json(sessions);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch sessions." });
  }
};
const createSession = async (req, res) => {
  try {
    const { tutor_id, student_id, date, time } = req.body;
    // Assuming your Session class has a static method to save to the DB
    const newSession = await Session.create(tutor_id, student_id, date, time);
    res.status(201).json(newSession);
  } catch (err) {
    res.status(500).json({ error: "Failed to create session." });
  }
};

const getTutorSessions = async (req, res) => {
  try {
    const { id } = req.params;
    // You might need to add a static method to your Session class for this:
    const sessions = await Session.getByTutorId(id);
    res.json(sessions);
  } catch (err) {
    res.status(500).json({ error: "Failed to load your sessions." });
  }
};

module.exports = { getSessions, createSession, getTutorSessions };
