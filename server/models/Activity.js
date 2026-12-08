
const db = require("../database/connect");

class Activity {

    // Get all activities with their associated place, listing and sessions
    static async getAllActivities() {

        const response = await db.query(`
            SELECT
                a.activity_id,
                a.name AS activity_name,
                a.description,
                a.activity_type,
                a.price,
                a.currency,
                a.booking_url,
                a.age_min,
                a.age_max,

                p.place_id,
                p.name AS place_name,
                p.address,
                p.latitude,
                p.longitude,
                p.postcode,
                p.telephone,
                p.email,
                p.website,

                TO_CHAR(s.start_date, 'FMDay') AS day_of_week,
                s.session_id,
                s.start_date,
                s.end_date,
                s.start_time,
                s.end_time,
                s.recurrence_rule,
                s.capacity,

                TO_JSONB(al) AS activity_listing,
                TO_JSONB(pl) AS place_listing

            FROM activities a

            JOIN places p
                ON a.place_id = p.place_id

            LEFT JOIN activity_sessions s
                ON a.activity_id = s.activity_id

            LEFT JOIN listings al
                ON al.activity_id = a.activity_id

            LEFT JOIN listings pl
                ON pl.place_id = p.place_id

            ORDER BY a.name, s.start_date, s.start_time;
        `);

        return response.rows;
    }


    // Get one activity by its ID with all associated information
    static async getActivityById(activityId) {

        const response = await db.query(`
            SELECT
                a.activity_id,
                a.name AS activity_name,
                a.description,
                a.activity_type,
                a.price,
                a.currency,
                a.booking_url,
                a.age_min,
                a.age_max,

                p.place_id,
                p.name AS place_name,
                p.address,
                p.latitude,
                p.longitude,
                p.postcode,
                p.telephone,
                p.email,
                p.website,

                TO_CHAR(s.start_date, 'FMDay') AS day_of_week,
                s.session_id,
                s.start_date,
                s.end_date,
                s.start_time,
                s.end_time,
                s.recurrence_rule,
                s.capacity,

                TO_JSONB(al) AS activity_listing,
                TO_JSONB(pl) AS place_listing

            FROM activities a

            JOIN places p
                ON a.place_id = p.place_id

            LEFT JOIN activity_sessions s
                ON a.activity_id = s.activity_id

            LEFT JOIN listings al
                ON al.activity_id = a.activity_id

            LEFT JOIN listings pl
                ON pl.place_id = p.place_id

            WHERE a.activity_id = $1

            ORDER BY s.start_date, s.start_time;
        `, [activityId]);

        return response.rows;
    }

}

module.exports = Activity;
