import { User } from './User'; // Assuming User is exported from here
const pool = require('../../db/dbConnection');

export class Student extends User {
    /**
     * Registers the student for a specific tutoring session.
     * Uses a transaction-like approach to update records.
     */
    async registerForSession(session_id: number): Promise<void> {
        // 1. Insert the registration
        const regQuery: string = `
            INSERT INTO session_registrations (student_id, session_id) 
            VALUES ($1, $2)
        `;
        await pool.query(regQuery, [this.user_id, session_id]);

        // 2. Update the session enrollment counter

        const updateQuery: string = `
            UPDATE tutor_sessions 
            SET current_enrolled = current_enrolled + 1 
            WHERE session_id = $1
        `;
        await pool.query(updateQuery, [session_id]);
    }
}