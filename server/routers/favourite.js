
const { Router } = require('express');


const favouriteController = require("../controllers/favourite.js");
const favouriteRouter = Router();
// Get all activities
favouriteRouter.get("/:userId", favouriteController.getFavourites);
favouriteRouter.post("/:userId/:activityId", favouriteController.addFavourite);
favouriteRouter.delete("/:userId/:activityId", favouriteController.deleteFavourite);


module.exports = favouriteRouter;
