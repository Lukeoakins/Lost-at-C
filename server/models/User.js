
const db = require('../database/connect');

class User {

    constructor({ user_id, username, password_hash, date_of_birth }) {
        this.id = user_id;
        this.username = username;
        this.password = password_hash;
        this.dob = date_of_birth;
    }

    static async getOneById(id) {
        const response = await db.query(
            "SELECT * FROM users WHERE user_id = $1",
            [id]
        );
        

        if (response.rows.length !== 1) {
            throw new Error("Unable to locate user.");
        }

        return new User(response.rows[0]);
    }

    static async getOneByUsername(username) {
        const response = await db.query(
            "SELECT * FROM users WHERE username = $1",
            [username]
        );

        if (response.rows.length === 0) throw new Error("Unable to locate user.");
        if (response.rows.length > 1) throw new Error("Duplicate username in database.");

        return new User(response.rows[0]);
    }

    static async create(data) {
        if (!data.username) {
            throw new Error("Username is missing");
        }

        if (!data.password) {
            throw new Error("Password is missing");
        }



        const response = await db.query(
            `INSERT INTO users 
            (username, password_hash, date_of_birth) 
            VALUES ($1, $2, $3) 
            RETURNING *`,
            [data.username, data.password, data.dob || null]
        );

        return new User(response.rows[0]);
    }
    static async createUserPreference(userId, preferences) {
        const response = await db.query(
            `INSERT INTO user_preferences (
                user_id,
                needs_quiet_environment,
                needs_low_sensory_environment,
                needs_step_free_access,
                needs_trained_staff,
                needs_communication_support,
                prefers_small_group
            )
            VALUES ($1, $2, $3, $4, $5, $6, $7)
            RETURNING *`,
            [
                userId,
                preferences.needs_quiet_environment ?? false,
                preferences.needs_low_sensory_environment ?? false,
                preferences.needs_step_free_access ?? false,
                preferences.needs_trained_staff ?? false,
                preferences.needs_communication_support ?? false,
                preferences.prefers_small_group ?? false
            ]
        );

        return response.rows[0];
    }

    static async updateUserPreference(userId, preferences) {
        const response = await db.query(
            `UPDATE user_preferences
            SET
                needs_quiet_environment = $2,
                needs_low_sensory_environment = $3,
                needs_step_free_access = $4,
                needs_trained_staff = $5,
                needs_communication_support = $6,
                prefers_small_group = $7
            WHERE user_id = $1
            RETURNING *`,
            [
                userId,
                preferences.needs_quiet_environment ?? false,
                preferences.needs_low_sensory_environment ?? false,
                preferences.needs_step_free_access ?? false,
                preferences.needs_trained_staff ?? false,
                preferences.needs_communication_support ?? false,
                preferences.prefers_small_group ?? false
            ]
        );

        if (response.rows.length !== 1) {
            throw new Error("Unable to locate user preferences.");
        }

        return response.rows[0];
    }

    static async getAllUserPreferences() {
        const response = await db.query(
            `SELECT 
                up.*,
                u.username
            FROM user_preferences up
            JOIN users u ON up.user_id = u.user_id
            ORDER BY up.user_id ASC`
        );

        return response.rows;
    }

}

module.exports = User;
