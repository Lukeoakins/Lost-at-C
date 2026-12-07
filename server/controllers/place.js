const Place = require("../models/Place");

async function getAllPlaces(req, res) {

    try {

        const places = await Place.getAllPlaces();

        return res.status(200).json({ places });

    } catch (error) {

        console.error("Error getting places:", error);

        return res.status(500).json({
            error: "Error retrieving places"
        });

    }
}

module.exports = {
    getAllPlaces
};