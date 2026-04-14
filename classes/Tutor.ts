import { User } from "./User";
const pool = require('../../db/dbConnection');

export class Tutor extends User {
  /**
   * Creates a new tutoring session in the database.
   * Uses the Tutor's inherited ID as the tutor_id.
   */
  async createSession(
    subject: string,
    day: string,
    time: string,
    capacity: number,
  ): Promise<void> {
    const query: string = `
            INSERT INTO tutor_sessions (tutor_id, subject, day_of_week, start_time, capacity) 
            VALUES ($1, $2, $3, $4, $5)
        `;

    await pool.query(query, [this.user_id, subject, day, time, capacity]);
  }
}
