const { Router } = require('express');


const placeController = require("../controllers/place.js");
const placeRouter = Router();
// Get all activities
placeRouter.get("/", placeController.getAllPlaces);



module.exports = placeRouter;
