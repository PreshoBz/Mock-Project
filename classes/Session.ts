// classes/Session.ts
import { Pool, QueryResult } from 'pg';
// Assuming your dbConnection exports a 'pool' object
const pool = require('../../db/dbConnection');

// Define the interface for the Session object
export interface ISession {
    session_id: number;
    tutor_id: number;
    subject: string;
    day_of_week: string;
    start_time: string;
    capacity: number;
    current_enrolled?: number;
}

export class Session {
    // Fetches all available sessions
    static async getAll(): Promise<ISession[]> {
        const query: string = 'SELECT * FROM tutor_sessions';
        const result: QueryResult<ISession> = await pool.query(query);
        return result.rows;
    }

    // Logic to create a new session
    static async create(
        tutor_id: number, 
        subject: string, 
        day_of_week: string, 
        start_time: string, 
        capacity: number
    ): Promise<ISession> {
        const query: string = `
            INSERT INTO tutor_sessions (tutor_id, subject, day_of_week, start_time, capacity) 
            VALUES ($1, $2, $3, $4, $5) 
            RETURNING *`;
        
        const values: (string | number)[] = [tutor_id, subject, day_of_week, start_time, capacity];
        const result: QueryResult<ISession> = await pool.query(query, values);
        
        return result.rows[0];
    }
}