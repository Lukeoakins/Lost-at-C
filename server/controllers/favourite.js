const Favourite = require("../models/Favourite");


async function addFavourite(req, res) {
    try {
        const { userId, activityId } = req.params;
        const favourite = await Favourite.addFavourite(userId, activityId);

        return res.status(201).json({
            favourite: favourite[0]
        });

    } catch (error) {
        console.error("Error adding favourite:", error);

        return res.status(500).json({
            error: "Error adding favourite"
        });
    }
}


async function getFavourites(req, res) {
    try {
        const { userId } = req.params;
        const favourites = await Favourite.getFavouritesByUserId(userId);

        return res.status(200).json({ favourites });

    } catch (error) {
        console.error("Error getting favourites:", error);

        return res.status(500).json({
            error: "Error retrieving favourites"
        });
    }
}


async function deleteFavourite(req, res) {
    try {
        const { userId, activityId } = req.params;
        const favourite = await Favourite.deleteFavourite(userId, activityId);

        if (favourite.length === 0) {
            return res.status(404).json({
                error: "Favourite not found"
            });
        }

        return res.status(200).json({
            favourite: favourite[0]
        });

    } catch (error) {
        console.error("Error deleting favourite:", error);

        return res.status(500).json({
            error: "Error deleting favourite"
        });
    }
}


module.exports = {
    addFavourite,
    getFavourites,
    deleteFavourite
};