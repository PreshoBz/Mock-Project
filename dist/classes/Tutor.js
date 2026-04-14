"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tutor = void 0;
const User_1 = require("./User");
const pool = require('../../db/dbConnection');
class Tutor extends User_1.User {
    /**
     * Creates a new tutoring session in the database.
     * Uses the Tutor's inherited ID as the tutor_id.
     */
    async createSession(subject, day, time, capacity) {
        const query = `
            INSERT INTO tutor_sessions (tutor_id, subject, day_of_week, start_time, capacity) 
            VALUES ($1, $2, $3, $4, $5)
        `;
        await pool.query(query, [this.user_id, subject, day, time, capacity]);
    }
}
exports.Tutor = Tutor;
