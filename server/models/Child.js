
const db = require('../database/connect');

class Child {

    constructor({ child_id, user_id, first_name, date_of_birth, additional_information }) {
        this.id = child_id;
        this.userId = user_id;
        this.firstName = first_name;
        this.dob = date_of_birth;
        this.additionalInformation = additional_information;
    }

    static async getOneById(id) {
        const response = await db.query(
            "SELECT * FROM children WHERE child_id = $1",
            [id]
        );

        if (response.rows.length !== 1) {
            throw new Error("Unable to locate child.");
        }

        return new Child(response.rows[0]);
    }

    static async getByUserId(userId) {
        const response = await db.query(
            "SELECT * FROM children WHERE user_id = $1",
            [userId]
        );

        return response.rows.map(child => new Child(child));
    }

    static async create(data) {
        if (!data.user_id) {
            throw new Error("User ID is missing");
        }

        if (!data.first_name) {
            throw new Error("Child's first name is missing");
        }

        if (!data.dob) {
            throw new Error("Date of birth is missing");
        }

        const response = await db.query(
            `INSERT INTO children
            (user_id, first_name, date_of_birth, additional_information)
            VALUES ($1, $2, $3, $4)
            RETURNING *`,
            [
                data.user_id,
                data.first_name,
                data.dob,
                data.additional_information || null
            ]
        );

        return new Child(response.rows[0]);
    }

    static async update(id, data) {
        const response = await db.query(
            `UPDATE children
            SET first_name = $2,
                date_of_birth = $3,
                additional_information = $4
            WHERE child_id = $1
            RETURNING *`,
            [
                id,
                data.first_name,
                data.dob,
                data.additional_information || null
            ]
        );

        if (response.rows.length !== 1) {
            throw new Error("Unable to locate child.");
        }

        return new Child(response.rows[0]);
    }
    static async createChildPreference(childId, preferences) {
        const response = await db.query(
            `INSERT INTO child_preferences (
                child_id,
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
                childId,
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

    static async updateChildPreference(childId, preferences) {
        const response = await db.query(
            `UPDATE child_preferences
            SET
                needs_quiet_environment = $2,
                needs_low_sensory_environment = $3,
                needs_step_free_access = $4,
                needs_trained_staff = $5,
                needs_communication_support = $6,
                prefers_small_group = $7
            WHERE child_id = $1
            RETURNING *`,
            [
                childId,
                preferences.needs_quiet_environment ?? false,
                preferences.needs_low_sensory_environment ?? false,
                preferences.needs_step_free_access ?? false,
                preferences.needs_trained_staff ?? false,
                preferences.needs_communication_support ?? false,
                preferences.prefers_small_group ?? false
            ]
        );

        if (response.rows.length !== 1) {
            throw new Error("Unable to locate child preferences.");
        }

        return response.rows[0];
    }

}

module.exports = Child;
