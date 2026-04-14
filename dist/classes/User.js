"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
const pool = require('../../db/dbConnection');
class User {
    constructor(user_id, name, email, role) {
        this.user_id = user_id;
        this.name = name;
        this.email = email;
        this.role = role;
    }
    // Static method to create a new user
    static async create(name, email, password, role) {
        // 1. Format and validate role to match DB CHECK constraint ('Student' or 'Tutor')
        const formattedRole = role.charAt(0).toUpperCase() + role.slice(1).toLowerCase();
        if (formattedRole !== 'Student' && formattedRole !== 'Tutor') {
            throw new Error("Invalid role: Role must be either 'Student' or 'Tutor'.");
        }
        const query = `
            INSERT INTO users (name, email, password, role_name) 
            VALUES ($1, $2, $3, $4) 
            RETURNING user_id, name, email, role_name`;
        // 2. Use formattedRole instead of the raw input
        const result = await pool.query(query, [name, email, password, formattedRole]);
        const u = result.rows[0];
        return new User(u.user_id, u.name, u.email, u.role_name);
    }
    // Static method to find a user by email
    static async findByEmail(email) {
        const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (result.rows.length === 0)
            return null;
        const u = result.rows[0];
        return {
            user: new User(u.user_id, u.name, u.email, u.role_name),
            password: u.password
        };
    }
}
exports.User = User;
