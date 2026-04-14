"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Session = void 0;
// Assuming your dbConnection exports a 'pool' object
const pool = require('../../db/dbConnection');
class Session {
    // Fetches all available sessions
    static async getAll() {
        const query = 'SELECT * FROM tutor_sessions';
        const result = await pool.query(query);
        return result.rows;
    }
    // Logic to create a new session
    static async create(tutor_id, subject, day_of_week, start_time, capacity) {
        const query = `
            INSERT INTO tutor_sessions (tutor_id, subject, day_of_week, start_time, capacity) 
            VALUES ($1, $2, $3, $4, $5) 
            RETURNING *`;
        const values = [tutor_id, subject, day_of_week, start_time, capacity];
        const result = await pool.query(query, values);
        return result.rows[0];
    }
}
exports.Session = Session;
