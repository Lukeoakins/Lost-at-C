const db = require("../database/connect");

class Place {

    // Get all activities with their associated place, listing and sessions
    static async getAllPlaces() {

        const response = await db.query(`
    SELECT
        p.*,
        TO_JSONB(pl) AS place_listing
    FROM places AS p
    LEFT JOIN listings AS pl
        ON pl.place_id = p.place_id
    ORDER BY p.name;
        `);

        return response.rows;
    }
}

module.exports = Place;