const db = require("../database/connect");

class Favourite {

    static async addFavourite(userId, activityId) {

        const response = await db.query(`
            INSERT INTO favourites (user_id, activity_id)
            VALUES ($1, $2)
            RETURNING user_id, activity_id;
        `, [userId, activityId]);

        return response.rows;
    }

    static async deleteFavourite(userId, activityId) {

        const response = await db.query(`
            DELETE FROM favourites
            WHERE user_id = $1
            AND activity_id = $2
            RETURNING user_id, activity_id;
        `, [userId, activityId]);

        return response.rows;
    }

    static async getFavouritesByUserId(userId) {

        const response = await db.query(`
            SELECT
                f.user_id,
                f.activity_id,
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

                TO_JSONB(al) AS activity_listing,
                TO_JSONB(pl) AS place_listing

            FROM favourites f

            JOIN activities a
                ON f.activity_id = a.activity_id

            LEFT JOIN places p
                ON a.place_id = p.place_id

            LEFT JOIN listings al
                ON al.activity_id = a.activity_id

            LEFT JOIN listings pl
                ON pl.place_id = p.place_id

            WHERE f.user_id = $1

            ORDER BY a.name;
        `, [userId]);

        return response.rows;
    }
}

module.exports = Favourite;