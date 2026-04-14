"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Student = void 0;
const User_1 = require("./User"); // Assuming User is exported from here
const pool = require('../../db/dbConnection');
class Student extends User_1.User {
    /**
     * Registers the student for a specific tutoring session.
     * Uses a transaction-like approach to update records.
     */
    async registerForSession(session_id) {
        // 1. Insert the registration
        const regQuery = `
            INSERT INTO session_registrations (student_id, session_id) 
            VALUES ($1, $2)
        `;
        await pool.query(regQuery, [this.user_id, session_id]);
        // 2. Update the session enrollment counter
        const updateQuery = `
            UPDATE tutor_sessions 
            SET current_enrolled = current_enrolled + 1 
            WHERE session_id = $1
        `;
        await pool.query(updateQuery, [session_id]);
    }
}
exports.Student = Student;
