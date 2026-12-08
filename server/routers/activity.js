const { Router } = require('express');


const activityController = require("../controllers/activity.js");
const activityRouter = Router();
// Get all activities
activityRouter.get("/", activityController.getAllActivities);

// Get one activity by ID
activityRouter.get("/:activityId", activityController.getActivityById);

module.exports = activityRouter;
