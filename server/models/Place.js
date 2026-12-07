const db = require("../database/connect");

class Place {

    // Get all activities with their associated place, listing and sessions
    static async getAllPlaces() {

        const response = await db.query(`
            SELECT *
            From places

        `);

        return response.rows;
    }
}

module.exports = Place;