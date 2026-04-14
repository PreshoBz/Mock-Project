const express = require('express');
const router = express.Router();
const { getSessions, createSession, getTutorSessions } = require('../controllers/sessionController');

router.get('/', getSessions);              // Used by Students
router.post('/create', createSession);     // Used by Tutors
router.get('/tutor/:id', getTutorSessions); // Used by Tutors to see their own sessions

module.exports = router;